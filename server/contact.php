<?php
/**
 * Contact-form mail endpoint for the Istituto Montini site.
 *
 * Runs on the school's own PHP hosting (Aruba) and sends submissions through
 * the school's own mail system — no third-party service involved.
 *
 * UPLOAD: place this file on the istitutomontini.it hosting, e.g. in the web
 * root or a subfolder:  https://www.istitutomontini.it/contact.php
 * No database, no framework, no other files needed.
 *
 * The React site then POSTs JSON here (see server/README.md for the one-line
 * frontend switch).
 */

// ───────────────────────── CONFIG — edit these ─────────────────────────

// Where submissions are delivered. Comma-separate to add more recipients.
const RECIPIENT = 'fabrizio.fassini@istitutomontinilcll.com';

// Envelope "From". MUST be on the istitutomontini.it domain (the domain this
// server is authorised to send for), or receiving servers may junk the mail.
// It does not need to be a real mailbox.
const FROM_ADDRESS = 'sito@istitutomontini.it';
const FROM_NAME    = 'Sito Istituto Montini';

// Browser origins allowed to call this endpoint.
const ALLOWED_ORIGINS = [
    'https://new.istitutomontini.it',
    'http://localhost:4005',   // local preview — remove when no longer needed
    'http://localhost:4173',
];

// Basic per-IP flood protection: max submissions per hour.
const MAX_PER_HOUR = 5;

// ────────────────────────── CORS / method gate ──────────────────────────

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, ALLOWED_ORIGINS, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
}

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {   // CORS preflight
    http_response_code(204);
    exit;
}

header('Content-Type: application/json; charset=utf-8');

function fail(int $code, string $msg): void {
    http_response_code($code);
    echo json_encode(['success' => false, 'message' => $msg]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    fail(405, 'Metodo non consentito.');
}
if ($origin !== '' && !in_array($origin, ALLOWED_ORIGINS, true)) {
    fail(403, 'Origine non autorizzata.');
}

// ───────────────────────────── rate limit ─────────────────────────────

$ip   = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$file = sys_get_temp_dir() . '/montini_contact_' . md5($ip);
$now  = time();
$hits = [];
if (is_file($file)) {
    $hits = array_filter(
        array_map('intval', (array) json_decode((string) file_get_contents($file), true)),
        fn ($t) => $t > $now - 3600
    );
}
if (count($hits) >= MAX_PER_HOUR) {
    fail(429, 'Troppi invii. Riprova più tardi.');
}

// ───────────────────────── read + validate input ─────────────────────────

$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;                       // also accept a classic form post
}

// Accept both this endpoint's field names and the FormSubmit-shaped payload
// the React form already sends, so the frontend switch is a one-line change.
$nome      = trim($data['nome']      ?? $data['Nome e Cognome'] ?? '');
$email     = trim($data['email']     ?? '');
$telefono  = trim($data['telefono']  ?? $data['Telefono']       ?? '');
$messaggio = trim($data['messaggio'] ?? $data['Messaggio']      ?? '');
$spam      = trim((string) ($data['spam'] ?? ''));
$honeypot  = trim((string) ($data['_honey'] ?? ''));

if ($honeypot !== '') {                   // bots fill hidden fields
    fail(400, 'Invio non valido.');
}
if ($spam !== '5') {                      // server-side copy of the 3+2 check
    fail(400, 'Verifica anti-spam non corretta.');
}
if ($nome === '' || $email === '' || $messaggio === '') {
    fail(400, 'Compila tutti i campi obbligatori.');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    fail(400, 'Indirizzo email non valido.');
}
if (mb_strlen($nome) > 200 || mb_strlen($messaggio) > 8000) {
    fail(400, 'Contenuto troppo lungo.');
}

// ─────────────────────────────── send ───────────────────────────────

$subject = 'Richiesta di contatto dal sito - ' . $nome;

$body = "Nuovo messaggio dal sito new.istitutomontini.it\n\n"
      . "Nome e Cognome: {$nome}\n"
      . "Email: {$email}\n"
      . 'Telefono: ' . ($telefono !== '' ? $telefono : '—') . "\n\n"
      . "Messaggio:\n{$messaggio}\n";

// encode header words so accents in names survive
$encFromName = '=?UTF-8?B?' . base64_encode(FROM_NAME) . '?=';
$encSubject  = '=?UTF-8?B?' . base64_encode($subject) . '?=';

$headers = 'From: ' . $encFromName . ' <' . FROM_ADDRESS . ">\r\n"
         . 'Reply-To: ' . $email . "\r\n"
         . "MIME-Version: 1.0\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n"
         . "Content-Transfer-Encoding: 8bit\r\n"
         . 'X-Mailer: montini-contact/1.0';

$sent = mail(RECIPIENT, $encSubject, $body, $headers, '-f ' . FROM_ADDRESS);

if (!$sent) {
    fail(500, "Invio non riuscito. Riprova o scrivici direttamente via email.");
}

// record the hit for rate limiting only after a successful send
$hits[] = $now;
@file_put_contents($file, json_encode(array_values($hits)));

echo json_encode(['success' => true]);
