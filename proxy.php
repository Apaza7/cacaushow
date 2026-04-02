<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
header('Access-Control-Allow-Methods: POST, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Método não permitido.']);
    exit;
}

function loadEnvFile(string $filePath): void
{
    if (!is_file($filePath)) {
        return;
    }

    $lines = file($filePath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return;
    }

    foreach ($lines as $line) {
        $line = trim($line);
        if ($line === '' || str_starts_with($line, '#') || strpos($line, '=') === false) {
            continue;
        }

        [$name, $value] = explode('=', $line, 2);
        $name = trim($name);
        $value = trim($value);

        if ($value !== '' && (($value[0] === '"' && substr($value, -1) === '"') || ($value[0] === "'" && substr($value, -1) === "'"))) {
            $value = substr($value, 1, -1);
        }

        if (getenv($name) === false) {
            putenv($name . '=' . $value);
            $_ENV[$name] = $value;
            $_SERVER[$name] = $value;
        }
    }
}

function envValue(string $name): ?string
{
    $value = getenv($name);
    if ($value === false || $value === '') {
        return null;
    }

    return $value;
}

function sanitizeText($value, int $maxLength = 255): string
{
    if (!is_string($value)) {
        return '';
    }

    $value = preg_replace('/[<>"\'&\\\\]/', '', $value) ?? '';
    return mb_substr(trim($value), 0, $maxLength);
}

