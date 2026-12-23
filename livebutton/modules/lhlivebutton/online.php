<?php
$dep = (int)$Params['user_parameters']['dep'];
$sync = erLhcoreClassModelChatConfig::fetch('sync_sound_settings')->data;
$isOnline = (bool)erLhcoreClassChat::isOnline($dep > 0 ? $dep : false, false, array(
    'online_timeout' => (int)$sync['online_timeout']
));
