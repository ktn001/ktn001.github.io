---
layout : default
pluginId : volvocars
plugin : Volvo
lang: en_US

creatorInfos: "Creator information"
cv_scopes: "Connected Vehicle API"
e_scopes: "Energy API"
ed_scopes: "Energy Device API"
l_scopes: "API Rental"


img01: 01_sign_up_volvodev.png
img02: 02_select_login_asoc.png
img03: 03_sign_in_volvodev.png
img04: 04_open_api_applications.png
img05: 05_wcreate_application.png
img06: 06_vcc_keys.png
img07: 07_publish.png
img08: 08_creator_info.png
img09: 09_scopes.png
img10: 10_redirectURL.png
img11: 11_public.png
img12: 12_summary.png
img13: 13_submit.png
img14: 14_credentials.png
img15: 15_configuration.png
img16: 16_no_account.png
img17: 17_editCompte.png
img18: 18_accountLie.png
img19: 19_configuration_nooauth.png
---
{% capture imagesPath %}/images/{{ page.lang }}/{{ page.plugin }}{% endcapture %}
# "volvocars" plugin for Jeedom

The **volvocars** plugin allows Jeedom to interact with your Volvo vehicle using
the Volvocars APIs.

Thanks to @Xav-74—I drew a lot of inspiration from his **My BMW** plugin for the widget and the panel.