function jsonResponse(array $payload, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function isNonEmptyString($value): bool
{
    return is_string($value) && trim($value) !== '';
}

function sanitizeResponsePreview(string $responseText, int $maxLength = 180): string
{
    $preview = trim(strip_tags($responseText));
    $preview = preg_replace('/\s+/', ' ', $preview) ?? $preview;
    return mb_substr($preview, 0, $maxLength);
}

function decodeJsonResponse(string $responseText): array
{
    $decoded = json_decode($responseText, true);
    if (is_array($decoded)) {
        return $decoded;
    }

    $cleaned = preg_replace('/```json\s*/i', '', $responseText) ?? $responseText;
    $cleaned = preg_replace('/```\s*/', '', $cleaned) ?? $cleaned;
    $cleaned = trim($cleaned);

    if (preg_match('/[\[{]/', $cleaned, $match, PREG_OFFSET_CAPTURE) === 1) {
        $jsonStart = $match[0][1];
        $openingChar = $cleaned[$jsonStart] ?? '';
        $closingChar = $openingChar === '[' ? ']' : '}';
        $jsonEnd = strrpos($cleaned, $closingChar);

        if ($jsonEnd !== false && $jsonEnd > $jsonStart) {
            $cleaned = substr($cleaned, $jsonStart, $jsonEnd - $jsonStart + 1);
        }
    }

    $decoded = json_decode($cleaned, true);
    if (is_array($decoded)) {
        return $decoded;
    }

    $cleaned = preg_replace('/,\s*}/', '}', $cleaned) ?? $cleaned;
    $cleaned = preg_replace('/,\s*]/', ']', $cleaned) ?? $cleaned;
    $cleaned = preg_replace('/[\x00-\x1F\x7F]/', '', $cleaned) ?? $cleaned;

    $decoded = json_decode($cleaned, true);
    return is_array($decoded) ? $decoded : [];
}

function tryParseJsonishString(string $value)
{
    $trimmed = trim($value);
    if ($trimmed === '' || !preg_match('/^[\[{]/', $trimmed)) {
        return null;
    }

    $decoded = decodeJsonResponse($trimmed);
    return $decoded !== [] ? $decoded : null;
}

function looksLikeBase64Image(string $value): bool
{
    $normalized = preg_replace('/\s+/', '', $value) ?? '';
    return preg_match('/^[A-Za-z0-9+\/=]+$/', $normalized) === 1 && strlen($normalized) > 120;
}

function looksLikeImageSource(string $value): bool
{
    $normalized = strtolower(trim($value));
    return str_starts_with($normalized, 'data:image/')
        || str_starts_with($normalized, 'http://')
        || str_starts_with($normalized, 'https://')
        || str_ends_with($normalized, '.png')
        || str_ends_with($normalized, '.jpg')
        || str_ends_with($normalized, '.jpeg')
        || str_ends_with($normalized, '.svg')
        || str_contains($normalized, 'image/png')
        || str_contains($normalized, 'image/jpeg')
        || str_contains($normalized, 'image/svg')
        || looksLikeBase64Image($normalized);
}

function normalizeImageSource(?string $value): ?string
{
    if ($value === null) {
        return null;
    }

    $trimmed = trim($value);
    if ($trimmed === '') {
        return null;
    }

    if (str_starts_with($trimmed, 'data:image/') || str_starts_with($trimmed, 'http://') || str_starts_with($trimmed, 'https://')) {
        return $trimmed;
    }

    if (looksLikeBase64Image($trimmed)) {
        return 'data:image/png;base64,' . $trimmed;
    }

    return $trimmed;
}

function looksLikePixCode(string $value): bool
{
    $normalized = strtolower(preg_replace('/\s+/', '', $value) ?? '');
    return strlen($normalized) > 20
        && (str_starts_with($normalized, '000201') || str_contains($normalized, 'br.gov.bcb.pix') || str_contains($normalized, 'pix'));
}

function isFailureStatus($value): bool
{
    return is_string($value) && in_array(strtolower(trim($value)), ['error', 'failed', 'failure', 'denied'], true);
}

function findFirstMatchingString($input, array $acceptedKeys, ?callable $matcher = null, int $depth = 0): ?string
{
    if ($depth > 6 || $input === null) {
        return null;
    }

    if (is_string($input)) {
        $parsed = tryParseJsonishString($input);
        return $parsed !== null ? findFirstMatchingString($parsed, $acceptedKeys, $matcher, $depth + 1) : null;
    }

    if (!is_array($input)) {
        return null;
    }

    foreach ($input as $key => $value) {
        if (is_string($key) && isset($acceptedKeys[strtolower($key)]) && isNonEmptyString($value)) {
            $normalized = trim($value);
            if ($matcher === null || $matcher($normalized) === true) {
                return $normalized;
            }
        }
    }

    foreach ($input as $value) {
        $found = findFirstMatchingString($value, $acceptedKeys, $matcher, $depth + 1);
        if ($found !== null) {
            return $found;
        }
    }

    return null;
}

function findFirstStringByPredicate($input, callable $predicate, int $depth = 0): ?string
{
    if ($depth > 6 || $input === null) {
        return null;
    }

    if (is_string($input)) {
        $parsed = tryParseJsonishString($input);
        if ($parsed !== null) {
            return findFirstStringByPredicate($parsed, $predicate, $depth + 1);
        }

        $normalized = trim($input);
        return $predicate($normalized) === true ? $normalized : null;
    }

    if (!is_array($input)) {
        return null;
    }

    foreach ($input as $value) {
        $found = findFirstStringByPredicate($value, $predicate, $depth + 1);
        if ($found !== null) {
            return $found;
        }
    }

    return null;
}

function extractApiErrorMessage($input, int $depth = 0): ?string
{
    if ($depth > 6 || $input === null) {
        return null;
    }

    if (is_string($input)) {
        $parsed = tryParseJsonishString($input);
        return $parsed !== null ? extractApiErrorMessage($parsed, $depth + 1) : null;
    }

    if (!is_array($input)) {
        return null;
    }

    if (isNonEmptyString($input['error'] ?? null)) {
        return trim($input['error']);
    }

    if (isset($input['error']) && is_array($input['error'])) {
        if (isNonEmptyString($input['error']['message'] ?? null)) {
            return trim($input['error']['message']);
        }

        if (isNonEmptyString($input['error']['error'] ?? null)) {
            return trim($input['error']['error']);
        }
    }

    if (($input['success'] ?? null) === false || isFailureStatus($input['status'] ?? null)) {
        if (isNonEmptyString($input['message'] ?? null)) {
            return trim($input['message']);
        }
    }

    foreach ($input as $value) {
        $found = extractApiErrorMessage($value, $depth + 1);
        if ($found !== null) {
            return $found;
        }
    }

    return null;
}

function extractPixPayload($input): ?array
{
    $pixCodeKeys = array_flip([
        'pixqrcode', 'copiaecola', 'copia_e_cola', 'pixcode', 'copypaste', 'copy_paste', 'copyandpaste',
        'pixcopyandpaste', 'pixcopypaste', 'brcode', 'emv', 'payload', 'qrcodetext', 'pix_qr_code'
    ]);

    $pixImageKeys = array_flip([
        'pixqrcodeimage', 'qrcodeimage', 'qrimage', 'qr_code_image', 'qrcode', 'qrcodebase64',
        'imagebase64', 'base64image', 'qr_code', 'qr_code_base64', 'pix_qr_code_image'
    ]);

    $code = findFirstMatchingString($input, $pixCodeKeys, static fn(string $value): bool => !looksLikeImageSource($value))
        ?? findFirstStringByPredicate($input, 'looksLikePixCode');
    $image = findFirstMatchingString($input, $pixImageKeys, 'looksLikeImageSource')
        ?? findFirstStringByPredicate($input, 'looksLikeImageSource');

    if ($code === null && $image === null) {
        return null;
    }

    $payload = [
        'pixQrCode' => $code,
        'pixQrCodeImage' => normalizeImageSource($image),
        'copiaECola' => $code,
    ];

    if (isset($input['data']) && is_array($input['data'])) {
        foreach (['id', 'transactionId', 'txId', 'txid'] as $key) {
            if (isNonEmptyString($input['data'][$key] ?? null)) {
                $payload['transactionId'] = trim((string) $input['data'][$key]);
                break;
            }
        }
    }

    return $payload;
}

function detectKeyMode(?string $key): string
{
    if ($key === null) {
        return 'unknown';
    }

    $normalized = strtolower($key);
    if (str_contains($normalized, 'test') || str_contains($normalized, 'sandbox')) {
        return 'test';
    }

    if (str_contains($normalized, 'live') || str_contains($normalized, 'prod')) {
        return 'live';
    }

    return 'unknown';
}

function inferApiUrl(?string $configuredUrl, ?string $secretKey, ?string $publicKey): string
{
    if ($configuredUrl !== null && trim($configuredUrl) !== '') {
        return rtrim(trim($configuredUrl), '/');
    }

    $combined = strtolower(($secretKey ?? '') . ' ' . ($publicKey ?? ''));
    if (str_contains($combined, 'test') || str_contains($combined, 'sandbox')) {
        return 'https://sandbox.podpay.app';
    }

    return 'https://api.podpay.app';
}

function buildIdempotencyKey(string $customerDocument, int $amount): string
{
    return substr(hash('sha256', $customerDocument . '|' . $amount . '|' . microtime(true)), 0, 32);
}

loadEnvFile(__DIR__ . '/.env');

$secretKey = envValue('PODPAY_SECRET_KEY');
$publicKey = envValue('PODPAY_PUBLIC_KEY');

if ($secretKey === null || $publicKey === null) {
    jsonResponse(['error' => 'Configure PODPAY_SECRET_KEY e PODPAY_PUBLIC_KEY.'], 500);
}

$secretMode = detectKeyMode($secretKey);
$publicMode = detectKeyMode($publicKey);
if ($secretMode !== 'unknown' && $publicMode !== 'unknown' && $secretMode !== $publicMode) {
    jsonResponse(['error' => 'As chaves da PodPay estão em ambientes diferentes (test/live).'], 500);
}

$apiUrl = inferApiUrl(envValue('PODPAY_API_URL'), $secretKey, $publicKey);

$body = file_get_contents('php://input');
$data = json_decode($body ?: '', true);

if (!is_array($data)) {
    jsonResponse(['error' => 'JSON inválido.'], 400);
}

$action = $data['action'] ?? '';

if ($action === 'create_pix') {
    $amount = isset($data['amount']) ? (int) $data['amount'] : 0;
    $customerName = sanitizeText($data['customerName'] ?? '', 255);
    $customerDocument = preg_replace('/\D/', '', (string) ($data['customerDocument'] ?? ''));
    $customerEmail = sanitizeText($data['customerEmail'] ?? '', 255);
    $customerPhone = preg_replace('/\D/', '', (string) ($data['customerPhone'] ?? ''));
    $itemTitle = sanitizeText($data['itemTitle'] ?? 'Pedido', 255);

    if ($amount < 100) {
        jsonResponse(['error' => 'Valor mínimo: R$ 1,00 (100 centavos).'], 400);
    }

    if (mb_strlen($customerName) < 3) {
        jsonResponse(['error' => 'Nome do cliente inválido.'], 400);
    }

    if (strlen($customerDocument) !== 11 && strlen($customerDocument) !== 14) {
        jsonResponse(['error' => 'CPF/CNPJ inválido.'], 400);
    }

    $docType = strlen($customerDocument) === 11 ? 'cpf' : 'cnpj';

    $payload = [
        'paymentMethod' => 'pix',
        'amount' => $amount,
        'currency' => 'BRL',
        'customer' => [
            'name' => $customerName,
            'document' => [
                'type' => $docType,
                'number' => $customerDocument,
            ],
            'email' => $customerEmail !== '' ? $customerEmail : 'cliente@checkout.com',
            'phone' => $customerPhone !== '' ? $customerPhone : '00000000000',
        ],
        'items' => [[
            'title' => $itemTitle,
            'unitPrice' => $amount,
            'quantity' => 1,
            'tangible' => true,
        ]],
    ];

    $ch = curl_init($apiUrl . '/v1/transactions');
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => [
            'Accept: application/json',
            'Content-Type: application/json',
            'x-api-key: ' . $secretKey,
            'x-public-key: ' . $publicKey,
            'X-Idempotency-Key: ' . buildIdempotencyKey($customerDocument, $amount),
            'User-Agent: CheckoutPHP/2.1',
        ],
        CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        CURLOPT_TIMEOUT => 30,
        CURLOPT_ENCODING => '',
        CURLOPT_FOLLOWLOCATION => true,
    ]);

    $responseText = curl_exec($ch);
    if ($responseText === false) {
        $curlError = curl_error($ch);
        curl_close($ch);
        jsonResponse(['error' => 'Falha ao conectar na PodPay: ' . $curlError], 502);
    }

    $statusCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $contentType = (string) curl_getinfo($ch, CURLINFO_CONTENT_TYPE);
    curl_close($ch);

    $responseData = decodeJsonResponse($responseText);
    if ($responseData === []) {
        $preview = sanitizeResponsePreview($responseText);
        $hint = $preview !== '' ? ' ' . $preview : '';
        $contentInfo = $contentType !== '' ? ' [' . $contentType . ']' : '';
        jsonResponse(['error' => 'Resposta inválida da PodPay.' . $contentInfo . $hint], 502);
    }

    $message = extractApiErrorMessage($responseData);
    if ($statusCode >= 400 || $message !== null) {
        jsonResponse(['error' => $message ?? 'Erro ao criar transação PIX.'], $statusCode >= 400 ? $statusCode : 502);
    }

    $pixPayload = extractPixPayload($responseData);
    if ($pixPayload === null || (($pixPayload['copiaECola'] ?? null) === null && ($pixPayload['pixQrCodeImage'] ?? null) === null)) {
        $preview = sanitizeResponsePreview($responseText);
        jsonResponse(['error' => 'A API da PodPay respondeu sem os dados do PIX.' . ($preview !== '' ? ' ' . $preview : '')], 502);
    }

    // Extract transaction ID for payment verification
    $txId = null;
    if (is_array($responseData)) {
        $txId = $responseData['id'] ?? $responseData['transactionId'] ?? $responseData['transaction_id'] ?? null;
        if ($txId === null && isset($responseData['data']) && is_array($responseData['data'])) {
            $txId = $responseData['data']['id'] ?? $responseData['data']['transactionId'] ?? $responseData['data']['transaction_id'] ?? null;
        }
    }

    jsonResponse(['success' => true, 'data' => $pixPayload, 'transactionId' => $txId], 200);
}

