<?php
require __DIR__.'/bootstrap.php';
$rows=$pdo->query("SELECT id,name,category,description,price,image,stock FROM products WHERE active=1 ORDER BY featured DESC,id DESC")->fetchAll();
respond(['products'=>$rows]);
