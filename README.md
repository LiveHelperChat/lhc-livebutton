# lhc-livebutton

Live Button for Live Helper Chat (https://livehelperchat.com/)

A dynamic extension that generates a customizable live chat button for websites and HTML email signatures. The button automatically checks department online status in real-time, and the email signature image updates dynamically based on operator availability.

<img width="849" height="639" alt="Screenshot 2026-12-23 222511" src="https://github.com/user-attachments/assets/8a5e32d5-4225-49eb-9d22-aa5ef187e4c6" />


## Features
- Real-time online status checking for departments
- Dynamic PNG image generation for email signatures (updates when email is opened)
- Light and dark theme support
- Customizable online/offline text messages
- Department and widget theme selection
- CORS-enabled endpoints for cross-domain integration
- Zero external dependencies: uses PHP GD library for image generation
- Secure: input sanitization, output escaping, and safe image rendering

## Requirements
- Live Helper Chat (any recent version)
- PHP 7.4 or higher with GD library enabled
- Write permissions on the lhc_web/extension/ directory

## Installation

1. Download the extension
Download the latest version from the Releases section and extract the lhc-livebutton-X.Y.Z.zip file.
Alternatively, clone the repository directly into your extensions folder:
cd /path/to/lhc_web/extension/
git clone https://github.com/PeopleInside/lhc-livebutton.git

2. Copy the folder
Ensure that the livebutton folder is placed exactly here:
lhc_web/extension/livebutton/
Important: The folder to copy is livebutton, not the entire repository root.

3. Register the extension
Open the file lhc_web/settings/settings.ini.php and add livebutton to the extensions array, without removing any existing extensions:
'extensions' => array(
    0 => 'other_existing_extension',
    1 => 'livebutton',
),

4. Clear the cache
From the LHC admin panel, navigate to: System configuration -> Clear cache

5. Configure and generate code
Open the following URL in your browser:
https://yourdomain.com/index.php/site_admin/system/htmlcodebeta
Or navigate to: System configuration -> HTML code
Then select the "Live button" tab.

## Configuration Options

The extension provides a visual configuration interface where you can:
- Base URL: Your Live Helper Chat installation URL
- Department: Select which department to monitor (optional)
- Widget theme: Choose a custom chat widget theme (optional)
- Language: Set the chat language code (optional)
- Online text: Custom text when operators are online (max 30 characters)
- Offline text: Custom text when operators are offline (max 30 characters)
- Theme: Light or dark mode for the email signature image

The interface generates two code snippets:

1. Website embed code
A div element with data attributes and a script tag that loads the live button functionality.

2. Email signature code
An HTML anchor tag with a dynamic PNG image that reflects real-time operator status.

## Public Endpoints

The extension exposes the following public endpoints (no authentication required):

- /index.php/livebutton/status/{department_id}
Returns JSON with online status: {"isonline": true/false}

- /index.php/livebutton/image/{department_id}
Generates a dynamic PNG image showing online/offline status

- /index.php/livebutton/departments
Returns JSON array of all available departments

- /index.php/livebutton/themes
Returns JSON array of all available widget themes

All endpoints support CORS (Access-Control-Allow-Origin: *).

## Uninstallation
1. Open lhc_web/settings/settings.ini.php
2. Remove livebutton from the extensions array
3. Clear the LHC cache
4. (Optional) Delete the lhc_web/extension/livebutton/ directory

## Development Structure
livebutton/
|-- bootstrap/
|   |-- bootstrap.php           (Extension initialization)
|-- design/
|   |-- livebuttontheme/
|       |-- fonts/              (DejaVu Sans font for image generation)
|       |-- js/                 (Frontend JavaScript for website button)
|       |-- tpl/                (Templates and UI hooks)
|-- modules/
    |-- lhlivebutton/
        |-- module.php          (Route definitions)
        |-- status.php          (Online status endpoint)
        |-- image.php           (Dynamic PNG generation)
        |-- departments.php     (Departments list endpoint)
        |-- themes.php          (Themes list endpoint)
        |-- online.php          (Online status helper)

## Disclaimer
This software is provided "AS IS", without any warranty. While it has been tested and reasonable efforts are made to ensure security and reliability, no guarantees are provided. As an open project, anyone may contribute or report issues, but this does not imply endorsement or liability from the maintainers.

You use this software entirely at your own risk. The authors and contributors are not liable for any damages, data loss, or unexpected behavior resulting from its use, modification, or distribution. Always review and test the code independently before deploying it in critical or production environments.

## License
This project is distributed under the GNU GPLv3 License.
Copyright (C) 2026 PeopleInside
This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

## Contributing
Bug reports, feature suggestions, and pull requests are welcome! Please open an issue or submit a PR.