if ($action === 'check') {
    $transactionId = sanitizeText($data['transactionId'] ?? '', 80);
    if ($transactionId === '' || !preg_match('/^[a-zA-Z0-9_\-]{3,80}$/', $transactionId)) {
        jsonResponse(['error' => 'ID da transação inválido.'], 400);
    }

    $ch = curl_init($apiUrl . '/v1/transactions/' . urlencode($transactionId));
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => [
            'Accept: application/json',
            'Content-Type: application/json',
            'x-api-key: ' . $secretKey,
            'x-public-key: ' . $publicKey,
            'User-Agent: CheckoutPHP/2.1',
        ],
        CURLOPT_TIMEOUT => 30,
        CURLOPT_ENCODING => '',
        CURLOPT_FOLLOWLOCATION => true,
    ]);

    $responseText = curl_exec($ch);
    if ($responseText === false) {
        $curlError = curl_error($ch);
        curl_close($ch);
        jsonResponse(['error' => 'Falha ao consultar PodPay: ' . $curlError], 502);
    }

    $statusCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $contentType = (string) curl_getinfo($ch, CURLINFO_CONTENT_TYPE);
    curl_close($ch);

    $responseData = decodeJsonResponse($responseText);
    if ($responseData === []) {
        $preview = sanitizeResponsePreview($responseText);
        $contentInfo = $contentType !== '' ? ' [' . $contentType . ']' : '';
        jsonResponse(['error' => 'Resposta inválida da PodPay.' . $contentInfo . ($preview !== '' ? ' ' . $preview : '')], 502);
    }

    $message = extractApiErrorMessage($responseData);
    if ($statusCode >= 400 || $message !== null) {
        jsonResponse(['error' => $message ?? 'Erro ao consultar transação.'], $statusCode >= 400 ? $statusCode : 502);
    }

    jsonResponse($responseData, 200);
}

jsonResponse(['error' => 'Ação desconhecida. Use "create_pix" ou "check".'], 400);
