<?php
require __DIR__.'/bootstrap.php';
if($_SERVER['REQUEST_METHOD']!=='POST')respond(['error'=>'Method not allowed'],405);$d=body();$name=text($d['name']??'',120);$phone=text($d['phone']??'',30);$message=text($d['message']??'',1000);if(!$name||!$phone||!$message)respond(['error'=>'All fields are required'],422);$st=$pdo->prepare('INSERT INTO messages(name,phone,email,message) VALUES(?,?,?,?)');$st->execute([$name,$phone,text($d['email']??'',160),$message]);respond(['success'=>true],201);
