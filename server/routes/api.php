<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$route = $_GET['route'] ?? '';

switch (strtolower($route)) {
    case 'users':
        require_once __DIR__ . '/users.php';
        break;
    case 'products':
        require_once __DIR__ . '/products.php';
        break;
    case 'orders':
        require_once __DIR__ . '/orders.php';
        break;
    case 'purchaseitems':
        require_once __DIR__ . '/purchaseItems.php';
        break;
    default:
        http_response_code(404);
        echo json_encode(["error" => "Invalid route"]);
        break;
}
?>
