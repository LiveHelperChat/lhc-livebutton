INSTALLATION
1. Copy the "livebutton" folder to lhc_web/extension/.
2. Add 'extensions' => array(0 => 'livebutton') to lhc_web/settings/settings.ini.php, preserving any existing extensions.
3. Clear the Live Helper Chat cache.
4. Open /site_admin/system/htmlcodebeta and select the "Live button" tab.

The extension provides a website embed that checks department online status, plus an HTML email signature image. Email clients do not run JavaScript; the linked image is refreshed whenever the message is opened. Email image colors follow the selected light or dark setting.
