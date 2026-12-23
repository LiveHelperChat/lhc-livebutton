<?php
$Module = array('name' => 'Live button', 'variable_params' => true);
$ViewList = array();
// Public endpoints provide button status, images, and generator choices.
$ViewList['status'] = array('params' => array('dep'));
$ViewList['image'] = array('params' => array('dep'));
$ViewList['departments'] = array('params' => array());
$ViewList['themes'] = array('params' => array());
$FunctionList = array();
