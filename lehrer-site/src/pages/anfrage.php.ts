import type { APIRoute } from "astro";
import { contactLimits, quizQuestions } from "@/lib/quiz";
import { siteConfig } from "@/lib/site";

/**
 * Builds dist/anfrage.php, the mail handler for the lead quiz on Hostinger (PHP hosting).
 * Answers are checked against the same option lists the form renders. Nothing is stored on the server:
 * the request is validated, e-mailed to the advisor and discarded.
 */
const config = {
  recipient: siteConfig.email,
  sender: "noreply@fr-makler.de",
  questions: quizQuestions.map(({ name, title, type, options }) => ({ name, title, type, options })),
  limits: contactLimits,
};

const php = String.raw`<?php
declare(strict_types=1);

$config = json_decode(<<<'JSON'
${JSON.stringify(config)}
JSON, true);

$wantsJson = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');

function respond(bool $ok, string $message, int $status, bool $wantsJson): never {
    if ($wantsJson) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
    } else {
        header('Location: ' . ($ok ? '/danke/' : '/?anfrage=fehler#anfrage'), true, 303);
    }
    exit;
}

/** Single-line text: no control characters, collapsed whitespace, limited length. */
function clean(mixed $value, int $max): string {
    if (!is_string($value)) return '';
    $value = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
    $value = trim(preg_replace('/\s+/u', ' ', $value) ?? '');
    return mb_substr($value, 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(false, 'Methode nicht erlaubt.', 405, $wantsJson);
}

// Spam protection: honeypot field and a minimum fill-in time. Bots get a silent "success".
$startedAt = (int) ($_POST['started_at'] ?? 0);
if (($_POST['website'] ?? '') !== '' || ($startedAt > 0 && (int) (microtime(true) * 1000) - $startedAt < 4000)) {
    respond(true, 'ok', 200, $wantsJson);
}

// Simple rate limit: at most 5 requests per IP and hour (hashed IP, temporary file only).
$bucket = sys_get_temp_dir() . '/klarheitscheck-' . hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . 'fr-makler');
$now = time();
$hits = array_filter(is_file($bucket) ? (array) json_decode((string) file_get_contents($bucket), true) : [], fn($t) => is_int($t) && $t > $now - 3600);
if (count($hits) >= 5) {
    respond(false, 'Zu viele Anfragen. Bitte versuche es später erneut oder ruf mich an.', 429, $wantsJson);
}
$hits[] = $now;
@file_put_contents($bucket, json_encode(array_values($hits)), LOCK_EX);

$limits = $config['limits'];
$errors = [];
$answers = [];
foreach ($config['questions'] as $question) {
    $name = $question['name'];
    if ($question['type'] === 'checkbox') {
        $values = array_values(array_filter((array) ($_POST[$name] ?? []), fn($v) => is_string($v) && in_array($v, $question['options'], true)));
        if (!$values) $errors[] = $name;
        $answers[$question['title']] = implode(', ', array_unique($values));
    } else {
        $value = $_POST[$name] ?? '';
        if (!is_string($value) || !in_array($value, $question['options'], true)) $errors[] = $name;
        $answers[$question['title']] = is_string($value) ? $value : '';
    }
}

$firstName = clean($_POST['vorname'] ?? '', $limits['name']);
$lastName = clean($_POST['nachname'] ?? '', $limits['name']);
$email = clean($_POST['email'] ?? '', $limits['email']);
$phone = clean($_POST['telefon'] ?? '', $limits['phone']);
$message = is_string($_POST['nachricht'] ?? null) ? mb_substr(trim((string) $_POST['nachricht']), 0, $limits['message']) : '';
$message = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $message) ?? '';

if ($firstName === '') $errors[] = 'vorname';
if ($lastName === '') $errors[] = 'nachname';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'email';
if (!preg_match('/^[0-9+()\/\-\s]{6,}$/', $phone)) $errors[] = 'telefon';
if (($_POST['datenschutz'] ?? '') !== 'ja') $errors[] = 'datenschutz';

if ($errors) {
    respond(false, 'Bitte prüfe deine Angaben: ' . implode(', ', $errors), 422, $wantsJson);
}

$lines = ["Neue Anfrage für den PKV-Klarheitscheck", str_repeat('=', 40), ''];
$lines[] = "Name: $firstName $lastName";
$lines[] = "E-Mail: $email";
$lines[] = "Telefon: $phone";
$lines[] = '';
foreach ($answers as $title => $value) {
    $lines[] = $title;
    $lines[] = '→ ' . $value;
    $lines[] = '';
}
$lines[] = 'Nachricht:';
$lines[] = $message !== '' ? $message : '–';
$lines[] = '';
$lines[] = 'Einwilligung Datenschutz: ja (' . date('d.m.Y H:i') . ')';
$lines[] = 'Quelle: ' . ($_SERVER['HTTP_HOST'] ?? 'lehrer.fr-makler.de');

$subject = mb_encode_mimeheader("Klarheitscheck-Anfrage: $firstName $lastName", 'UTF-8', 'Q');
$headers = implode("\r\n", [
    'From: =?UTF-8?Q?PKV-Kompass_Lehrer?= <' . $config['sender'] . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);

$sent = mail($config['recipient'], $subject, implode("\n", $lines), $headers, '-f' . $config['sender']);
if (!$sent) {
    respond(false, 'Die Anfrage konnte gerade nicht versendet werden.', 500, $wantsJson);
}
respond(true, 'ok', 200, $wantsJson);
`;

export const GET: APIRoute = () =>
  new Response(php, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