# Prerequisites
{: .num}
Starting with the December 2026 release, the plugin uses the secure OAuth protocol for authentication
with Volvo Cars' servers. To ensure that your account linking process is successful and
In order for Volvo to validate the authentication response, **your Jeedom server must be
accessible from outside the network via HTTPS** (using Jeedom DNS or a custom domain name with
(valid SSL certificate).

  > :warning: Local access alone is not sufficient to complete authentication.

## Definition of the Redirect URI
{: .num}

As you'll see below, you'll need to specify a redirect URI when setting up
Authentication on the volvocars website. During the authentication process, the plugin must
Provide a redirect URI that must be exactly the same as the one specified in
Volvo Cars.

This URI must be in the format \
`https://<jedoom.external.DNS.name>/plugins/volvocars/core/php/oauth.php`

To ensure that the URI specified during setup on volvocars is identical to the URI that
will be sent by the plugin is to start by installing the plugin from the Jeedom Market, then
Activate it, then open its configuration page.

{% include image.html img=page.img19 %}

You can click on the [magic](https://api.iconify.design/fa-solid/magic.svg) icon to
Fill in the `Redirect URI` field with the value that will be sent by the plugin.

Save, then click the [copy](https://api.iconify.design/fa-solid/copy.svg) icon to
Copy the URI to the clipboard. You can then paste this URI into the address bar of the
Open your browser and check that you are taken to a blank page with the text **TEST OK**.

If that's not the case, correct the URI on the plugin's configuration page and try again.
test.

>:bulb: There's no point in going any further as long as the redirect URL isn't working!


# Registering Your Instance in the Volvo Cars Developer Portal
{: .num}
Your plugin instance must be registered on the developer.volvocars.com website for it to
so that you can grant it access to your vehicle's data.

  > :bulb: If you're upgrading from a version released before December 2026 and you're using a
  > If the app hasn't been published yet, you can skip directly to [Publishing
  > the app](#publicationapplication).<br>
  > You will then be able to edit your existing accounts.

## Creating a *developer* account
{: .num}

1. Go to the page [https://developer.volvocars.com/](https://developer.volvocars.com/){:target="_blank"}
1. Click **Sign up**

{% include image.html img=page.img01 %}
1. Select the account you want to use to log in to developper.volvocars:

{% include image.html img=page.img02 %}
1. Enter your username and password for the site selected in the previous step

{% include image.html img=page.img03 %}

## Creating an API application
{: .num}

1. Click on your login name, then click **Your API applications**

{% include image.html img=page.img04 %}
1. Enter a name for the app you're about to create, then click **Create**. If you have
If you have multiple Jeedom instances, it is recommended that you create an app for each instance in
on which the plugin will be installed:

{% include image.html img=page.img05 %}
1. Your new app is created using a pair of VCC API keys. You can go back to
Come back to this page later to retrieve your key.

{% include image.html img=page.img06 %}

## App release
{: .num}

1. Click **Publish**

{% include image.html img=page.img07 %}

1. Enter your personal information in the fields under **{{page.creatorInfos}}**

   > :bulb: For *Terms and Conditions URL*, enter\
https://\<your Jeedom\>/plugins/volvocars/core/php/conditions.php

{% include image.html img=page.img08 %}

1. Select all scopes from
   + {{page.cv_scopes}}
   + {{page.e_scopes}}
   + {{page.l_scopes}}

{% include image.html img=page.img09 %}

1. Enter the redirect URL

   > :bulb: Must be `https://<your Jeedom>/plugins/volvocars/core/php/oauth.php`\
\<your Jeedom\>: External DNS name of your Jeedom.

{% include image.html img=page.img10 %}
  
1. Enter the "Public" information (you'll probably be the only audience)
   
   > :bulb: For *terms and conditions URL*, enter\
`https://<your Jeedom>/plugins/volvocars/core/php/conditions.php`

{% include image.html img=page.img11 %}

1. Click *View summary*

{% include image.html img=page.img12 %}

1. Click *Submit*

{% include image.html img=page.img13 %}

1. Copy the **Client ID** and the **Client Secret**. You will need this information to
Set up the account in the plugin.

   > :warning: You will no longer have access to this information. If you lose it, you will need to create a
new app.

{% include image.html img=page.img14 %}

1. Click *Close*

# Installing the plugin
{: .num}

The plugin installs in the standard way from the Jeedom Market. After installing it, you need to
Enable and configure access to the VolvoCars APIs.

## Plugin Configuration
{: .num}

{% include image.html img=page.img15 %}

**API**
: Settings for the plugin's access to APIs
   + ***VCC-API Key***
: One of the two **VCC API keys**—either one will do—from the API application created above.

   + ***Client ID***
: The **Client ID** obtained when publishing the API application.

   + ***Secret Client***
: The **Secret Client** obtained when publishing the API application.

**Dashboard**
: \
   + ***Use the plugin's widget***
: The widget to use in the dashboard

**Commands**
: \
   + ***Windows and Doors***
: By default, a command is created for each opening (port, window, etc.). The values of these
Commands are strings of characters ('OPEN, CLOSED,...).
: If the `open` or `closed` option is selected, binary commands will also be created.
>:bulb: Commands will not be created for existing vehicles. After activating and
After saving these options, you must click the "Create Missing Commands" button
on the "Commands" tab for each vehicle.

# Accounts
{: .num}

Go to the plugin page.

{% include image.html img=page.img16 %}

Click *Add*, then enter the account name and save.

{% include image.html img=page.img17 %}

You can now link your account directly from the plugin by following these steps:

1. Click the "Link account to your Volvo ID" button.
1. A new tab will automatically open in your browser, taking you to the Volvo login page
ID.
1. Enter your login information (email address and password) to log in. (This step may
will be automatically ignored if you already have an active session at www.volvocars.com).
>:bulb: Don't forget to click "Remember Me." Otherwise, the account will lose its connection to the
>in about 30 minutes.
1. Next, confirm the permissions (scopes) that allow the plugin to access the necessary data.
1. Once the process is complete, the browser tab will close automatically and your account
will be linked (You can click `Refresh` to confirm this).

{% include image.html img=page.img18 %}

# Vehicles
{: .num}

Jeedom devices for vehicles associated with an account are automatically created (or updated)
(up to date) when syncing the account

## Synchronizing an account (creating vehicles)
{: .num}

+ Click the **Synchronization** button
+ Select the account to sync
+ The new vehicle is added to the list of vehicles

  > :bulb: In some cases, the image provider's website may block access attempts made by a script.
In this case, the Volvo logo will be displayed in place of the vehicle image. The vehicle image must
can be entered manually from the vehicle's configuration page.

{% include image.html img="with_car.png" %}

## Vehicle Configuration
{: .num}

{% include image.html img="configuration_vehicle.png" %}

+ **General Settings**

These settings are the standard settings for Jeedom devices. They will not be covered in detail here.

+ **Vehicle Settings**

These settings are filled in automatically when the account is synchronized. Editing these settings is disabled by default because they should not be modified by users.

If necessary, you can enable editing of these settings by clicking the `Edit` button

+ **Alert Settings**

   + *Electrical self-sufficiency*\
The value of the `al_electricAutonomy` command changes to **1** when the electric range is less than
at this limit.

   + *Thermal self-sufficiency*\
The value of the `al_fuelAutonomy` command changes to **1** when the thermal engine's range is less than
at this limit.

+ **Location Settings**

The GPS coordinates for two locations can be configured. Two commands will be created for each of these locations:
  + `distanceSite#`: Distance between the site and the vehicle
  + `presenceSite#`: a binary value indicating whether someone is on site

Settings:
  + *Name*\
If a site is renamed, the two associated commands will also be renamed if their names contain the old name
website name
  + *GPS coordinates*\
The site's GPS coordinates
  + *Maximum distance (in m)*\
Maximum distance (in meters) between the vehicle and the location for the vehicle to be marked as present at the location.
  + *Get GPS coordinates*\
Two buttons that automatically enter the site's GPS coordinates:
       + `Jeedom`: Retrieves the GPS coordinates from Jeedom that were entered in the Jeedom configuration.
       + `Vehicle`: Retrieves the vehicle's current location

+ **Description**

Open-source information

+ **Image**

Image of the vehicle to be used in the panel. If the vehicle image could not be retrieved during
When the account is synced, it will be replaced by a Volvo logo and a "Retrieve Image" button
of the vehicle` (see below for instructions on how to manually retrieve the image).

+ **Raw data**

This button opens a pop-up window displaying the data as provided by the APIs. This information can
be useful for analysis in the event of a problem.

# Manual image retrieval
{: .num}

+ If the vehicle image could not be loaded, the Volvo logo and the `Retrieve a vehicle image` button are displayed:

{% include image.html img="no_image.png" %}

+ Click the `Get a picture of the vehicle` button\
   + The logo is replaced by an image of the vehicle
   + The `Retrieve a Vehicle Image` button is no longer displayed:\
   + An area is marked for pasting the image of the vehicle

{% include image.html img="image_ready.png" %}

+ Use the context menu (NO KEYBOARD SHORTCUT!) to copy the image.

{% include image.html img="copy_image.png" %}

+ Use the context menu (NO KEYBOARD SHORTCUT!) to paste the image into
the designated area.

{% include image.html img="paste_image.png" %}

+ The image is sent to the plugin
+ The area designated for receiving a copy of the image is no longer displayed.

{% include image.html img="image_uploaded.png" %}

# Commands
{: .num}

## Actions
{: .num}

The plugin can send the following commands to the vehicle

+ **unlock**\
Unlocking the vehicle
+ **lock**\
Vehicle Locking
+ **lockReduced**\
Locking with reduced alarm mode
+ **climStart**\
Starting the air conditioning
+ **climStop**\
Air conditioning shut-off
+ **honk**\
Klaxonne
+ **flash**\
The vehicle's turn signals are flashing.
+ **honk_flash**\
Simultaneous execution of the *honk* and *flash* commands

The commands that are actually enabled in the plugin for a vehicle depend on
vehicle features that are reported via APIs (endpoint *commands*).

## News
{: .num}

  > :bulb: *info* commands are not created when the vehicle is created. They are created
dynamically after the vehicle is activated, based on data received from APIs.

<table class="commandes">
	<thead>
		<tr>
<th style='min-width:150px'>Last Name</th>
<th>LogicalId</th>
<th>API endpoint</th>
<th>Subtype</th>
<th>Values/Unit</th>
<th>Description</th>
</tr>
</thead>
	<tbody>

		<!-- -------- -->
<!-- GLOBAL -->
		<!-- -------- -->
		<tr>
<td class="subtitle" colspan="6">GENERAL</td>
</tr>
		<tr>
<td rowspan="4">Availability</td>
<td rowspan="4">availability</td>
<td rowspan="4">accessibility</td>
<td rowspan="4">text</td>
<td>"AVAILABLE"</td>
<td>The vehicle is connected</td>
</tr>
		<tr>
<td>"UNAVAILABLE"</td>
<td>The vehicle is disconnected</td>
</tr>
		<tr>
<td>"UNSPECIFIED"</td>
<td>Information not available</td>
</tr>
		<tr>
<td>"QUOTA_OUT"</td>
<td>The API call quota has been reached</td>
</tr>
		<tr>
<td rowspan="5">reason for unavailability</td>
<td rowspan="5">unavailableReason</td>
<td rowspan="5">accessibility</td>
<td rowspan="5">text</td>
<td>"NO_INTERNET"</td>
<td>No internet</td>
</tr>
		<tr>
<td>"POWER_SAVING_MODE"</td>
<td>Vehicle in standby mode</td>
</tr>
		<tr>
<td>"CAR_IN_USE"</td>
<td>Vehicle User Guide</td>
</tr>
		<tr>
<td>"UNSPECIFIED"</td>
<td>Information not available</td>
</tr>
		<tr>
			<td>""</td>
<td>The vehicle is available</td>
</tr>
		<tr>
<td>odometer</td>
<td>odometer</td>
<td>odometer</td>
<td>digital</td>
<td>Km</td>
<td>Vehicle mileage</td>
</tr>
		<tr>
<td rowspan="12">service</td>
<td rowspan="12">service</td>
<td rowspan="12">diagnostics</td>
<td rowspan="12">text</td>
<td>"NO_WARNING"</td>
<td>No service required</td>
</tr>
		<tr>
<td>"REGULAR_MAINTENANCE_ALMOST_TIME_FOR_SERVICE"</td>
<td>Service deadline approaching</td>
</tr>
		<tr>
<td>"ENGINE_HOURS_ALMOST_TIME_FOR_SERVICE"</td>
<td>Motor operating time before service is almost up</td>
</tr>
		<tr>
<td>"DISTANCE_DRIVEN_ALMOST_TIME_FOR_SERVICE"</td>
<td>Mileage for a service soon to be reached</td>
</tr>
		<tr>
<td>"REGULAR_MAINTENANCE_TIME_FOR_SERVICE"</td>
<td>Service deadline met</td>
</tr>
		<tr>
<td>"ENGINE_HOURS_TIME_FOR_SERVICE"</td>
<td>Motor operating time before service has elapsed</td>
</tr>
		<tr>
<td>"DISTANCE_DRIVEN_TIME_FOR_SERVICE"</td>
<td>Mileage for a service due</td>
</tr>
		<tr>
<td>"REGULAR_MAINTENANCE_OVERDUE_FOR_SERVICE"</td>
<td>Service deadline exceeded</td>
</tr>
		<tr>
<td>"ENGINE_HOURS_OVERDUE_FOR_SERVICE"</td>
<td>Motor runtime before service exceeded</td>
</tr>
		<tr>
<td>"DISTANCE_DRIVEN_OVERDUE_FOR_SERVICE."</td>
<td>Mileage for an expired service</td>
</tr>
		<tr>
<td>"UNKNOWN_WARNING"</td>
<td>Unknown alert</td>
</tr>
		<tr>
<td>"UNSPECIFIED"</td>
<td>undetermined</td>
</tr>
		<tr>
<td rowspan="5">Reason for the service</td>
<td rowspan="5">serviceTrigger</td>
<td rowspan="5">diagnostics</td>
<td rowspan="5">text</td>
<td>CALENDAR_TIME</td>
<td>Time elapsed since the last service</td>
</tr>
		<tr>
<td>"DISTANCE"</td>
<td>Distance traveled since the last service</td>
</tr>
		<tr>
<td>"ENGIME_HOURS"</td>
<td>Motor operating time</td>
</tr>
		<tr>
<td>"UNSPECIFIED"</td>
<td>Not specified</td>
</tr>
		<tr>
<td>"UNKNOWN"</td>
<td>Unknown</td>
</tr>
		<tr>
<td>Engine Hours Before Service</td>
<td>engineHoursToService</td>
<td>diagnostics</td>
<td>digital</td>
<td>Hours</td>
<td>Motor operating time before the next service</td>
</tr>
		<tr>
<td>Distance Before Service</td>
<td>distanceToService</td>
<td>diagnostics</td>
<td>digital</td>
<td>Kilometers</td>
<td>Distance to the next service</td>
</tr>
<td>Days until service</td>
<td>timeToService</td>
<td>diagnostics</td>
<td>digital</td>
<td>Days</td>
<td>Number of days the service has been active.<br>The volvocars API returns either a number of days or a number of months.
The plugin converts the number of months into the number of days. Therefore, there may be an error of 30 days.</td>
		<tr>
</tr>
	
		<!-- ------------ -->
<!-- LOCALIZATION -->
		<!-- ------------ -->
		<tr>
<td class="subtitle" colspan="6">LOCATION</td>
</tr>
		<tr>
<td>position</td>
<td>position</td>
<td>rental</td>
<td>GPS coordinates</td>
<td>&lt;latitude&gt;,&lt;longitude&gt;</td>
<td>vehicle location</td>
</tr>
		<tr>
<td>remote &lt;site_name_1&gt;</td>
<td>remoteSite1</td>
			<td></td>
<td>digital</td>
<td>meter</td>
<td>Distance between the vehicle and Site 1</td>
</tr>
		<tr>
<td rowspan="2">website &lt;site_name_1&gt;</td>
<td rowspan="2">presenceSite1</td>
			<td rowspan="2"></td>
<td rowspan="2">binary</td>
			<td>0</td>
<td>The vehicle is not at Site 1</td>
</tr>
		<tr>
			<td>1</td>
<td>The vehicle is at Site 1</td>
</tr>
		<tr>
<td>distance &lt;site_name_2&gt;</td>
<td>distanceSite2</td>
			<td></td>
<td>digital</td>
<td>meter</td>
<td>Distance between the vehicle and Site 1</td>
</tr>
		<tr>
<td rowspan="2">website &lt;site_name_2&gt;</td>
<td rowspan="2">presenceSite2</td>
			<td rowspan="2"></td>
<td rowspan="2">binary</td>
			<td>0</td>
<td>The vehicle is not at Site 2</td>
</tr>
		<tr>
			<td>1</td>
<td>The vehicle is at Site 2</td>
</tr>
	
		<!-- -------- -->
<!-- OPENINGS -->
		<!-- -------- -->
		<tr>
<td class="subtitle" colspan="6">WINDOWS AND DOORS</td>
</tr>
		<tr>
<td rowspan="3">Locked</td>
<td rowspan="3">locked</td>
<td rowspan="3">doors</td>
<td rowspan="3">text</td>
<td>LOCKED</td>
<td>Lock Vehicle</td>
</tr>
		<tr>
<td>UNLOCKED</td>
<td>Unlock Vehicle</td>
</tr>
		<tr>
<td>UNSPECIFIED</td>
<td>Information not available</td>
</tr>
		<tr>
			<td rowspan="8">
Status of left front door<BR>
Condition of the right front port <BR>
Left rear door status <BR>
Condition of the right rear port <BR>
hood status <br>
Tailgate status <br>
hatch status<br>
</td>
			<td rowspan="8">
doorFlState<br>
doorFrState<br>
doorRlState<br>
doorRrState<br>
hoodState<br>
tailState<br>
tankState<br>
</td>
			<td rowspan="8">
doors
</td>
			<td rowspan="12">
text
</td>
<td rowspan="3">CLOSED</td>
<td rowspan="3">closed</td>
</tr>
		<tr>
</tr>
		<tr>
</tr>
		<tr>
<td rowspan="3">AJAR</td>
<td rowspan="3">partially open</td>
</tr>
		<tr>
</tr>
		<tr>
</tr>
		<tr>
<td rowspan="3">OPEN</td>
<td rowspan="3">open</td>
</tr>
		<tr>
</tr>
		<tr>
			<td rowspan="4">
Condition of left front window<br>
Condition of right front window<br>
Condition of left rear window<br>
Condition of the rear right window <br>
Roof Condition<br>
</td>
			<td rowspan="4">
winFlState<br>
winFrState<br>
winRlState<br>
winRrState<br>
roofState<br>
</td>
<td rowspan="4">Windows</td>
</tr>
		<tr>
<td rowspan="3">UNSPECIFIED</td>
<td rowspan="3">Information not available</td>
</tr>
		<tr>
</tr>
		<tr>
</tr>
		<tr>
			<td rowspan="2">
Left front door open<BR>
Right front port open<BR>
Left rear port open<BR>
Right rear port open<BR>
Left front window open<br>
Right front window open<br>
Left rear window open<br>
Right rear window open<br>
open hood<br>
open roof<br>
Tailgate open<br>
open hatch<br>
</td>
			<td rowspan="2">
doorFlOpen<br>
doorFrOpen<br>
doorRlOpen<br>
doorRrOpen<br>
winFlOpen<br>
winFrOpen<br>
winRlOpen<br>
winRrOpen<br>
hoodOpen<br>
roofOpen<br>
tailOpen<br>
tankOpen<br>
</td>
			<td rowspan="2"></td>
<td rowspan="2">binary</td>
			<td>0</td>
<td>not open</td>
</tr>
		<tr>
			<td>1</td>
<td>open</td>
</tr>
		<tr>
			<td rowspan="2">
Left front port closed<BR>
Right front port closed<BR>
Left rear port closed<BR>
Right rear port closed<BR>
Left front window closed<br>
Right front window closed<br>
Left rear window closed<br>
Right rear window closed<br>
Hood Closed<br>
closed roof<br>
Tailgate closed<br>
Hatch Closed<br>
</td>
			<td rowspan="2">
doorFlClosed<br>
doorFrClosed<br>
doorRlClosed<br>
doorRrClosed<br>
winFlClosed<br>
winFrClosed<br>
winRlClosed<br>
winRrClosed<br>
hoodClosed<br>
roofClosed<br>
tailClosed<br>
tankClosed<br>
</td>
			<td rowspan="2"></td>
<td rowspan="2">binary</td>
			<td>0</td>
<td>not closed</td>
</tr>
		<tr>
			<td>1</td>
<td>open</td>
</tr>
		<tr>
<td rowspan="2">Doors Closed</td>
<td rowspan="2">allDoorsClosed</td>§
			<td rowspan="2"></td>
<td rowspan="2">binary</td>
			<td>0</td>
<td>A port, hood, or trunk is not closed</td>
</tr>
		<tr>
			<td>1</td>
<td>All doors, as well as the hood and trunk, are closed</td>
</tr>
		<tr>
<td rowspan="2">Windows Closed</td>
<td rowspan="2">allWinsClosed</td>§
			<td rowspan="2"></td>
<td rowspan="2">binary</td>
			<td>0</td>
<td>A window or the roof is not closed</td>
</tr>
		<tr>
			<td>1</td>
<td>All the windows and the roof are closed</td>
</tr>
	
		<!-- ---------------- -->
<!-- Internal combustion engine -->
		<!-- ---------------- -->
		<tr>
<td class="subtitle" colspan="6">INTERNAL COMBUSTION ENGINE</td>
</tr>
	
		<tr>
<td rowspan="2">motor in operation</td>
<td rowspan="2">engineON</td>
<td rowspan="2">engine_status</td>
<td rowspan="2">binary</td>
			<td>0</td>
<td>motor at a standstill</td>
</tr>
		<tr>
			<td>1</td>
<td>motor running</td>
</tr>
		<tr>
<td>fuel consumption</td>
<td>consoFuel</td>
<td>statistics</td>
<td>digital</td>
<td>l/100 km</td>
<td>average fuel consumption calculated by the vehicle</td>
</tr>
		<tr>
<td>fuel consumption (trip)</td>
<td>consoFuelTrip</td>
<td>statistics</td>
<td>digital</td>
<td>l/100 km</td>
<td>Average fuel consumption since the start of the automatic trip</td>
</tr>
		<tr>
<td>fuel</td>
<td>fuelAmount</td>
<td>heating oil</td>
<td>digital</td>
<td>l</td>
<td>Amount of fuel remaining</td>
</tr>
		<tr>
<td>thermal autonomy</td>
<td>fuelAutonomy</td>
<td>statistics</td>
<td>digital</td>
<td>Km</td>
<td>Range with remaining fuel</td>
</tr>
		<tr>
<td rowspan="2">Low fuel range</td>
<td rowspan="2">al_fuelAutonomy</td>
			<td rowspan="2"/>
<td rowspan="2">binary</td>
			<td>0</td>
<td>Sufficient fuel autonomy</td>
</tr>
		<tr>
			<td>1</td>
<td>Low fuel range</td>
</tr>
	
<!-- OIL -->
		<tr>
<td rowspan="5">oil level</td>
<td rowspan="5">oilLevel</td>
<td rowspan="5">engine_diagnostics</td>
<td rowspan="5">text</td>
<td>"UNSPECIFIED"</td>
<td>Information not available</td>
</tr>
		<tr>
<td>"NO_WARNING"</td>
<td>Normal level</td>
</tr>
		<tr>
<td>"SERVICE_REQUIRED"</td>
<td>Requires a service</td>
</tr>
		<tr>
<td>"TOO_LOW"</td>
<td>Low level</td>
</tr>
		<tr>
<td>"TOO_HIGH"</td>
<td>High level</td>
</tr>
		<tr>
<td rowspan='2'>oil alert</td>
<td rowspan='2'>al_oil</td>
			<td rowspan='2'></td>
<td rowspan='2'>binary</td>
			<td>0</td>
<td>The oil level is normal</td>
</tr>
		<tr>
			<td>1</td>
			<td>Alerte (voir la commande <i>oil_level</i> pour plus de détails)</td>
</tr>
	
<!-- COOLANT -->
		<tr>
<td rowspan="3">coolant level</td>
<td rowspan="3">coolantLevel</td>
<td rowspan="3">engine_diagnostics</td>
<td rowspan="3">text</td>
<td>"UNSPECIFIED"</td>
<td>Information not available</td>
</tr>
		<tr>
<td>"NO_WARNING"</td>
<td>Normal level</td>
</tr>
		<tr>
<td>"TOO_LOW"</td>
<td>Low level</td>
</tr>
		<tr>
<td rowspan='2'>coolant alert</td>
<td rowspan='2'>al_coolant</td>
			<td rowspan='2'></td>
<td rowspan='2'>binary</td>
			<td>0</td>
<td>The level is normal</td>
</tr>
		<tr>
			<td>1</td>
			<td>Alerte (voir la commande <i>coolant_level</i> pour plus de détails)</td>
</tr>
	
		<!-- ----------------- -->
<!-- Electric motor -->
		<!-- ----------------- -->
		<tr>
<td class="subtitle" colspan="6">ELECTRIC MOTOR</td>
</tr>
		<tr>
<td>electricity consumption</td>
<td>consoElectric</td>
<td>statistics</td>
<td>digital</td>
<td>kW/100 km</td>
<td>Average fuel consumption calculated by the vehicle</td>
</tr>
		<tr>
<td>Electric range</td>
<td>electricAutonomy</td>
<td>statistics</td>
<td>digital</td>
<td>Km</td>
<td>Battery life based on remaining charge</td>
</tr>
		<tr>
<td rowspan="2">Low battery life</td>
<td rowspan="2">al_electricAutonomy</td>
			<td rowspan="2"/>
<td rowspan="2">binary</td>
			<td>0</td>
<td>Sufficient battery life</td>
</tr>
		<tr>
			<td>1</td>
<td>Low battery life</td>
</tr>
		<tr>
<td>battery charge level</td>
<td>batteryLevel</td>
<td>charge_status</td>
<td>digital</td>
			<td>%</td>
<td>Battery charge percentage</td>
</tr>
		<tr>
<td rowspan="6">Charge Status</td>
<td rowspan="6">chargingStatus</td>
<td rowspan="6">charge_status</td>
<td rowspan="6">text</td>
<td>"CHARGING_SYSTEM_CHARGING"</td>
<td>Charging in progress</td>
			<td></td>
</tr>
		<tr>
<td>"CHARGING_SYSTEM_IDLE"</td>
<td>Standby charging system</td>
</tr>
		<tr>
<td>"CHARGING_SYSTEM_DONE"</td>
<td>Charging complete</td>
</tr>
		<tr>
<td>"CHARGING_SYSTEM_FAULT"</td>
<td>Charging system error</td>
</tr>
		<tr>
<td>"CHARGING_SYSTEM_SCHEDULED"</td>
<td>Scheduled charging</td>
</tr>
		<tr>
<td>"CHARGING_SYSTEM_UNSPECIFIED"</td>
<td>Status: Undetermined</td>
</tr>
		<tr>
<td>Remaining charge time</td>
<td>Charging Time Remaining</td>
<td>charge_status</td>
<td>digital</td>
<td>minutes</td>
<td>Estimated time remaining until charging is complete</td>
</tr>
		<tr>
<td>Charge completion time</td>
<td>chargingEndTime</td>
			<td></td>
<td>text</td>
<td>dd HH:MM</td>
<td>Estimated end time of charge</td>
</tr>
		<tr>
<td rowspan="5">Outlet Status</td>
<td rowspan="5">connectorStatus</td>
<td rowspan="5">charge_status</td>
<td rowspan="5">text</td>
<td>"CONNECTION_STATUS_CONNECTED_AC"</td>
<td>Plugged into an AC outlet</td>
</tr>
		<tr>
<td>"CONNECTION_STATUS_CONNECTED_DC"</td>
<td>Connected to a DC terminal</td>
</tr>
		<tr>
<td>"CONNECTION_STATUS_DISCONNECTED"</td>
<td>Unplugged</td>
</tr>
		<tr>
<td>"CONNECTION_STATUS_FAULT"</td>
<td>Misleading</td>
</tr>
		<tr>
<td>"CONNECTION_STATUS_UNSPECIFIED"</td>
<td>Status: Undetermined</td>
</tr>
	
		<!-- ------ -->
<!-- WASHER -->
		<!-- ------ -->
		<tr>
<td class="subtitle" colspan="6">WINDOW CLEANER</td>
</tr>
		<tbody>
			<tr>
<td rowspan="3">Window-cleaning level</td>
<td rowspan="3">washerFluidLevel</td>
<td rowspan="3">diagnostics</td>
<td rowspan="3">text</td>
<td>"UNSPECIFIED"</td>
<td>Information not available</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Normal level</td>
</tr>
			<tr>
<td>"TOO_LOW"</td>
<td>Low level</td>
</tr>
			<tr>
<td rowspan='2'>Window-cleaning alert</td>
<td rowspan='2'>al_washerFluid</td>
<td rowspan='2'>binary</td>
				<td>0</td>
<td>The level is normal</td>
</tr>
			<tr>
				<td>1</td>
				<td>Alerte (voir la commande <i>washer_fluid_level</i> pour plus de détails)</td>
</tr>
		
			<!-- ------ -->
<!-- BRAKE -->
			<!-- ------ -->
			<tr>
<td class="subtitle" colspan="6">BRAKE FLUID</td>
</tr>
</tbody>
			<tr>
<td rowspan="3">Brake fluid level</td>
<td rowspan="3">brakeFluidLevel</td>
<td rowspan="3">brakes</td>
<td rowspan="3">text</td>
<td>"UNSPECIFIED"</td>
<td>Information not available</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Normal level</td>
</tr>
			<tr>
<td>"TOO_LOW"</td>
<td>Low level</td>
</tr>
			<tr>
<td rowspan='2'>brake fluid warning</td>
<td rowspan='2'>al_brake_fluid</td>
<td rowspan='2'>binary</td>
				<td>0</td>
<td>The level is normal</td>
</tr>
			<tr>
				<td>1</td>
				<td>Alerte (voir la commande <i>brake_fluid_fluid_level</i> pour plus de détails)</td>
</tr>
		
			<!-- ---- -->
<!-- TYRE -->
			<!-- ---- -->
			<tr>
<td class="subtitle" colspan="6">TIRE PRESSURE</td>
</tr>
			<tr>
				<td rowspan="5">
left front tire<br>
front right tire<br>
left rear tire<br>
right rear tire
</td>
				<td rowspan="5">
tyreFl<br>
tyreFr<br>
tyreRl<br>
tyreRr
</td>
<td rowspan="5">Tire</td>
<td rowspan="5">text</td>
<td>"UNSPECIFIED"</td>
<td>Information not available</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Normal pressure</td>
</tr>
			<tr>
<td>"VERY_LOW_PRESSURE"</td>
<td>Very low pressure</td>
</tr>
			<tr>
<td>"LOW_PRESSURE"</td>
<td>Low pressure</td>
</tr>
			<tr>
<td>"HIGH_PRESSURE"</td>
<td>High pressure</td>
</tr>
			<tr>
<td rowspan='2'>tire alert</td>
<td rowspan='2'>al_tyre</td>
				<td rowspan="2"></td>
<td rowspan='2'>binary</td>
				<td>0</td>
<td>The pressure readings are normal</td>
</tr>
			<tr>
				<td>1</td>
				<td>Alerte (voir les commandes <i>tyre_*</i> pour plus de détails)</td>
</tr>
		
			<!-- ------ -->
<!-- LIGHTS -->
			<!-- ------ -->
			<tr>
<td class="subtitle" colspan="6">LIGHTING</td>
</tr>
			<tr>
				<td rowspan="3">
Left brake light<br>
Right brake light<br>
center brake light<br>
left daytime light<br>
daylight saving time<br>
front fog lights<br>
rear fog lights<br>
hazard lights<br>
Left turn signal<br>
straight ahead<br>
Left turn signal<br>
Right turn signal<br>
Left front position light<br>
Right front position light<br>
Left rear position light<br>
Right rear taillight<br>
stove top <br>
Fire recedes<br>
side lights<br>
front left turn signal <br>
front right turn signal <br>
Left rear turn signal <br>
right rear turn signal
</td>
				<td rowspan="3">
al_brakeLightL<br>
al_brakeLightR<br>
al_brakeLightC<br>
al_daytimeRunningLightL<br>
al_daytimeRunningLightR<br>
al_fogLightF<br>
al_fogLightR<br>
al_hazardLights<br>
al_highBeamL<br>
al_highBeamR<br>
al_lowBeamL<br>
al_lowBeamR<br>
al_positionLightFl<br>
al_positionLightFr<br>
al_positionLightRl<br>
al_positionLightRr<br>
al_registrationPlateLight<br>
al_reverseLights<br>
al_sideMarkLights<br>
al_turnIndicationFl<br>
al_turnIndicationFr<br>
al_turnIndicationRl<br>
al_turnIndicationRr
</td>
<td rowspan="3">warnings</td>
<td rowspan="3">text</td>
<td>"UNSPECIFIED"</td>
<td>Information not available</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>No defects</td>
</tr>
			<tr>
<td>"FAILURE"</td>
<td>Default</td>
</tr>
			<tr>
<td rowspan="2">light alerts</td>
<td rowspan="2">al_light</td>
				<td rowspan="2"></td>
<td rowspan="2">binary</td>
				<td>0</td>
<td>No faulty light bulbs</td>
</tr>
			<tr>
				<td>1</td>
<td>Default (see light commands for more details)</td>
</tr>

			<!-- ------ -->
<!-- PLUGIN -->
			<!-- ------ -->
			<tr>
<td class="subtitle" colspan="6">PLUGIN</td>
</tr>
			<tr>
<td>messages for Wigget</td>
<td>msg2wigget</td>
				<td></td>
<td>text</td>
<td>json</td>
<td>Messages regarding the operation of the panel widget</td>
</tr>
</tbody>
</table>

# The Volvocars API endpoints
{: .num}

This plugin uses three volvocars APIs. Each of these APIs provides access to endpoints, each of which provides a
set of information. The action and information tables above indicate which endpoint is provided
the information associated with each of the plugin's "info" or "action" commands.

Volvo limits the number of daily API calls to 10,000 per VCC-API key. To comply with this limit while
To ensure up-to-date information with minimal delay, the plugin does not access all endpoints at the same frequency.
The vehicle's location, for example, is updated every minute to allow for a certain level of responsiveness when
The vehicle arrives at home, whereas the brake fluid level is checked only once every 60 minutes.

## Endpoints
{: .num}

<table class="endpoint">
	<thead>
		<tr>
<th rowspan=2>API</th>
<th rowspan=2>endpoint</th>
<th rowspan=2>frequency</th>
<th colspan=3 style="text-align:center">Number of daily calls</th>
</tr>
<th>any vehicle</th>
<th>internal combustion engine</th>
<th>electric motor</th>
		<tr>
</tr>
</thead>
	<tbody>
		<tr>
<td rowspan=15>Connected vehicle</td>
<td>brakes</td>
<td>60 min.</td>
			<td>24</td>
</tr>
		<tr>
<td>command accessibility</td>
<td>5 min.</td>
			<td>288</td>
</tr>
		<tr>
			<td>commands<sup>1</sup></td>
			<td>0</td>
</tr>
		<tr>
			<td>details<sup>1</sup></td>
			<td>0</td>
</tr>
		<tr>
<td>diagnostics</td>
<td>10 min.</td>
			<td>144</td>
</tr>
		<tr>
<td>doors</td>
<td>2 min.</td>
			<td>720</td>
</tr>
		<tr>
<td>engine</td>
<td>15 min.</td>
			<td></td>
			<td>96</td>
</tr>
		<tr>
<td>engine-status</td>
<td>5 min.</td>
			<td></td>
			<td>288</td>
</tr>
		<tr>
<td>heating oil</td>
<td>30 min.</td>
			<td></td>
			<td>48</td>
</tr>
		<tr>
<td>odometer</td>
<td>15 min.</td>
			<td>96</td>
</tr>
		<tr>
<td>statistics</td>
<td>10 min.</td>
			<td>144</td>
</tr>
		<tr>
<td>tires</td>
<td>30 min.</td>
			<td>48</td>
</tr>
		<tr>
			<td>vehicles<sup>1</sup></td>
			<td>0</td>
</tr>
		<tr>
<td>warnings</td>
<td>30 min.</td>
			<td>48</td>
</tr>
		<tr>
<td>Windows</td>
<td>2 min.</td>
			<td>720</td>
</tr>
		<tr>
<td>Rental</td>
<td>rental</td>
<td>1 min.</td>
			<td>1'440</td>
</tr>
		<tr>
<td>Energy</td>
<td>charge status</td>
<td>5 min.</td>
			<td></td>
			<td></td>
			<td>288</td>
</tr>
		<tr>
<th>Total</th>
			<th></th>
			<th></th>
			<th>3672</th>
			<th>432</th>
			<th>288</th>
</tr>
</tbody>
</table>
<sup>1</sup> Endpoint called when synchronizing an account.

So there are:
+ 4,104 calls per day for a gas-powered vehicle.
+ 3,960 calls per day for an electric vehicle.
+ 4,392 calls per day for a hybrid vehicle.

In addition, there are calls made when sending a command, performing a refresh, or synchronizing the vehicles associated with an account.

