<?php
header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . '/../controller/userController.php';
$controller = new UserController();

switch ($_SERVER['REQUEST_METHOD']) {
    case 'GET':
        $controller->getUsers();
        break;
    case 'POST':
        $controller->handlePost();
        break;
    case 'PUT':
        $controller->updateUser();
        break;
    case 'DELETE':
        $controller->deleteUser();
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Method not allowed"]);
}

?>