<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../model/Product.php';

$database = new Database();
$db = $database->connect();
$product = new Product($db);

$method = $_SERVER['REQUEST_METHOD'];

// Hàm chuẩn hóa các field TEXT/VARCHAR
function sanitizeFields($data) {
    $fields = ['description','detail_1','detail_2','detail_3','detail_4','detail_5','image'];
    foreach($fields as $f) {
        if(!isset($data->$f) || $data->$f === null) {
            $data->$f = "";
        }
    }
    return $data;
}

switch ($method) {
    case 'GET':
        if (isset($_GET['product_id'])) {
            echo json_encode($product->getById($_GET['product_id']));
        } else {
            echo json_encode($product->getAll());
        }
        break;

    case 'POST':
        $data = json_decode(file_get_contents("php://input"));
        $data = sanitizeFields($data);

        if ($product->create(
            $data->name,
            $data->brand,
            $data->category,
            $data->price,
            $data->description,
            $data->detail_1,
            $data->detail_2,
            $data->detail_3,
            $data->detail_4,
            $data->detail_5,
            $data->image,
            $data->stock
        )) {
            echo json_encode(["message" => "Product created"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to create product"]);
        }
        break;

   case 'PUT':
    $data = json_decode(file_get_contents("php://input"));
    $id = $_GET['product_id'] ?? null;

    if (!$id) {
        http_response_code(400);
        echo json_encode(["message" => "Product ID required"]);
        exit;
    }

    // Lấy sản phẩm hiện tại
    $existing = $product->getById($id);
    if (!$existing) {
        http_response_code(404);
        echo json_encode(["message" => "Product not found"]);
        exit;
    }

    // Giữ nguyên các field nếu không gửi
    $fields = ['description','detail_1','detail_2','detail_3','detail_4','detail_5','image'];
    foreach ($fields as $f) {
        if (!isset($data->$f) || $data->$f === null || $data->$f === "") {
            $data->$f = $existing[$f];
        }
    }

    if ($product->update(
        $id,
        $data->name ?? $existing['name'],
        $data->brand ?? $existing['brand'],
        $data->category ?? $existing['category'],
        $data->price ?? $existing['price'],
        $data->description,
        $data->detail_1,
        $data->detail_2,
        $data->detail_3,
        $data->detail_4,
        $data->detail_5,
        $data->image,
        $data->stock ?? $existing['stock']
    )) {
        echo json_encode(["message" => "Product updated"]);
    } else {
        http_response_code(500);
        echo json_encode(["message" => "Failed to update product"]);
    }
    break;

    case 'DELETE':
        parse_str(file_get_contents("php://input"), $data);
        $id = $_GET['product_id'] ?? $data['product_id'] ?? null;
        if ($id && $product->delete($id)) {
            echo json_encode(["message" => "Product deleted"]);
        } else {
            http_response_code(400);
            echo json_encode(["message" => "Failed to delete product"]);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(["error" => "Method not allowed"]);
        break;
}
?>
