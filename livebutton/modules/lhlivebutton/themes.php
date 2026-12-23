<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
$items = array();
foreach (erLhAbstractModelWidgetTheme::getList(array('limit' => false)) as $item) {
    $items[] = array('id' => (int)$item->id, 'name' => (string)$item->name);
}
echo json_encode($items);
exit;
