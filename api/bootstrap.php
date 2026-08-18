<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
$configFile = dirname(__DIR__) . '/config.php';
if (!file_exists($configFile)) { http_response_code(503); echo json_encode(['error'=>'Site is not configured']); exit; }
$config = require $configFile;
try {
  $pdo = new PDO("mysql:host={$config['db_host']};dbname={$config['db_name']};charset=utf8mb4", $config['db_user'], $config['db_pass'], [PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]);
} catch (Throwable $e) { http_response_code(503); echo json_encode(['error'=>'Database unavailable']); exit; }
function body(): array { return json_decode(file_get_contents('php://input'), true) ?: []; }
function respond(array $data, int $status=200): never { http_response_code($status); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }
function text(mixed $v, int $max=255): string { return mb_substr(trim((string)$v), 0, $max); }
