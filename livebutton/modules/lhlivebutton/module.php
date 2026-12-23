<?php
$Module = array('name' => 'Live button', 'variable_params' => true);
$ViewList = array();
// Status and image are public; generator choices require a logged in operator.
$ViewList['status'] = array('params' => array('dep'));
$ViewList['image'] = array('params' => array('dep'));
$ViewList['departments'] = array('params' => array());
$ViewList['themes'] = array('params' => array());
$FunctionList = array();
