<?php
if (!erLhcoreClassUser::instance()->isLogged()) {
    http_response_code(403);
    exit;
}
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
$items = array();
foreach (erLhAbstractModelWidgetTheme::getList(array('limit' => false)) as $item) {
    $items[] = array('id' => (int)$item->id, 'name' => (string)$item->name);
}
echo json_encode($items);
exit;
