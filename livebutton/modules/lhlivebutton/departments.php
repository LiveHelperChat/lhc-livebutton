<?php
if (!erLhcoreClassUser::instance()->isLogged()) {
    http_response_code(403);
    exit;
}
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
$items = array();
// Same visibility rule LHC applies in the admin panel: only the operator's departments,
// unless the operator has the lhdepartment / see_all permission.
$filter = array_merge_recursive(
    erLhcoreClassUserDep::conditionalDepartmentFilter(),
    array('limit' => false, 'sort' => 'name ASC')
);
// An operator without departments must get nothing, never an empty IN () condition.
if (isset($filter['filterin']['id']) && empty($filter['filterin']['id'])) {
    $filter['filterin']['id'] = array(-1);
}
foreach (erLhcoreClassModelDepartament::getList($filter) as $item) {
    $items[] = array('id' => (int)$item->id, 'name' => (string)$item->name);
}
echo json_encode($items);
exit;
