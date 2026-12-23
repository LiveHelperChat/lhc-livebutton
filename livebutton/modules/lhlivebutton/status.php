<?php
include 'extension/livebutton/modules/lhlivebutton/online.php';
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');
header('Cache-Control: no-store');
echo json_encode(array('isonline' => $isOnline));
exit;
