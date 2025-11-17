<?php
class Product
{
    private $conn;
    private $table = "products";

    public function __construct($db)
    {
        $this->conn = $db;
    }

    // Lấy tất cả sản phẩm
    public function getAll()
    {
        $sql = "SELECT * FROM " . $this->table;
        $stmt = $this->conn->prepare($sql);
        $stmt->execute();
        $result = $stmt->get_result();

        $products = [];
        while ($row = $result->fetch_assoc()) {
            $products[] = $row;
        }
        return $products;
    }

    // Lấy sản phẩm theo ID
    public function getById($id)
    {
        $sql = "SELECT * FROM " . $this->table . " WHERE product_id = ?";
        $stmt = $this->conn->prepare($sql);
        $stmt->bind_param("i", $id);
        $stmt->execute();
        $result = $stmt->get_result();
        return $result->fetch_assoc();
    }

    // Tạo sản phẩm
    public function create(
        $name,
        $brand,
        $category,
        $price,
        $description,
        $detail_1,
        $detail_2,
        $detail_3,
        $detail_4,
        $detail_5,
        $image,
        $stock
    ) {
        $sql = "INSERT INTO " . $this->table . " 
                (name, brand, category, price, description, detail_1, detail_2, detail_3, detail_4, detail_5, image, stock) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        $stmt = $this->conn->prepare($sql);
        $stmt->bind_param(
            "sssdsssssssi",
            $name,
            $brand,
            $category,
            $price,
            $description,
            $detail_1,
            $detail_2,
            $detail_3,
            $detail_4,
            $detail_5,
            $image,
            $stock
        );
        return $stmt->execute();
    }

    // Cập nhật sản phẩm
    public function update(
        $id,
        $name,
        $brand,
        $category,
        $price,
        $description,
        $detail_1,
        $detail_2,
        $detail_3,
        $detail_4,
        $detail_5,
        $image,
        $stock
    ) {
        $sql = "UPDATE " . $this->table . " 
                SET name=?, brand=?, category=?, price=?, description=?, 
                    detail_1=?, detail_2=?, detail_3=?, detail_4=?, detail_5=?, 
                    image=?, stock=? 
                WHERE product_id=?";
        $stmt = $this->conn->prepare($sql);
        $stmt->bind_param(
            "sssdssssssssi", // update
            $name,
            $brand,
            $category,
            $price,
            $description,
            $detail_1,
            $detail_2,
            $detail_3,
            $detail_4,
            $detail_5,
            $image,
            $stock,
            $id
        );
        return $stmt->execute();
    }

    // Xóa sản phẩm
    public function delete($id)
    {
        $sql = "DELETE FROM " . $this->table . " WHERE product_id=?";
        $stmt = $this->conn->prepare($sql);
        $stmt->bind_param("i", $id);
        return $stmt->execute();
    }
}
?>