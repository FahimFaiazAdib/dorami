CREATE TABLE products (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,name VARCHAR(160) NOT NULL,category VARCHAR(80) NOT NULL,description TEXT,price DECIMAL(10,2) NOT NULL,image VARCHAR(255) NOT NULL,stock INT UNSIGNED NOT NULL DEFAULT 0,featured TINYINT(1) NOT NULL DEFAULT 0,active TINYINT(1) NOT NULL DEFAULT 1,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE orders (id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,order_code VARCHAR(30) UNIQUE NOT NULL,customer_name VARCHAR(120) NOT NULL,phone VARCHAR(30) NOT NULL,email VARCHAR(160),address TEXT NOT NULL,note TEXT,items JSON NOT NULL,subtotal DECIMAL(10,2) NOT NULL,delivery_fee DECIMAL(10,2) NOT NULL,total DECIMAL(10,2) NOT NULL,status ENUM('pending','confirmed','processing','delivered','cancelled') DEFAULT 'pending',created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE messages (id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,name VARCHAR(120) NOT NULL,phone VARCHAR(30) NOT NULL,email VARCHAR(160),message TEXT NOT NULL,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT INTO products(name,category,description,price,image,stock,featured) VALUES
('Crimson Promise','Bouquets','Premium red roses wrapped in charcoal paper',2190,'assets/images/category-1.webp',20,1),
('Blush Garden','Arrangements','Soft pink roses arranged in a woven basket',2790,'assets/images/category-2.webp',15,1),
('Golden Moments Hamper','Gift Hampers','A carefully curated luxury gift box',3490,'assets/images/category-3.webp',12,1),
('Cuddle Bear','Soft Toys','A soft caramel teddy with satin bow',1290,'assets/images/category-4.webp',25,1),
('Chocolate Reverie','Cakes','Rich chocolate celebration cake',1890,'assets/images/category-5.webp',10,1),
('Peace Lily','Plants','Fresh indoor peace lily in ceramic planter',990,'assets/images/category-6.webp',18,1);
