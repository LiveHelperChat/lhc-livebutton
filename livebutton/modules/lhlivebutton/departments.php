<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
$items = array();
foreach (erLhcoreClassModelDepartament::getList(array('limit' => false, 'sort' => 'name ASC')) as $item) {
    $items[] = array('id' => (int)$item->id, 'name' => (string)$item->name);
}
echo json_encode($items);
exit;
