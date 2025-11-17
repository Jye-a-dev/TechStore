-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th10 04, 2025 lúc 04:44 AM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.2.12
CREATE DATABASE shopbandocongnghe;
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `shopbandocongnghe`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `orders`
--

CREATE TABLE `orders` (
  `order_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `status` varchar(20) DEFAULT 'pending',
  `order_date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Đang đổ dữ liệu cho bảng `orders`
--



-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `products`
--

CREATE TABLE `products` (
  `product_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `brand` varchar(50) DEFAULT NULL,
  `category` varchar(50) DEFAULT NULL,
  `price` decimal(15,2) DEFAULT NULL,
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `detail_1` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `detail_2` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `detail_3` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `detail_4` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `detail_5` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `image` varchar(255) DEFAULT NULL,
  `stock` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Đang đổ dữ liệu cho bảng `products`
--

INSERT INTO `products` (`product_id`, `name`, `brand`, `category`, `price`, `description`, `detail_1`, `detail_2`, `detail_3`, `detail_4`, `detail_5`, `image`, `stock`, `created_at`) VALUES
(1, 'S25', 'Samsung', 'smartphone', 25000000.00, 'Galaxy S25 mang thiết kế tinh gọn với viền siêu mảnh, trang bị chip Exynos hoặc Snapdragon thế hệ mới, tối ưu cho AI và camera. Màn hình Dynamic AMOLED 2X hiển thị sống động, hỗ trợ tần số quét 120Hz. Hệ thống camera cải tiến cho ảnh sắc nét hơn, đặc biệt trong điều kiện thiếu sáng. Pin bền hơn, sạc nhanh 45W, hỗ trợ chuẩn 5G và Wi-Fi 7.', 'Màn hình: Máy trang bị màn hình 6.9 inches công nghệ Dynamic AMOLED 2X, với độ phân giải 3120 x 1440 pixels (Quad HD+), mang lại hình ảnh sắc nét, màu sắc sống động và chi tiết cao.', 'Camera: Hệ thống camera sau gồm camera siêu rộng 50MP, camera góc rộng 200MP, camera Tele 5x 50MP và camera Tele 3x 10MP, kết hợp với camera trước 12MP, hỗ trợ chụp ảnh đa dạng và selfie chất lượng cao.', 'Hiệu năng: Sử dụng chipset Snapdragon 8 Elite dành cho Galaxy (3nm) cùng 12 GB RAM, thiết bị đảm bảo khả năng xử lý mượt mà các ứng dụng nặng, chơi game và đa nhiệm hiệu quả.', 'Bộ nhớ và kết nối: Bộ nhớ trong 256 GB cung cấp không gian lưu trữ rộng rãi. Máy hỗ trợ 2 Nano-SIM + eSIM và có công nghệ NFC, thuận tiện cho việc kết nối và thanh toán không chạm.', 'Pin và tính năng màn hình: Viên pin 5000 mAh đảm bảo thời lượng sử dụng dài. Màn hình có tần số quét 120Hz, độ sáng tối đa 2600 nits và được bảo vệ bởi kính cường lực Corning® Gorilla® Armor 2, nâng cao trải nghiệm hiển thị và độ bền.', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/d/i/dien-thoai-samsung-galaxy-s25-ultra_3__3.png', 120, '2025-10-14 10:12:53'),
(2, 'Iphone 18 ', 'Apple', 'smartphone', 45000000.00, 'iPhone 18 tiếp tục phong cách sang trọng với khung titan và màn hình Super Retina XDR. Chip A19 Bionic tăng hiệu năng AI và tiết kiệm năng lượng vượt trội. Camera nâng cấp cảm biến lớn, quay video 8K, hỗ trợ ảnh không gian. iOS 19 tối ưu trải nghiệm người dùng, đồng bộ sâu với hệ sinh thái Apple. Face ID nhanh hơn, pin dùng lâu hơn, sạc MagSafe ổn định.', 'Màn hình: Thiết bị sở hữu màn hình 6.9 inches công nghệ Dynamic AMOLED 2X, hiển thị sắc nét với độ phân giải 3120 x 1440 pixels (Quad HD+), mang lại trải nghiệm hình ảnh sống động và chi tiết.', 'Camera: Hệ thống camera sau đa ống kính gồm camera siêu rộng 50MP, camera góc rộng 200MP, camera Tele 5x 50MP và camera Tele 3x 10MP, cho khả năng chụp ảnh linh hoạt và chất lượng cao.', 'Hiệu năng: Máy được trang bị chipset Snapdragon 8 Elite dành cho Galaxy (3nm) kết hợp RAM 12 GB, đảm bảo hiệu suất mượt mà, xử lý đa nhiệm và các tác vụ nặng như chơi game hay chỉnh sửa ảnh/video.', 'Bộ nhớ và kết nối: Thiết bị có bộ nhớ trong 256 GB, hỗ trợ lưu trữ thoải mái dữ liệu, đồng thời trang bị 2 Nano-SIM + eSIM và công nghệ NFC, thuận tiện cho kết nối di động và thanh toán không tiếp xúc.', 'Pin và tính năng màn hình: Viên pin dung lượng 5000 mAh cung cấp thời lượng sử dụng lâu dài. Màn hình hỗ trợ tần số quét 120Hz, độ sáng tối đa 2600 nits và kính cường lực Corning® Gorilla® Armor 2, bảo vệ màn hình hiệu quả và nâng cao trải nghiệm hiển thị.', 'https://cdnphoto.dantri.com.vn/Z0nLcxF3NDUrT-N1fU6gMj69ECE=/thumb_w/1020/2025/04/17/iphone-16-phonearena-1744904078991.jpg', 300, '2025-10-14 13:18:01'),
(3, 'TUF Gaming F16', 'Asus', 'laptop', 21000000.00, 'TUF F16 là laptop gaming tầm trung với thiết kế bền chuẩn quân đội MIL-STD-810H. Trang bị CPU Intel Core i7 hoặc AMD Ryzen 9 cùng GPU RTX 4060, mang lại hiệu năng ổn định khi chơi game hoặc làm việc nặng. Màn hình 16 inch 165Hz, độ phủ màu cao. Hệ thống tản nhiệt kép, bàn phím RGB và pin lớn phù hợp cho cả học tập và giải trí.', 'ChatGPT đã nói:\n\nCard đồ họa: Máy trang bị card rời NVIDIA GeForce RTX 4060 8GB GDDR6 (233 AI TOPs) và card tích hợp Intel UHD Graphics, đáp ứng tốt các nhu cầu chơi game, thiết kế đồ họa và xử lý đa phương tiện.', 'Bộ nhớ và RAM: Máy có RAM 16GB loại DDR5-4800 SO-DIMM, với 2 khe SO-DIMM (1x16GB, nâng cấp tối đa 32GB), cùng ổ cứng 512GB PCIe 4.0 NVMe M.2 SSD, hỗ trợ tối đa 2TB, mang lại khả năng lưu trữ và truy xuất dữ liệu nhanh chóng.', 'Màn hình: Thiết bị sở hữu màn hình 16 inches với độ phân giải 1920 x 1200 pixels (WUXGA), độ sáng 250 nits, chống chói, độ phủ màu NTSC 72%, sRGB 100% và Adobe 75.35%, hỗ trợ G-Sync cho trải nghiệm hình ảnh mượt mà và chân thực.', 'Hiệu năng CPU: Máy sử dụng CPU Intel Core i7-13650HX 2.6 GHz (tăng tốc tối đa 4.9 GHz), với 14 lõi gồm 6 lõi P và 8 lõi E, cho khả năng xử lý đa nhiệm và các tác vụ nặng hiệu quả.', 'Kết nối và pin: Pin dung lượng 90WHrs, 4-cell Li-ion cung cấp thời lượng sử dụng lâu. Máy có nhiều cổng giao tiếp bao gồm RJ45 LAN, Thunderbolt 4 hỗ trợ DisplayPort, USB 3.2 Gen 2 Type-C và Type-A, HDMI 2.1 FRL, cùng giắc âm thanh 3.5mm, đáp ứng đầy đủ nhu cầu kết nối ngoại vi.', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/g/r/group_509_-_2024-07-31t165234.227.png', 200, '2025-10-14 13:21:44'),
(4, 'AirPods 4', 'Apple', 'headphone', 3150000.00, 'AirPods 4 là tai nghe không dây Apple với chip H2 cùng EQ thích ứng và âm thanh không gian cá nhân hóa mang lại trải nghiệm âm thanh ấn tượng. Tai nghe được trang bị Micrô kép với cảm biến quang học cùng micro hướng vào trong giúp thu âm tốt hơn. Cùng với điều khiển chạm cho phép người dùng điều khiển qua các thao tác nhấn tiện lợi.', 'Thiết kế và trọng lượng: Tai nghe có kích thước 30.2 x 18.3 x 18.1 mm, trọng lượng 4.3g, đi kèm hộp sạc 46.2 x 50.1 x 21.2 mm, trọng lượng 32.3g, nhỏ gọn và tiện lợi khi mang theo.', 'Âm thanh và micro: Trang bị trình điều khiển Apple và bộ khuếch đại độ lệch tương phản cao có thể tùy chỉnh, hỗ trợ tách lời nói, chế độ Âm Thanh Không Gian Cá Nhân Hóa với theo dõi chuyển động đầu, EQ Thích Ứng H, cùng micro tích hợp, mang lại trải nghiệm âm thanh chất lượng và rõ ràng.', 'Hiệu năng và điều khiển: Sử dụng chip tai nghe H2, thời lượng nghe lên đến 5 giờ, đàm thoại lên đến 4,5 giờ với một lần sạc, và phương thức điều khiển cảm biến lực, đảm bảo thao tác dễ dàng và hiệu quả.', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/a/p/apple-airpods-4-thumb.png', 1200, '2025-10-15 11:00:01'),
(5, 'Surface Pro 8 Core i5 1135G7 /13 inch QHD (Model 2021)', 'Microsoft', 'tablet', 13990000.00, 'Surface Pro 8 kết hợp sức mạnh của laptop và sự linh hoạt của tablet. Trang bị vi xử lý Intel Core i5-1135G7 thế hệ 11, hiệu năng mạnh mẽ và tiết kiệm điện. Màn hình 13 inch PixelSense QHD cảm ứng, tần số quét 120Hz, viền mỏng, hỗ trợ bút Surface Slim Pen 2. Máy có khung nhôm sang trọng, mỏng nhẹ 0.89 kg, cổng Thunderbolt 4 hiện đại. Pin dùng đến 16 giờ, phù hợp cho công việc di động, học tập và sáng tạo nội dung.', '', '', '', '', '', 'https://ngocnguyen.vn/cdn/images/202307/goods_img/surface-pro-8-core-i5-1135g7-13-inch-qhd-model-2021-P15066-1688301918375.png', 198, '2025-10-15 11:06:45'),
(6, 'EDRA EK368RT - Triple Mode', 'Edra', 'accessory', 1200000.00, 'EDRA EK368RT là bàn phím cơ nhỏ gọn 67 phím, nổi bật với khả năng kết nối ba chế độ: Bluetooth, 2.4 GHz và USB Type-C. Trang bị switch từ tính Magnet Switch với công nghệ Rapid Trigger giúp phản hồi nhanh, độ trễ gần như bằng không – lý tưởng cho game thủ và dân gõ tốc độ. Keycap PBT profile Cherry chống mòn, bề mặt nhám tạo cảm giác gõ chắc tay. Đèn RGB nhiều hiệu ứng, pin 3000 mAh cho thời gian sử dụng dài. Thiết kế cứng cáp, hỗ trợ hotswap dễ thay switch, tương thích tốt với Windows và macOS.', '', '', '', '', '', 'https://edravn.com/media/product/633_ban_phim_edra_ek368rt.jpg', 130, '2025-10-15 11:10:26'),
(7, 'Watch GT 6', 'Huawei', 'smartwatch', 4990000.00, 'Huawei Watch GT 6 là đồng hồ thông minh cao cấp tích hợp thiết kế mảnh mai và chức năng theo dõi sức khỏe – thể thao mạnh. màn hình AMOLED sáng rõ (1,47″ cho bản 46 mm, 1,32″ cho bản 41 mm) với độ phân giải 466×466, độ sáng tối đa lên đến ~ 3000 nit — nhìn tốt ngoài trời. Khung thép không gỉ, khả năng chống nước chuẩn 5 ATM + chống bụi IP69, vật liệu cao cấp để đảm bảo độ bền.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/a/t/atum_black_product_image_front_en_jpg_20250712.png', 130, '2025-10-16 00:06:27'),
(8, 'Hyperwork Silentium', 'Hyperwork', 'accessory', 499000.00, 'HyperWork Silentium là chuột không dây yên tĩnh với công nghệ Silent Switch giảm 90% tiếng click. Hỗ trợ kết nối Bluetooth 5.1 và 2.4 GHz, dễ chuyển giữa nhiều thiết bị. Thiết kế công thái học, nhẹ, pin 300 mAh dùng đến 300 giờ. Độ nhạy điều chỉnh 800–2400 DPI, phù hợp cho dân văn phòng và học sinh cần môi trường làm việc yên tĩnh.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/c/h/chuot-khong-day-bluetooth-hyperwork-silentium_3.png', 120, '2025-10-16 00:16:17'),
(9, 'MacBook Pro 14 M4 10CPU 10GPU 24GB 512GB', 'Apple', 'laptop', 43990000.00, 'MacBook Pro M4 14 inch 10CPU 10GPU 24GB 512GB với chip M4 10 lõi CPU, 10 lõi GPU, 14 lõi Neural Engine cùng RAM 24GB, ổ cứng SSD 512GB cùng Apple Intelligence đem đến sức mạnh tiềm năng. MacBook Pro M4 cũng được cải tiến về pin nhờ quản lý năng lượng Apple Silicon cho pin kéo dài 24 giờ. Hiển thị đẳng cấp với màn hình ProMotion 120Hz, tấm nền Liquid Retina XDR cùng phân giải 3024 x 1964 pixels, kết hợp True Tone giảm mỏi mắt.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/m/a/macbook_pro_14_inch_m4_chip_silver_pdp_image_position_6_vn_vi_1_1_2.jpg', 120, '2025-10-16 00:18:56'),
(10, 'Xiaomi 15T 5G 12GB 512GB', 'Xiaomi', 'smartphone', 14990000.00, 'Xiaomi 15T chính thức ra mắt tại thị trường Việt Nam. Với nhiều thay đổi tích cực về hiệu năng, màn hình, thời lượng pin. Đặt biệt là khả năng chụp ảnh, mang đến nhiều chế độ chụp và quay phim chuyên nghiệp. Cùng mức giá khá tốt và ưu đãi hấp dẫn. Xiaomi mới này xứng đáng là chiếc điện thoại đáng mua năm 2025.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiaomi-15t-5g-22.jpg', 140, '2025-10-16 00:21:40'),
(11, 'Loa Bluetooth Sony ULT Field 5', 'Sony', 'accessory', 7690000.00, 'Loa Bluetooth Sony ULT Field 5 được tích hợp công nghệ ULT POWER SOUND, hỗ trợ kết nối Bluetooth 5.3, thời lượng pin 25 giờ và có khối lượng 3.3 kg. Mẫu loa Bluetooth này được trang bị 1 loa woofer. 2 loa tweeter, hỗ trợ codec SBC, AAC, LDAC và có dải tần 20-20.000 Hz. Sản phẩm sở hữu thiết kế hiện đại với dây đeo vai, cổng USB-C, giắc mini âm thanh nổi, đèn LED đồng bộ nhạc.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/l/o/loa-bluetooth-sony-ult-field-5_2_.png', 1000, '2025-10-16 00:23:56'),
(12, ' Nitro V 15 ProPanel ANV15-51-73UU', 'Acer', 'laptop', 23990000.00, 'Laptop Acer Nitro V 15 ProPanel ANV15-51-73UU là chiếc laptop gaming tầm trung mạnh mẽ với CPU Intel Core i7 Gen 13 và GPU NVIDIA GeForce RTX 3050 6GB. Màn hình 15.6 inch chuẩn màu 100% sRGB với tần số quét 180Hz giúp hình ảnh sắc nét, mượt mà. Hệ thống tản nhiệt kép đảm bảo máy luôn mát mẻ. Hệ thống RAM DDR5 cùng 512GB SSD giúp kéo dài hiệu suất tối đa. Ngoài ra, thế hệ laptop Acer Nitro này còn hỗ trợ chuẩn âm thanh DTS X: Ultra Audio giúp mang lại âm thanh vượt trội.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/e/text_d_i_6_12.png', 120, '2025-10-17 03:31:27'),
(13, 'Hub Baseus Ultrajoy Series 6 port Air', 'Baseus', 'accessory', 650000.00, 'Hub Baseus Ultrajoy Series 6 cổng Air Type-C to HDMI 4K 60Hz, 2 USB 3.0, USB 2.0, Type-C, PD là một sản phẩm cung cấp nhiều cổng kết nối tốc độ cao. Hub được hỗ trợ sạc nhanh Power Delivery 100W cho công suất sạc siêu lớn. Kích thước của Hub chuyển đổi Baseus này cũng rất nhỏ gọn, dễ dàng mang theo khi di chuyển đến nhiều địa điểm khác nhau.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/x/media/catalog/product/g/r/group_647_59__2.png?_gl=1*1du727r*_gcl_au*NjM3MjI0OTAyLjE3NTg5MzcxODc.*_ga*MjE1MDY3OTU3LjE3NTg5MzcxODg.*_ga_QLK8WFHNK9*czE3NjA2ODExOTQkbzkkZzEkdDE3NjA2ODEyMjMkajMxJGwwJGg5ODQ4NDkwMjY.', 120, '2025-10-17 06:07:55'),
(14, 'Apple Watch Ultra 3 49mm (5G)', 'Apple', 'smartwatch', 26990000.00, 'Apple Watch Ultra 3 49mm 5G Size S/M được trang bị chip S10 với bộ xử lý lõi kép 64 bit, đi cùng màn hình sử dụng công nghệ LTPO3 và OLED góc rộng. Mẫu đồng hồ Apple Watch này còn có hệ điều hành watchOS 26 thân thiện với nhiều tính năng tiên tiến. Ngoài ra, thời lượng pin lên đến 42 giờ khi sử dụng bình thường cũng phù hợp với nhu cầu nhiều người.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/1/2/1254_1.png', 130, '2025-10-17 06:13:47'),
(15, ' Gaming Havit FUXI-H5D', 'Havit', 'headphone', 350000.00, 'Tai nghe có dây Havit Fuxi-H5D sở hữu hệ thống driver cỡ lớn với kích thước lên tới 50mm, mang lại khả năng chuyển đổi âm thanh mạnh mẽ và cực kỳ rõ ràng. Với độ nhạy 105dB±3dB, mẫu tai nghe Havit này cung cấp âm thanh chi tiết và sống động, giúp bạn thưởng thức âm nhạc một cách chân thực ngay cả ở mức cao âm lượng cao. Bên cạnh đó, Havit Fuxi-H5D còn đem tới trải nghiệm đeo êm ái với thiết kế gọn nhẹ, êm ái, cho phép nghe nhạc giải trí suốt nhiều giờ mà không hề cảm thấy đau mỏi tai.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/a/tai-nghe-co-day-havit-fuxi-h5d_7_.png', 120, '2025-10-18 00:37:01'),
(16, 'Galaxy Tab S11 Wifi 12GB 128GB', 'Samsung', 'tablet', 18489998.00, 'Máy tính bảng Samsung Galaxy Tab S11 WiFi sở hữu màn hình 11 inch Dynamic AMOLED 2X, độ phân giải 2.5K, tần số quét 120Hz cùng với hỗ trợ bút S Pen. Máy chạy chip Dimensity 9400+ đi kèm RAM 12GB và bộ nhớ 128GB. Mẫu máy tính bảng Samsung này còn sở hữu viên pin 8400mAh sạc nhanh 45W, cùng thiết kế khung nhôm sang trọng.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/m/a/may-tinh-bang-samsung-galaxy-tab-s11_2.jpg', 300, '2025-10-18 00:40:18'),
(20, 'Lenovo Idea Tab Pro Wifi 8GB 256GB ZAE40190VN', 'Lenovo', 'tablet', 11490000.00, 'Máy tính bảng Lenovo Idea Tab Pro kèm bút, bàn phím trang bị vi xử lý MediaTek Dimensity 8300 với thiết kế 4nm mạnh mẽ, đi kèm bộ nhớ lên đến 256GB. Màn hình 12.7 inch 3K độ phân giải 2944 x 1840, tốc độ làm tươi 144Hz mang lại trải nghiệm hình ảnh sắc nét. Với dung lượng 10200mAh và sạc nhanh 45W, viên pin này đảm bảo thời gian sử dụng dài và hiệu quả.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/m/a/may-tinh-bang-lenovo-idea-tab-pro-kem-but-ban-phim_1_.png', 300, '2025-10-20 05:50:24'),
(21, ' Bluetooth True Wireless SoundPeats T3 Pro', 'Soundpeats', 'headphone', 340000.00, 'Tai nghe Soundpeats T3 Pro ANC được trang bị màng loa 12mm, kết nối Bluetooth 5.4 và công nghệ khử ồn chủ động với khả năng giảm tiếng ồn -35dB. Sản phẩm tai nghe Soundpeats có lượng pin 7 giờ ở tai nghe và 28 giờ khi kết hợp hộp sạc, thiết kế nhỏ gọn với kiểu dáng bo tròn. Tai nghe có chế độ Game Mode với độ trễ thấp 80ms, âm thanh không gian và kháng nước IPX4.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/a/tai-nghe-bluetooth-soundpeats-t3-pro-new_4_.png', 1200, '2025-10-20 14:05:48'),
(22, 'ASUS ROG Phone 6 Mediatek', 'Asus', 'smartphone', 24000000.00, 'Asus Rog Phone 6 Mediatek được trang bị chip xử lý MediaTek Dimensity 7000 mạnh mẽ kết hợp cùng dung lượng RAM 12GB và bộ nhớ trong lên đến 256GB. Bên cạnh đó, chiếc smartphone cũng sở hữu màn hình 6.78 inch Full HD+ với tần số quét đạt 165Hz. Bạn có thể sử dụng điện thoại trong thời gian dài với viên pin 6000mAh và công suất sạc 65W.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/f/b/fbhgjj_2.png', 120, '2025-10-22 02:39:40'),
(23, 'Xiaomi Mi Band 8', 'Xiaomi', 'smartwatch', 680000.00, 'Chế độ luyện tập, Đo nhịp tim, Đo lượng oxy trong máu, Đếm bước chân, Tính calo tiêu thụ, Đo mức độ stress, Đo VO2 max (Đo lượng tiêu thụ oxy tối đa)', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/3/_/3_338.jpg', 1200, '2025-10-23 01:46:53'),
(24, 'Samsung Viewfinity S8 UHD LS27B800PXEXXV 27 inch', 'Samsung', 'accessory', 7449999.00, 'Màn hình Samsung Viewfinity S8 UHD LS27B800PXEXXV 27 inch cho trải nghiệm thị giác vượt trội, xứng đáng là một công cụ hữu ích dành cho những người chuyên thiết kế đồ họa. Bên cạnh khả năng hiển thị hình ảnh rõ nét với đa dạng màu sắc sống động, chiếc màn hình đồ hoạ này còn giúp bảo vệ thị lực, cũng như cho phép làm việc với mọi điều kiện ánh sáng.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/m/a/man-hinh-samsung-viewfinity-s8-uhd-ls27b800pxexxv-27-inch-4.jpg', 0, '2025-10-23 01:48:36'),
(25, 'Xiaomi Mi Home Security C500 Pro', 'Xiaomi', 'accessory', 1090000.00, 'Camera Xiaomi Mi Home Security C500 Pro sở hữu khả năng ghi hình 3K rõ nét nhờ ống kính 5MP, chế độ HRD hỗ trợ ghi hình ngược sáng. Mẫu camera Xiaomi giám sát này còn được tích hợp thêm nhiều công nghệ hình ảnh cùng khả năng nhận biết chuyển động thông minh. Với hệ thống microphone và loa công suất lớn, người dùng còn có thể thực hiện các cuộc gọi hai chiều rõ ràng.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/c/a/camera-xiaomi-mi-home-security-c500-pro.png', 0, '2025-10-25 01:05:44'),
(26, ' AERO X16 EG61H-X161VH93VNC64AH', 'Gigabyte', 'laptop', 36990000.00, 'Laptop Gigabyte Aero X16 EG61H-X161VH93VNC64AH Ryzen AI 7 tích hợp CPU AMD Ryzen AI 7 350, GPU RTX 5060 và RAM 32GB đem đến trải nghiệm đa nhiệm vượt trội. Mẫu laptop AI này cung cấp chất lượng hiển thị chuẩn xác trên màn hình 16 inch WQXGA. Trọng lượng máy chỉ 1.99kg giúp người dùng thuận tiện di chuyển và sử dụng linh hoạt hằng ngày.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/e/text_ng_n_3__7_234.png', 120, '2025-10-25 01:13:03'),
(27, 'Lenovo Tab M11 4G (4GB 64GB) ZADB0134VN', 'Lenovo', 'tablet', 4590000.00, 'Lenovo Tab M11 4G 4GB/128GB mở ra thế giới giải trí sinh động với màn hình IPS LCD 11 inch, độ phân giải 1200 x 1920 Pixels, tần số quét 90 Hz. Âm thanh Dolby Atmos và tính năng Google Kids Space biến tablet này thành công cụ giải trí và học tập tuyệt vời cho cả gia đình.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/m/a/may-tinh-bang-lenovo-tab-m11_2__5.png', 100, '2025-10-25 05:22:08'),
(28, 'JBL Sense Lite', 'JBL', 'headphone', 2590000.00, 'Tai nghe thể thao JBL Sense Lite là mẫu tai nghe nổi bật với công nghệ JBL OpenSound độc quyền, mang đến trải nghiệm âm thanh sống động. Sản phẩm được trang bị driver 18x11mm cùng thuật toán tăng bass tự động, giúp tái tạo âm thanh mạnh mẽ. Bên cạnh đó, JBL Sense Lite còn tích hợp 4 micro cùng thiết kế chống ồn gió hiệu quả. ', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/a/tai-nghe-the-thao-jbl-sence-lite_17__1.png', 0, '2025-10-25 05:27:13'),
(29, ' DJI Mini (TX+RX) 1 Mic', 'DJI', 'accessory', 1575000.00, 'Microphone không dây DJI Mini 1 Mic (TX+RX) sở hữu thiết kế vô cùng nhỏ gọn với trọng lượng chỉ rơi vào khoảng 10gram. Cùng thời lượng pin vượt trội, mic có thể sử dụng liên tục với thời lượng pin lên tới 11.5 giờ (Với Transmitter - TX) và 10.5 giờ (Với Receiver - RX). Nhờ vào khả năng kết nối mạnh mẽ, mẫu micro thu âm DJI này có thể hoạt động ổn định ở khoảng cách đến 400m.', '', '', '', '', '', 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/m/i/microphone-khong-day-dji-mini-1-mic-tx-rx_3_.png', 120, '2025-10-28 08:48:32');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `purchase_items`
--

CREATE TABLE `purchase_items` (
  `item_id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) DEFAULT 1,
  `price` decimal(15,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Đang đổ dữ liệu cho bảng `purchase_items`
--


-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(20) DEFAULT 'customer',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`order_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Chỉ mục cho bảng `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`product_id`);

--
-- Chỉ mục cho bảng `purchase_items`
--
ALTER TABLE `purchase_items`
  ADD PRIMARY KEY (`item_id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `orders`
--
ALTER TABLE `orders`
  MODIFY `order_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT cho bảng `products`
--
ALTER TABLE `products`
  MODIFY `product_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT cho bảng `purchase_items`
--
ALTER TABLE `purchase_items`
  MODIFY `item_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT cho bảng `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `purchase_items`
--
ALTER TABLE `purchase_items`
  ADD CONSTRAINT `purchase_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `purchase_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
