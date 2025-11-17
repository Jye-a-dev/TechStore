<?php
require_once __DIR__ . '/../controller/orderController.php';

$method = $_SERVER['REQUEST_METHOD'];
$order_id = $_GET['id'] ?? null;
$user_role = $_GET['role'] ?? 'customer';
$user_id = $_GET['user_id'] ?? null;

switch ($method) {
    case 'GET':
        if ($order_id)
            getOrder($order_id);
        else
            getOrders($user_role, $user_id);
        break;
    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);
        if (!isset($data['user_id'], $data['status'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing fields']);
            exit;
        }
        // createOrder chỉ cần user_id và status, date lấy mặc định server
        createOrder($data['user_id'], $data['status']);
        break;

    case 'PUT':
        $data = json_decode(file_get_contents("php://input"), true);
        updateOrder($data['order_id'], $data['status']);
        break;
    case 'DELETE':
        deleteOrder($order_id);
        break;
}
