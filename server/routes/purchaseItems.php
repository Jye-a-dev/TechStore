<?php
require_once __DIR__ . '/../controller/purchaseItemsController.php';

$method = $_SERVER['REQUEST_METHOD'];
$item_id = $_GET['id'] ?? null;
$user_id = $_GET['user_id'] ?? null; // thêm user_id để lọc theo currentUser

switch ($method) {
    case 'GET':
        $user_id = $_GET['user_id'] ?? null;
        if (isset($_GET['order_id']) && is_array($_GET['order_id'])) {
            getItemsByOrderIds($_GET['order_id'], $user_id);
        } elseif ($user_id) {
            getItemsByUser($user_id);
        } else {
            getItems();
        }
        break;

    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);
        createItem($data['order_id'], $data['product_id'], $data['quantity'], $data['price']);
        break;

    case 'PUT':
        $data = json_decode(file_get_contents("php://input"), true);
        updateItem(
            $data['item_id'],
            $data['quantity'],
            $data['price'],
            $data['product_id'],
            $data['order_id']
        );
        break;

    case 'DELETE':
        deleteItem($item_id);
        break;

    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
        break;
}
?>