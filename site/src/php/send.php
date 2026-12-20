<?php
declare(strict_types=1);

// Приём заявок с сайта: проверяет данные, фото и отправляет письмо на MAIL_TO.
define('SEND_PHP', true);
require __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $code, bool $ok, string $error = ''): never
{
    http_response_code($code);
    echo json_encode(['ok' => $ok, 'error' => $error], JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, false, 'generic');
}

// Поле-ловушка для ботов: делаем вид, что всё прошло.
if (!empty($_POST['website'])) {
    respond(200, true);
}

function clean(mixed $value, int $max, bool $multiline = false): string
{
    $s = is_string($value) ? $value : '';
    $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s) ?? '';
    if (!$multiline) {
        $s = str_replace(["\r", "\n"], ' ', $s);
    }
    return mb_substr(trim($s), 0, $max);
}

$name = clean($_POST['name'] ?? '', 100);
$phone = clean($_POST['phone'] ?? '', 30);
$email = clean($_POST['email'] ?? '', 150);
$message = clean($_POST['message'] ?? '', 2000, true);
$calculation = clean($_POST['calculation'] ?? '', 2000, true);
$service = clean($_POST['service'] ?? '', 40);
$lang = clean($_POST['lang'] ?? '', 5);
$page = clean($_POST['page'] ?? '', 300);
$consent = ($_POST['consent'] ?? '') === '1';

if ($name === '' || $phone === '' || !$consent
    || !preg_match('/^[0-9+()\-\s.]{5,30}$/', $phone)
    || ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL))) {
    respond(422, false, 'validation');
}

// Ограничение частоты: не более RATE_LIMIT_PER_HOUR заявок в час с одного IP.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/perfohub_rate_' . hash('sha256', $ip);
$now = time();
$stamps = [];
if (is_file($rateFile)) {
    $stamps = array_values(array_filter(
        array_map('intval', file($rateFile, FILE_IGNORE_NEW_LINES) ?: []),
        static fn (int $t): bool => $t > $now - 3600
    ));
}
if (count($stamps) >= RATE_LIMIT_PER_HOUR) {
    respond(429, false, 'rate');
}

// Фото: до MAX_FILES, только JPG/PNG/WebP, проверка по содержимому.
$attachments = [];
$allowed = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
if (isset($_FILES['files']) && is_array($_FILES['files']['name'])) {
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $count = count($_FILES['files']['name']);
    for ($i = 0; $i < $count; $i++) {
        $err = $_FILES['files']['error'][$i];
        if ($err === UPLOAD_ERR_NO_FILE) {
            continue;
        }
        $tmp = $_FILES['files']['tmp_name'][$i];
        $size = (int) $_FILES['files']['size'][$i];
        if ($err !== UPLOAD_ERR_OK || !is_uploaded_file($tmp) || $size <= 0 || $size > MAX_FILE_BYTES) {
            respond(422, false, 'files');
        }
        $mime = $finfo->file($tmp);
        if (!isset($allowed[$mime]) || @getimagesize($tmp) === false) {
            respond(422, false, 'files');
        }
        $attachments[] = ['path' => $tmp, 'mime' => $mime, 'name' => 'sample-' . (count($attachments) + 1) . '.' . $allowed[$mime]];
        if (count($attachments) > MAX_FILES) {
            respond(422, false, 'files');
        }
    }
}

// Письмо
$lines = [
    "Имя: $name",
    "Телефон: $phone",
    'Email: ' . ($email !== '' ? $email : '—'),
    'Услуга: ' . ($service !== '' ? $service : '—'),
    "Язык сайта: $lang",
    "Страница: $page",
    '',
    'Комментарий:',
    $message !== '' ? $message : '—',
];
if ($calculation !== '') {
    $lines[] = '';
    $lines[] = 'Расчёт:';
    $lines[] = $calculation;
}
$text = implode("\r\n", $lines);

$boundary = 'b' . bin2hex(random_bytes(12));
$subject = mb_encode_mimeheader(MAIL_SUBJECT_PREFIX . ': заявка' . ($service !== '' ? " ($service)" : ''), 'UTF-8', 'B');
$headers = [
    'From: ' . MAIL_FROM,
    'MIME-Version: 1.0',
    "Content-Type: multipart/mixed; boundary=\"$boundary\"",
];
if ($email !== '') {
    $headers[] = 'Reply-To: ' . $email;
}

$body = "--$boundary\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($text)) . "\r\n";
foreach ($attachments as $a) {
    $data = file_get_contents($a['path']);
    if ($data === false) {
        respond(500, false, 'generic');
    }
    $body .= "--$boundary\r\n"
        . "Content-Type: {$a['mime']}; name=\"{$a['name']}\"\r\n"
        . "Content-Transfer-Encoding: base64\r\n"
        . "Content-Disposition: attachment; filename=\"{$a['name']}\"\r\n\r\n"
        . chunk_split(base64_encode($data)) . "\r\n";
}
$body .= "--$boundary--\r\n";

if (!mail(MAIL_TO, $subject, $body, implode("\r\n", $headers))) {
    respond(500, false, 'generic');
}

$stamps[] = $now;
@file_put_contents($rateFile, implode("\n", $stamps), LOCK_EX);

respond(200, true);
