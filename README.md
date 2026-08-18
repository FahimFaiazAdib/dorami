# Dorami flower & gift shop

A responsive PHP/MySQL ecommerce website designed for cPanel shared hosting.

## ExonHost setup

1. In cPanel, create a MySQL database and user, then grant **All Privileges**.
2. Open phpMyAdmin, select that database, and import `database/schema.sql`.
3. Copy `config.example.php` to `config.php` and enter the database, domain and admin details.
4. Upload everything inside this `dorami` folder to `public_html`.
5. Turn on the free SSL certificate in cPanel, then visit the domain.
6. Admin orders are available at `/admin/`.

Change the placeholder phone number in `index.html` before launch. The checkout currently uses cash on delivery. For bKash/Nagad or card payment, connect the chosen merchant gateway in `api/order.php` after merchant credentials are issued.

## Local preview

Static preview: `php -S localhost:8080` in this folder. Product fallback data works without MySQL; live order/contact saving requires the configured database.
