<?php
require_once __DIR__ . '/../model/User.php';

class UserController
{
    public function getUsers()
    {
        $user = new User();
        echo json_encode($user->getAll());
    }

    public function handlePost()
    {
        $data = json_decode(file_get_contents("php://input"), true);
        if (!$data) {
            http_response_code(400);
            echo json_encode(["error" => "Invalid JSON"]);
            return;
        }

        $user = new User();

        // LOGIN
        if (isset($data['action']) && $data['action'] === 'login') {
            $foundUser = $user->getByEmail($data['email'] ?? '');
            if ($foundUser && password_verify($data['password'] ?? '', $foundUser['password'])) {
                echo json_encode([
                    "message" => "Login successful",
                    "user" => [
                        "user_id" => $foundUser['user_id'],
                        "name" => $foundUser['name'],
                        "email" => $foundUser['email'],
                        "role" => $foundUser['role']
                    ]
                ]);
            } else {
                http_response_code(401);
                echo json_encode(["error" => "Invalid credentials"]);
            }
            return;
        }

        // REGISTER
        if (empty($data['name']) || empty($data['email']) || empty($data['password'])) {
            http_response_code(400);
            echo json_encode(["error" => "Missing fields"]);
            return;
        }

        $created = $user->create($data['name'], $data['email'], $data['password']);
        if ($created) {
            http_response_code(201);
            echo json_encode(["message" => "User created successfully"]);
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Failed to create user"]);
        }

    }
    public function updateUser()
    {
        $data = json_decode(file_get_contents("php://input"), true);
        if (empty($data['user_id']) || empty($data['name']) || empty($data['email']) || empty($data['role'])) {
            http_response_code(400);
            echo json_encode(["error" => "Missing fields"]);
            return;
        }

        $user = new User();
        $ok = $user->update($data['user_id'], $data['name'], $data['email'], $data['role']);
        if ($ok)
            echo json_encode(["message" => "User updated successfully"]);
        else {
            http_response_code(500);
            echo json_encode(["error" => "Failed to update user"]);
        }
    }

    public function deleteUser()
    {
        $data = json_decode(file_get_contents("php://input"), true);
        if (empty($data['user_id'])) {
            http_response_code(400);
            echo json_encode(["error" => "Missing user_id"]);
            return;
        }

        $user = new User();
        $ok = $user->delete($data['user_id']);
        if ($ok)
            echo json_encode(["message" => "User deleted successfully"]);
        else {
            http_response_code(500);
            echo json_encode(["error" => "Failed to delete user"]);
        }
    }
}
