<?php
// Настройки приёма заявок. Файл закрыт для прямого доступа (.htaccess).
// TODO: укажите реальные адреса.
if (!defined('SEND_PHP')) { http_response_code(403); exit; }

const MAIL_TO = 'info@example.com';          // куда приходят заявки
const MAIL_FROM = 'no-reply@example.com';    // адрес отправителя (лучше с домена сайта)
const MAIL_SUBJECT_PREFIX = 'Perfo-hub';

const MAX_FILES = 3;
const MAX_FILE_BYTES = 5 * 1024 * 1024;      // 5 МБ
const RATE_LIMIT_PER_HOUR = 5;               // заявок с одного IP в час
