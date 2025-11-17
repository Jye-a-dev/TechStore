<?php
require_once __DIR__ . '/../config/database.php';

$db = new Database();
$conn = $db->connect();
function getOrders($role = 'customer', $user_id = null) {
    global $conn;
    if ($role === 'admin') {
        $stmt = $conn->prepare("SELECT * FROM orders ORDER BY order_date DESC");
    } else {
        $stmt = $conn->prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY order_date DESC");
        $stmt->bind_param("i", $user_id);
    }
    $stmt->execute();
    $result = $stmt->get_result();
    $orders = $result->fetch_all(MYSQLI_ASSOC);
    echo json_encode($orders);
}

function getOrder($order_id) {
    global $conn;
    $stmt = $conn->prepare("SELECT * FROM orders WHERE order_id = ?");
    $stmt->bind_param("i", $order_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $order = $result->fetch_assoc();
    echo json_encode($order);
}

function createOrder($user_id, $status) {
    global $conn;
    $date = date("Y-m-d H:i:s"); // lấy thời gian hiện tại
    $stmt = $conn->prepare("INSERT INTO orders (user_id, status, order_date) VALUES (?, ?, ?)");
    $stmt->bind_param("iss", $user_id, $status, $date);

    if ($stmt->execute()) {
        $order_id = $stmt->insert_id;
        echo json_encode(['success' => true, 'order_id' => $order_id]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create order']);
    }
}



function updateOrder($order_id, $status) {
    global $conn;
    $stmt = $conn->prepare("UPDATE orders SET status = ? WHERE order_id = ?");
    $stmt->bind_param("si", $status, $order_id);
    if ($stmt->execute()) {
        echo json_encode(['success' => true]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to update order']);
    }
}

function deleteOrder($order_id) {
    global $conn;
    $stmt = $conn->prepare("DELETE FROM orders WHERE order_id = ?");
    $stmt->bind_param("i", $order_id);
    if ($stmt->execute()) {
        echo json_encode(['success' => true]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to delete order']);
    }
}
