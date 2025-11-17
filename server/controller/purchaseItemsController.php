<?php
require_once __DIR__ . '/../config/database.php';

$db = new Database();
$conn = $db->connect();

function getItems() {
    global $conn;
    $stmt = $conn->prepare(
        "SELECT pi.*, p.name as product_name 
         FROM purchase_items pi 
         JOIN products p ON pi.product_id = p.product_id
         ORDER BY pi.item_id DESC"
    );
    $stmt->execute();
    $result = $stmt->get_result();
    $items = $result->fetch_all(MYSQLI_ASSOC);
    echo json_encode($items);
}

function fetchPurchaseItems($order_ids = []) {
    global $conn;
    if ($order_ids) {
        $placeholders = implode(',', array_fill(0, count($order_ids), '?'));
        $types = str_repeat('i', count($order_ids));
        $stmt = $conn->prepare(
            "SELECT pi.*, p.name as product_name 
             FROM purchase_items pi 
             JOIN products p ON pi.product_id = p.product_id
             WHERE pi.order_id IN ($placeholders)
             ORDER BY pi.item_id DESC"
        );
        $stmt->bind_param($types, ...$order_ids);
    } else {
        $stmt = $conn->prepare(
            "SELECT pi.*, p.name as product_name 
             FROM purchase_items pi 
             JOIN products p ON pi.product_id = p.product_id
             ORDER BY pi.item_id DESC"
        );
    }

    $stmt->execute();
    $result = $stmt->get_result();
    echo json_encode($result->fetch_all(MYSQLI_ASSOC));
}

function createItem($order_id, $product_id, $quantity, $price) {
    global $conn;
    $stmt = $conn->prepare("INSERT INTO purchase_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("iiid", $order_id, $product_id, $quantity, $price);
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'item_id' => $stmt->insert_id]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create purchase item']);
    }
}

function updateItem($item_id, $quantity, $price, $product_id, $order_id) {
    global $conn;
    $stmt = $conn->prepare("UPDATE purchase_items 
        SET quantity = ?, price = ?, product_id = ?, order_id = ? 
        WHERE item_id = ?");
    $stmt->bind_param("idiii", $quantity, $price, $product_id, $order_id, $item_id);

    if ($stmt->execute()) {
        echo json_encode(['success' => true]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to update purchase item']);
    }
}

function deleteItem($item_id) {
    global $conn;
    $stmt = $conn->prepare("DELETE FROM purchase_items WHERE item_id = ?");
    $stmt->bind_param("i", $item_id);
    if ($stmt->execute()) {
        echo json_encode(['success' => true]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to delete purchase item']);
    }
}

/* -------------------- HÀM MỚI THÊM -------------------- */
/* Lấy toàn bộ purchase_items theo user_id hiện tại (JOIN orders + products) */
function getItemsByUser($user_id) {
    global $conn;
    $stmt = $conn->prepare("
        SELECT 
            pi.item_id,
            pi.order_id,
            pi.product_id,
            pi.quantity,
            pi.price,
            p.name AS product_name,
            o.status AS order_status,
            o.order_date
        FROM purchase_items pi
        JOIN products p ON pi.product_id = p.product_id
        JOIN orders o ON pi.order_id = o.order_id
        WHERE o.user_id = ?
        ORDER BY pi.item_id DESC
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    echo json_encode($result->fetch_all(MYSQLI_ASSOC));
}

function getItemsByOrderIds($order_ids, $user_id = null) {
    global $conn;

    if (empty($order_ids)) {
        echo json_encode([]);
        return;
    }

    $placeholders = implode(',', array_fill(0, count($order_ids), '?'));
    $types = str_repeat('i', count($order_ids));

    if ($user_id) {
        $query = "
            SELECT pi.*, p.name AS product_name
            FROM purchase_items pi
            JOIN products p ON pi.product_id = p.product_id
            JOIN orders o ON pi.order_id = o.order_id
            WHERE pi.order_id IN ($placeholders)
              AND o.user_id = ?
            ORDER BY pi.item_id DESC
        ";
        $stmt = $conn->prepare($query);
        $params = array_merge([$types . 'i'], $order_ids, [$user_id]);
    } else {
        $query = "
            SELECT pi.*, p.name AS product_name
            FROM purchase_items pi
            JOIN products p ON pi.product_id = p.product_id
            WHERE pi.order_id IN ($placeholders)
            ORDER BY pi.item_id DESC
        ";
        $stmt = $conn->prepare($query);
        $params = array_merge([$types], $order_ids);
    }

    if (!$stmt) {
        http_response_code(500);
        echo json_encode(['error' => 'SQL prepare failed']);
        return;
    }

    // Gọi bind_param theo dạng động
    $tmp = [];
    foreach ($params as $key => $value) {
        $tmp[$key] = &$params[$key];
    }
    call_user_func_array([$stmt, 'bind_param'], $tmp);

    $stmt->execute();
    $result = $stmt->get_result();

    if ($result === false) {
        http_response_code(500);
        echo json_encode(['error' => 'SQL execute failed']);
        return;
    }

    echo json_encode($result->fetch_all(MYSQLI_ASSOC));
}

?>
