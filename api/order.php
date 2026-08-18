<?php
require __DIR__.'/bootstrap.php';
if ($_SERVER['REQUEST_METHOD']!=='POST') respond(['error'=>'Method not allowed'],405);
$d=body(); $name=text($d['name']??'',120); $phone=text($d['phone']??'',30); $address=text($d['address']??'',500); $items=$d['items']??[];
if (!$name || !preg_match('/^[0-9+\- ]{8,20}$/',$phone) || !$address || !is_array($items) || !$items) respond(['error'=>'Please complete all required fields'],422);
$ids=[]; foreach($items as $it){$id=(int)($it['id']??0);$q=max(1,min(20,(int)($it['qty']??1)));if($id)$ids[$id]=$q;}
if(!$ids) respond(['error'=>'Cart is empty'],422);
$ph=implode(',',array_fill(0,count($ids),'?')); $st=$pdo->prepare("SELECT id,name,price,stock FROM products WHERE active=1 AND id IN ($ph)");$st->execute(array_keys($ids));$products=$st->fetchAll();
$total=0;$clean=[];foreach($products as $p){$q=min($ids[$p['id']],(int)$p['stock']);if($q<1)continue;$total+=(float)$p['price']*$q;$clean[]=['id'=>(int)$p['id'],'name'=>$p['name'],'price'=>(float)$p['price'],'qty'=>$q];}
if(!$clean) respond(['error'=>'Selected products are unavailable'],422);
$delivery=$total>=3000?0:120;$grand=$total+$delivery;$code='DRM'.date('ymd').strtoupper(substr(bin2hex(random_bytes(4)),0,6));
$pdo->beginTransaction();try{$st=$pdo->prepare("INSERT INTO orders(order_code,customer_name,phone,email,address,note,items,subtotal,delivery_fee,total,status) VALUES(?,?,?,?,?,?,?,?,?,?,'pending')");$st->execute([$code,$name,$phone,text($d['email']??'',160),$address,text($d['note']??'',500),json_encode($clean,JSON_UNESCAPED_UNICODE),$total,$delivery,$grand]);$pdo->commit();}catch(Throwable $e){$pdo->rollBack();respond(['error'=>'Could not place order'],500);}
respond(['success'=>true,'order_code'=>$code,'total'=>$grand],201);
