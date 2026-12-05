---
layout : default
pluginId : volvocars
plugin : Volvo
lang: de_DE

creatorInfos: "Informationen zum Urheber"
cv_scopes: "Connected-Vehicle-API"
e_scopes: "Energie-API"
ed_scopes: "Energy Device API"
l_scopes: "API-Bereitstellung"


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
# „volvocars“-Plugin für Jeedom

Das Plugin **volvocars** ermöglicht es Jeedom, mit Ihrem Volvo-Fahrzeug zu interagieren, indem es
Die Volvocars-APIs.

Vielen Dank an @Xav-74. Ich habe mich bei der Entwicklung des Widgets und des Panels stark von seinem Plugin **My BMW** inspirieren lassen.

# Voraussetzungen
{: .num}
Seit der Version vom Dezember 2026 nutzt das Plugin das sichere OAuth-Protokoll zur Authentifizierung
bei den Servern von Volvo Cars. Damit die Verknüpfung Ihres Kontos erfolgreich abgeschlossen werden kann und
Damit Volvo die Authentifizierungsbestätigung validieren kann, **muss Ihr Jeedom-Server unbedingt
von außen über HTTPS** erreichbar (über die Jeedom-DNS oder einen benutzerdefinierten Domainnamen mit
(gültiges SSL-Zertifikat).

  > :warning: Bei rein lokalem Zugriff kann die Authentifizierung nicht abgeschlossen werden.

## Festlegen der Umleitungs-URI
{: .num}

Wie Sie weiter unten sehen werden, müssen Sie bei der Vorbereitung von
die Authentifizierung auf der Website von volvocars. Während des Authentifizierungsprozesses muss das Plugin
Geben Sie eine Weiterleitungs-URI an, die genau mit der übereinstimmen muss, die unter
Volvocars.

Diese URI muss im Format \ vorliegen
`https://<externer.DNS-Name.jedoom>/plugins/volvocars/core/php/oauth.php`

Um sicherzustellen, dass die bei der Erstellung auf volvocars angegebene URI mit der URI übereinstimmt, die
die vom Plugin gesendet wird, besteht darin, zunächst das Plugin aus dem Jeedom-Market zu installieren, um
Es aktivieren und anschließend die Konfigurationsseite öffnen.

{% include image.html img=page.img19 %}

Sie können auf das Symbol ![magic](https://api.iconify.design/fa-solid/magic.svg) klicken, um
Geben Sie im Feld „Redirect URI“ den Wert ein, der vom Plugin gesendet wird.

Speichern Sie die Datei und klicken Sie dann auf das Symbol ![copy](https://api.iconify.design/fa-solid/copy.svg), um
Kopieren Sie die URI in die Zwischenablage. Anschließend können Sie diese URI in die Adressleiste des
Öffnen Sie den Browser und überprüfen Sie, ob Sie tatsächlich auf eine leere Seite mit dem Text **TEST OK** gelangen.

Falls dies nicht der Fall ist, korrigieren Sie die URL auf der Konfigurationsseite des Plugins und starten Sie den Vorgang erneut.
Test.

>:bulb: Es macht keinen Sinn, weiterzumachen, solange die Umleitungs-URI nicht funktioniert!


# Registrierung Ihrer Instanz im Volvo Cars Developer-Portal
{: .num}
Ihre Plugin-Instanz muss auf der Website developer.volvocars.com registriert sein, damit sie
damit ihm der Zugriff auf die Daten Ihres Fahrzeugs gewährt werden kann.

  > :bulb: Wenn Sie von einer Version vor Dezember 2026 migrieren und eine
  > Unveröffentlichte Anwendung: Sie können direkt zu [Veröffentlichung von] springen.
  > die App](#publicationapplication).<br>
  > Anschließend können Sie Ihre bestehenden Konten bearbeiten.

## Erstellung eines *Developer*-Kontos
{: .num}

1. Rufen Sie die Seite [https://developer.volvocars.com/](https://developer.volvocars.com/){:target="_blank"} auf
1. Klicken Sie auf **„Sign up“**

{% include image.html img=page.img01 %}
1. Wählen Sie das Konto aus, mit dem Sie sich bei developper.volvocars anmelden möchten:

{% include image.html img=page.img02 %}
1. Geben Sie Ihren Benutzernamen und Ihr Passwort für die im vorherigen Schritt ausgewählte Website ein

{% include image.html img=page.img03 %}

## Erstellung einer API-Anwendung
{: .num}

1. Klicken Sie auf Ihren Benutzernamen und anschließend auf **Ihre API-Anwendungen**

{% include image.html img=page.img04 %}
1. Geben Sie einen Namen für die Anwendung ein, die Sie erstellen möchten, und klicken Sie dann auf **Create**. Wenn Sie
Bei mehreren Jeedom-Instanzen empfiehlt es sich, für jede Instanz eine eigene App in
Auf welchem System soll das Plugin installiert werden:

{% include image.html img=page.img05 %}
1. Ihre neue App wird mit zwei VCC-API-Schlüsseln erstellt. Sie können zurückkehren zu
Besuchen Sie diese Seite später, um Ihren Schlüssel abzurufen.

{% include image.html img=page.img06 %}

## Veröffentlichung der App
{: .num}

1. Klicken Sie auf **Veröffentlichen**

{% include image.html img=page.img07 %}

1. Geben Sie Ihre persönlichen Daten in die Felder von **{{page.creatorInfos}}** ein

   > :bulb: Geben Sie für *URL der Allgemeinen Geschäftsbedingungen* Folgendes ein:\
https://\<Ihr Jeedom\>/plugins/volvocars/core/php/conditions.php

{% include image.html img=page.img08 %}

1. Wählen Sie alle Bereiche von
   + {{page.cv_scopes}}
   + {{page.e_scopes}}
   + {{page.l_scopes}}

{% include image.html img=page.img09 %}

1. Geben Sie die Weiterleitungs-URL ein

   > :bulb: Muss lauten: `https://<Ihr Jeedom>/plugins/volvocars/core/php/oauth.php`\
\<Ihr Jeedom\>: Externer DNS-Name Ihres Jeedom.

{% include image.html img=page.img10 %}
  
1. Geben Sie die Informationen für die Öffentlichkeit ein (wahrscheinlich sind Sie die einzige Zielgruppe)
   
   > :bulb: Geben Sie für *URL der Allgemeinen Geschäftsbedingungen* Folgendes ein:\
`https://<Ihr Jeedom>/plugins/volvocars/core/php/conditions.php`

{% include image.html img=page.img11 %}

1. Klicken Sie auf *Zusammenfassung anzeigen*

{% include image.html img=page.img12 %}

1. Klicken Sie auf *Absenden*

{% include image.html img=page.img13 %}

1. Kopieren Sie die **Client-ID** und den **Client-Secret**. Sie benötigen diese Angaben, um
Das Konto im Plugin einrichten.

   > :warning: Sie haben keinen Zugriff mehr auf diese Informationen. Wenn Sie sie verlieren, müssen Sie eine neue
neue App.

{% include image.html img=page.img14 %}

1. Klicken Sie auf *Schließen*

# Installation des Plugins
{: .num}

Das Plugin lässt sich standardmäßig über den Jeedom-Market installieren. Nach der Installation müssen Sie
Aktivieren und Konfigurieren des Zugriffs auf die Volvocars-APIs.

## Einrichtung des Plugins
{: .num}

{% include image.html img=page.img15 %}

**API**
: Einstellungen für den Zugriff des Plugins auf die APIs
   + ***VCC-API-Schlüssel***
: Einer der beiden **VCC-API-Schlüssel** – egal welcher – der oben erstellten API-Anwendung.

   + ***Kunden-ID***
: Die **Client-ID**, die bei der Veröffentlichung der API-Anwendung erhalten wurde.

   + ***Geheimer Client***
: Der **geheime Client**, der bei der Veröffentlichung der API-Anwendung generiert wurde.

**Dashboard**
: \
   + ***Das Widget des Plugins verwenden***
: Das Widget für das Dashboard

**Steuerung**
: \
   + ***Die Flügel***
: Standardmäßig wird für jeden Flügel (Tür, Fenster usw.) ein Befehl angelegt. Die Werte dieser
Befehle sind Zeichenfolgen ('OPEN, CLOSED,...).
: Wenn die Option „offen“ oder „geschlossen“ ausgewählt ist, werden zusätzlich binäre Befehle erstellt.
>:bulb: Für bereits vorhandene Fahrzeuge werden keine Befehle erstellt. Nach der Aktivierung und
Nachdem Sie diese Optionen gespeichert haben, müssen Sie auf die Schaltfläche „Fehlende Befehle erstellen“ klicken
auf der Registerkarte „Steuerung“ jedes Fahrzeugs.

# Die Konten
{: .num}

Zur Seite des Plugins wechseln.

{% include image.html img=page.img16 %}

Klicken Sie auf *Hinzufügen*, geben Sie dann den Namen des Kontos ein und speichern Sie die Eingabe.

{% include image.html img=page.img17 %}

Sie können Ihr Konto nun direkt über das Plugin verknüpfen, indem Sie die folgenden Schritte befolgen:

1. Klicken Sie auf die Schaltfläche „Konto mit Ihrer Volvo ID verknüpfen“.
1. In Ihrem Browser öffnet sich automatisch ein neues Tab mit der Anmeldeseite von Volvo
ID.
1. Geben Sie Ihre Anmeldedaten (E-Mail-Adresse und Passwort) ein, um sich anzumelden. (Dieser Schritt kann
wird automatisch ignoriert, wenn Sie bereits eine aktive Sitzung auf www.volvocars.com haben).
>:bulb: Vergessen Sie nicht, auf „Angemeldet bleiben“ zu klicken. Andernfalls geht die Verknüpfung des Kontos mit
>in etwa 30 Minuten.
1. Bestätigen Sie anschließend die Berechtigungen (Scopes), die es dem Plugin ermöglichen, auf die erforderlichen Daten zuzugreifen.
1. Sobald der Vorgang abgeschlossen ist, wird die Browser-Registerkarte automatisch geschlossen und Ihr Konto
wird verknüpft (Sie können auf „Aktualisieren“ klicken, um dies zu bestätigen).

{% include image.html img=page.img18 %}

# Fahrzeuge
{: .num}

Die Jeedom-Geräte für die mit einem Konto verknüpften Fahrzeuge werden automatisch erstellt (oder
(aktuell) bei der Synchronisierung des Kontos

## Synchronisierung eines Kontos (Anlegen von Fahrzeugen)
{: .num}

+ Klicken Sie auf die Schaltfläche **Synchronisierung**
+ Wählen Sie das zu synchronisierende Konto aus
+ Das neue Fahrzeug wird zur Fahrzeugliste hinzugefügt

  > :bulb: In manchen Fällen kann die Website des Bildanbieters den Zugriff durch ein Skript blockieren.
In diesem Fall wird anstelle des Fahrzeugbildes das Volvo-Logo angezeigt. Das Fahrzeugbild muss
muss manuell über die Konfigurationsseite des Fahrzeugs geladen werden.

{% include image.html img="with_car.png" %}

## Fahrzeugkonfiguration
{: .num}

{% include image.html img="configuration_vehicle.png" %}

+ **Allgemeine Einstellungen**

Diese Einstellungen sind die Standardeinstellungen für Jeedom-Geräte. Sie werden hier nicht näher erläutert.

+ **Fahrzeugeinstellungen**

Diese Einstellungen werden bei der Synchronisierung des Kontos automatisch ausgefüllt. Die Bearbeitung dieser Einstellungen ist standardmäßig deaktiviert, da sie vom Benutzer nicht geändert werden sollten.

Bei Bedarf können Sie die Bearbeitung dieser Einstellungen freischalten, indem Sie auf die Schaltfläche „Bearbeiten“ klicken.

+ **Alarmeinstellungen**

   + *Elektrische Autonomie*\
Der Wert des Befehls `al_electricAutonomy` wechselt auf **1**, wenn die elektrische Reichweite geringer ist
an dieser Grenze.

   + *Wärmeautarkie*\
Der Wert des Befehls `al_fuelAutonomy` wechselt zu **1**, wenn die Reichweite des Verbrennungsmotors geringer ist
an dieser Grenze.

+ **Standort-Einstellungen**

Die GPS-Koordinaten von zwei Standorten können konfiguriert werden. Für jeden dieser Standorte werden zwei Befehle erstellt:
  + `distanceSite#`: Entfernung zwischen Standort und Fahrzeug
  + `presenceSite#`: Binärwert, der angibt, ob sich das Gerät am Standort befindet

Die Einstellungen:
  + *Name*\
Wenn eine Website umbenannt wird, werden auch die beiden zugehörigen Befehle umbenannt, sofern ihre Namen den alten Namen enthalten.
Name der Website
  + *GPS-Koordinaten*\
Die GPS-Koordinaten des Standorts
  + *Max. Entfernung (in m)*\
Maximale Entfernung (in Metern) zwischen dem Fahrzeug und dem Standort, damit das Fahrzeug als am Standort anwesend angezeigt wird.
  + *GPS-Koordinaten abrufen*\
Zwei Schaltflächen, mit denen die GPS-Koordinaten des Standorts automatisch eingegeben werden können:
       + `Jeedom`: Ruft die GPS-Koordinaten von Jeedom ab, die in der Jeedom-Konfiguration eingegeben wurden.
       + `Fahrzeug`: Ruft die aktuelle Position des Fahrzeugs ab

+ **Beschreibung**

Freie Informationen

+ **Bild**

Bild des Fahrzeugs, das im Panel verwendet wird. Wenn das Bild des Fahrzeugs nicht abgerufen werden konnte, während
Nach der Synchronisierung des Kontos wird es durch ein Volvo-Logo und eine Schaltfläche „Bild abrufen“ ersetzt.
des Fahrzeugs` (siehe weiter unten für die Vorgehensweise zum manuellen Abrufen des Bildes).

+ **Rohdaten**

Diese Schaltfläche öffnet ein Popup-Fenster mit den Daten, wie sie von den APIs bereitgestellt werden. Diese Informationen können
können bei der Analyse im Falle eines Problems hilfreich sein.

# Manuelles Abrufen des Bildes
{: .num}

+ Wenn das Fahrzeugbild nicht geladen werden konnte, werden das Volvo-Logo und die Schaltfläche „Fahrzeugbild abrufen“ angezeigt:

{% include image.html img="no_image.png" %}

+ Klicken Sie auf die Schaltfläche „Fahrzeugbild abrufen“\
   + Das Logo wird durch ein Bild des Fahrzeugs ersetzt
   + Die Schaltfläche „Fahrzeugbild abrufen“ wird nicht mehr angezeigt:\
   + Ein Bereich ist markiert, in den das Bild des Fahrzeugs kopiert werden soll

{% include image.html img="image_ready.png" %}

+ Verwenden Sie das Kontextmenü (KEINE TASTATURKURZBEFEHLE!), um das Bild zu kopieren.

{% include image.html img="copy_image.png" %}

+ Verwenden Sie das Kontextmenü (KEINE TASTATURKURZBEFEHLE!), um das Bild einzufügen in
das dafür vorgesehene Feld.

{% include image.html img="paste_image.png" %}

+ Das Bild wird an das Plugin gesendet
+ Der Bereich, in dem eine Kopie des Bildes angezeigt werden sollte, wird nicht mehr angezeigt.

{% include image.html img="image_uploaded.png" %}

# Die Befehle
{: .num}

## Die Maßnahmen
{: .num}

Das Plugin kann folgende Befehle an das Fahrzeug senden

+ **Entsperren**\
Entriegelung des Fahrzeugs
+ **Schloss**\
Fahrzeugverriegelung
+ **lockReduced**\
Sperren im reduzierten Alarmmodus
+ **climStart**\
Einschalten der Klimaanlage
+ **climStop**\
Abschaltung der Klimaanlage
+ **Hup**\
Klaxonne
+ **flash**\
Die Blinker des Fahrzeugs blinken.
+ **honk_flash**\
Gleichzeitige Ausführung der Befehle *honk* und *flash*

Welche Befehle im Plugin für ein Fahrzeug tatsächlich aktiviert sind, hängt ab von
Fahrzeugfunktionen, die über die APIs (Endpunkte *Befehle*) übermittelt werden.

## Aktuelles
{: .num}

  > :bulb: Befehle vom Typ *info* werden beim Anlegen des Fahrzeugs nicht erstellt. Sie werden erst
dynamisch nach dem Starten des Fahrzeugs auf der Grundlage der von den APIs empfangenen Daten.

<table class="commandes">
	<thead>
		<tr>
<th style='min-width:150px'>Name</th>
<th>LogicalId</th>
<th>API-Endpunkt</th>
<th>Untertyp</th>
<th>Werte/Einheit</th>
<th>Beschreibung</th>
</tr>
</thead>
	<tbody>

		<!-- -------- -->
<!-- GLOBALES -->
		<!-- -------- -->
		<tr>
<td class="subtitle" colspan="6">ALLGEMEINES</td>
</tr>
		<tr>
<td rowspan="4">Verfügbarkeit</td>
<td rowspan="4">Verfügbarkeit</td>
<td rowspan="4">Barrierefreiheit</td>
<td rowspan="4">Text</td>
<td>„VERFÜGBAR“</td>
<td>Das Fahrzeug ist vernetzt</td>
</tr>
		<tr>
<td>„NICHT VERFÜGBAR“</td>
<td>Das Fahrzeug ist nicht verbunden</td>
</tr>
		<tr>
<td>„UNSPECIFIED“</td>
<td>Keine Informationen verfügbar</td>
</tr>
		<tr>
<td>„QUOTA_OUT“</td>
<td>Das API-Aufruf-Kontingent wurde erreicht</td>
</tr>
		<tr>
<td rowspan="5">Grund für die Nichtverfügbarkeit</td>
<td rowspan="5">Grund für die Nichtverfügbarkeit</td>
<td rowspan="5">Barrierefreiheit</td>
<td rowspan="5">Text</td>
<td>„NO_INTERNET“</td>
<td>Kein Internet</td>
</tr>
		<tr>
<td>„POWER_SAVING_MODE“</td>
<td>Fahrzeug im Standby-Modus</td>
</tr>
		<tr>
<td>„CAR_IN_USE“</td>
<td>Anleitung zur Nutzung des Fahrzeugs</td>
</tr>
		<tr>
<td>„UNSPECIFIED“</td>
<td>Keine Informationen verfügbar</td>
</tr>
		<tr>
			<td>""</td>
<td>Das Fahrzeug ist verfügbar</td>
</tr>
		<tr>
<td>Kilometerzähler</td>
<td>Kilometerzähler</td>
<td>Kilometerzähler</td>
<td>digital</td>
<td>km</td>
<td>Kilometerstand des Fahrzeugs</td>
</tr>
		<tr>
<td rowspan="12">Dienstleistung</td>
<td rowspan="12">Dienstleistung</td>
<td rowspan="12">Diagnose</td>
<td rowspan="12">Text</td>
<td>"NO_WARNING"</td>
<td>Keine Wartungsarbeiten erforderlich</td>
</tr>
		<tr>
<td>„REGULAR_MAINTENANCE_ALMOST_TIME_FOR_SERVICE“</td>
<td>Frist für eine Dienstleistung läuft bald ab</td>
</tr>
		<tr>
<td>"ENGINE_HOURS_ALMOST_TIME_FOR_SERVICE"</td>
<td>Die Betriebszeit des Motors vor Inbetriebnahme ist bald abgelaufen</td>
</tr>
		<tr>
<td>"DISTANCE_DRIVEN_ALMOST_TIME_FOR_SERVICE"</td>
<td>Kilometerstand für eine bald fällige Wartung</td>
</tr>
		<tr>
<td>„REGULAR_MAINTENANCE_TIME_FOR_SERVICE“</td>
<td>Frist für eine Dienstleistung erreicht</td>
</tr>
		<tr>
<td>"ENGINE_HOURS_TIME_FOR_SERVICE"</td>
<td>Laufzeit des Motors vor Inbetriebnahme abgelaufen</td>
</tr>
		<tr>
<td>"DISTANCE_DRIVEN_TIME_FOR_SERVICE"</td>
<td>Kilometerstand bei Erreichen einer Wartung</td>
</tr>
		<tr>
<td>„REGULAR_MAINTENANCE_OVERDUE_FOR_SERVICE“</td>
<td>Frist für eine Dienstleistung überschritten</td>
</tr>
		<tr>
<td>"ENGINE_HOURS_OVERDUE_FOR_SERVICE"</td>
<td>Die Betriebszeit des Motors vor der Inbetriebnahme wurde überschritten</td>
</tr>
		<tr>
<td>„DISTANCE_DRIVEN_OVERDUE_FOR_SERVICE.“</td>
<td>Kilometerstand bei Überschreitung der Wartungsfrist</td>
</tr>
		<tr>
<td>„UNKNOWN_WARNING“</td>
<td>Unbekannter Alarm</td>
</tr>
		<tr>
<td>„UNSPECIFIED“</td>
<td>unbestimmt</td>
</tr>
		<tr>
<td rowspan="5">Grund für den Service</td>
<td rowspan="5">serviceTrigger</td>
<td rowspan="5">Diagnose</td>
<td rowspan="5">Text</td>
<td>CALENDAR_TIME</td>
<td>Zeit seit der letzten Wartung</td>
</tr>
		<tr>
<td>„DISTANCE“</td>
<td>Zurückgelegte Strecke seit dem letzten Service</td>
</tr>
		<tr>
<td>„ENGIME_HOURS“</td>
<td>Laufzeit des Motors</td>
</tr>
		<tr>
<td>„UNSPECIFIED“</td>
<td>Nicht angegeben</td>
</tr>
		<tr>
<td>„UNKNOWN“</td>
<td>Unbekannt</td>
</tr>
		<tr>
<td>Betriebsstunden des Motors vor Inbetriebnahme</td>
<td>engineHoursToService</td>
<td>Diagnose</td>
<td>digital</td>
<td>Öffnungszeiten</td>
<td>Betriebszeit des Motors bis zur nächsten Wartung</td>
</tr>
		<tr>
<td>Entfernung vor Inbetriebnahme</td>
<td>Entfernung zum Dienst</td>
<td>Diagnose</td>
<td>digital</td>
<td>Kilometer</td>
<td>Entfernung bis zur nächsten Tankstelle</td>
</tr>
<td>Tage bis zur Inbetriebnahme</td>
<td>timeToService</td>
<td>Diagnose</td>
<td>digital</td>
<td>Tage</td>
<td>Anzahl der Tage, an denen der Dienst genutzt wurde.<br>Die volvocars-API gibt entweder eine Anzahl von Tagen oder eine Anzahl von Monaten zurück.
Das Plugin rechnet die Anzahl der Monate in die Anzahl der Tage um. Daher kann es zu einer Abweichung von 30 Tagen kommen.</td>
		<tr>
</tr>
	
		<!-- ------------ -->
<!-- LOKALISIERUNG -->
		<!-- ------------ -->
		<tr>
<td class="subtitle" colspan="6">STANDORT</td>
</tr>
		<tr>
<td>Position</td>
<td>Position</td>
<td>Vermietung</td>
<td>GPS-Koordinaten</td>
<td>&lt;Breitengrad&gt;,&lt;Längengrad&gt;</td>
<td>Fahrzeugposition</td>
</tr>
		<tr>
<td>Entfernung &lt;Name_der_Website_1&gt;</td>
<td>distanceSite1</td>
			<td></td>
<td>digital</td>
<td>Meter</td>
<td>Entfernung zwischen dem Fahrzeug und Standort 1</td>
</tr>
		<tr>
<td rowspan="2">Webseite &lt;Name_der_Website_1&gt;</td>
<td rowspan="2">presenceSite1</td>
			<td rowspan="2"></td>
<td rowspan="2">binär</td>
			<td>0</td>
<td>Das Fahrzeug befindet sich nicht an Standort 1</td>
</tr>
		<tr>
			<td>1</td>
<td>Das Fahrzeug befindet sich auf Standort 1</td>
</tr>
		<tr>
<td>Entfernung &lt;Name_Standort_2&gt;</td>
<td>distanceSite2</td>
			<td></td>
<td>digital</td>
<td>Meter</td>
<td>Entfernung zwischen dem Fahrzeug und Standort 1</td>
</tr>
		<tr>
<td rowspan="2">Präsenz &lt;name_der_Website_2&gt;</td>
<td rowspan="2">presenceSite2</td>
			<td rowspan="2"></td>
<td rowspan="2">binär</td>
			<td>0</td>
<td>Das Fahrzeug befindet sich nicht auf Standort 2</td>
</tr>
		<tr>
			<td>1</td>
<td>Das Fahrzeug befindet sich auf Standort 2</td>
</tr>
	
		<!-- -------- -->
<!-- FENSTER UND TÜREN -->
		<!-- -------- -->
		<tr>
<td class="subtitle" colspan="6">ÖFFNUNGEN</td>
</tr>
		<tr>
<td rowspan="3">Gesperrt</td>
<td rowspan="3">gesperrt</td>
<td rowspan="3">Türen</td>
<td rowspan="3">Text</td>
<td>GESPERRT</td>
<td>Fahrzeug verriegeln</td>
</tr>
		<tr>
<td>ENTSPERRT</td>
<td>Fahrzeug entriegeln</td>
</tr>
		<tr>
<td>UNSPECIFIED</td>
<td>Keine Informationen verfügbar</td>
</tr>
		<tr>
			<td rowspan="8">
Zustand der linken Vordertür<br>
Zustand der rechten Vordertür<br>
Zustand der hinteren linken Tür<br>
Zustand der rechten hinteren Tür<br>
Zustand der Motorhaube<br>
Status Heckklappe<br>
Status der Klappe<br>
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
Türen
</td>
			<td rowspan="12">
Text
</td>
<td rowspan="3">GESCHLOSSEN</td>
<td rowspan="3">geschlossen</td>
</tr>
		<tr>
</tr>
		<tr>
</tr>
		<tr>
<td rowspan="3">AJAR</td>
<td rowspan="3">angelehnt</td>
</tr>
		<tr>
</tr>
		<tr>
</tr>
		<tr>
<td rowspan="3">OPEN</td>
<td rowspan="3">offen</td>
</tr>
		<tr>
</tr>
		<tr>
			<td rowspan="4">
Zustand der linken Frontscheibe<br>
Zustand der rechten Frontscheibe<br>
Zustand der linken Heckscheibe<br>
Zustand der rechten Heckscheibe<br>
Zustand des Daches<br>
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
<td rowspan="3">Keine Informationen verfügbar</td>
</tr>
		<tr>
</tr>
		<tr>
</tr>
		<tr>
			<td rowspan="2">
Vordere linke Tür offen<br>
Rechte Vordertür offen<br>
linke Hintertür offen<br>
Rechte Hintertür offen<br>
Linkes vorderes Fenster offen<br>
Rechte Frontscheibe offen<br>
linkes Heckfenster offen<br>
Rechtes hinteres Fenster offen<br>
Motorhaube geöffnet<br>
offenes Dach<br>
Heckklappe offen<br>
Klappe offen<br>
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
<td rowspan="2">binär</td>
			<td>0</td>
<td>nicht geöffnet</td>
</tr>
		<tr>
			<td>1</td>
<td>offen</td>
</tr>
		<tr>
			<td rowspan="2">
Vordertür links geschlossen<br>
Rechte Vordertür geschlossen<br>
linke Hintertür geschlossen<br>
Rechte Hintertür geschlossen<br>
Vordere linke Scheibe geschlossen<br>
Rechte Frontscheibe geschlossen<br>
linkes Heckfenster geschlossen<br>
Rechte Heckscheibe geschlossen<br>
geschlossene Haube<br>
geschlossenes Dach<br>
Heckklappe geschlossen<br>
Klappe geschlossen<br>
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
<td rowspan="2">binär</td>
			<td>0</td>
<td>nicht geschlossen</td>
</tr>
		<tr>
			<td>1</td>
<td>offen</td>
</tr>
		<tr>
<td rowspan="2">Geschlossene Türen</td>
<td rowspan="2">allDoorsClosed</td>§
			<td rowspan="2"></td>
<td rowspan="2">binär</td>
			<td>0</td>
<td>Eine Tür, die Motorhaube oder der Kofferraum ist nicht geschlossen</td>
</tr>
		<tr>
			<td>1</td>
<td>Alle Türen sowie die Motorhaube und der Kofferraum sind geschlossen</td>
</tr>
		<tr>
<td rowspan="2">Geschlossene Fenster</td>
<td rowspan="2">allWinsClosed</td>§
			<td rowspan="2"></td>
<td rowspan="2">binär</td>
			<td>0</td>
<td>Ein Fenster oder das Dach ist nicht geschlossen</td>
</tr>
		<tr>
			<td>1</td>
<td>Alle Fenster sowie das Dach sind geschlossen</td>
</tr>
	
		<!-- ---------------- -->
<!-- Verbrennungsmotor -->
		<!-- ---------------- -->
		<tr>
<td class="subtitle" colspan="6">VERBRENNUNGSMOTOR</td>
</tr>
	
		<tr>
<td rowspan="2">Motor in Betrieb</td>
<td rowspan="2">engineON</td>
<td rowspan="2">Engine-Status</td>
<td rowspan="2">binär</td>
			<td>0</td>
<td>Motor im Stillstand</td>
</tr>
		<tr>
			<td>1</td>
<td>Motor läuft</td>
</tr>
		<tr>
<td>Kraftstoffverbrauch</td>
<td>consoFuel</td>
<td>Statistiken</td>
<td>digital</td>
<td>l/100 km</td>
<td>vom Fahrzeug berechneter Durchschnittsverbrauch</td>
</tr>
		<tr>
<td>Kraftstoffverbrauch (Fahrt)</td>
<td>consoFuelTrip</td>
<td>Statistiken</td>
<td>digital</td>
<td>l/100 km</td>
<td>Durchschnittsverbrauch seit Beginn der automatischen Fahrt</td>
</tr>
		<tr>
<td>Kraftstoff</td>
<td>Heizölmenge</td>
<td>Heizöl</td>
<td>digital</td>
<td>l</td>
<td>Verbleibende Kraftstoffmenge</td>
</tr>
		<tr>
<td>thermische Autonomie</td>
<td>fuelAutonomy</td>
<td>Statistiken</td>
<td>digital</td>
<td>km</td>
<td>Reichweite mit der verbleibenden Kraftstoffmenge</td>
</tr>
		<tr>
<td rowspan="2">Geringe Reichweite</td>
<td rowspan="2">al_fuelAutonomy</td>
			<td rowspan="2"/>
<td rowspan="2">binär</td>
			<td>0</td>
<td>Ausreichende Kraftstoffreichweite</td>
</tr>
		<tr>
			<td>1</td>
<td>Geringe Reichweite</td>
</tr>
	
<!-- ÖL -->
		<tr>
<td rowspan="5">Ölstand</td>
<td rowspan="5">Ölstand</td>
<td rowspan="5">Engine-Diagnose</td>
<td rowspan="5">Text</td>
<td>„UNSPECIFIED“</td>
<td>Keine Informationen verfügbar</td>
</tr>
		<tr>
<td>"NO_WARNING"</td>
<td>Normaler Pegel</td>
</tr>
		<tr>
<td>"SERVICE_REQUIRED"</td>
<td>Erfordert einen Dienst</td>
</tr>
		<tr>
<td>„TOO_LOW“</td>
<td>Niedriger Füllstand</td>
</tr>
		<tr>
<td>„TOO_HIGH“</td>
<td>Obere Ebene</td>
</tr>
		<tr>
<td rowspan='2'>Ölwarnung</td>
<td rowspan='2'>al_oil</td>
			<td rowspan='2'></td>
<td rowspan='2'>binär</td>
			<td>0</td>
<td>Der Ölstand ist normal</td>
</tr>
		<tr>
			<td>1</td>
			<td>Alerte (voir la commande <i>oil_level</i> pour plus de détails)</td>
</tr>
	
<!-- KÜHLMITTEL -->
		<tr>
<td rowspan="3">Kühlmittelstand</td>
<td rowspan="3">Kühlmittelstand</td>
<td rowspan="3">Engine-Diagnose</td>
<td rowspan="3">Text</td>
<td>„UNSPECIFIED“</td>
<td>Keine Informationen verfügbar</td>
</tr>
		<tr>
<td>"NO_WARNING"</td>
<td>Normaler Pegel</td>
</tr>
		<tr>
<td>„TOO_LOW“</td>
<td>Niedriger Füllstand</td>
</tr>
		<tr>
<td rowspan='2'>Kühlmittelwarnung</td>
<td rowspan='2'>Kühlmittel</td>
			<td rowspan='2'></td>
<td rowspan='2'>binär</td>
			<td>0</td>
<td>Der Füllstand ist normal</td>
</tr>
		<tr>
			<td>1</td>
			<td>Alerte (voir la commande <i>coolant_level</i> pour plus de détails)</td>
</tr>
	
		<!-- ----------------- -->
<!-- Elektromotor -->
		<!-- ----------------- -->
		<tr>
<td class="subtitle" colspan="6">ELEKTROMOTOR</td>
</tr>
		<tr>
<td>Stromverbrauch</td>
<td>consoElectric</td>
<td>Statistiken</td>
<td>digital</td>
<td>kW/100 km</td>
<td>Vom Fahrzeug berechneter Durchschnittsverbrauch</td>
</tr>
		<tr>
<td>Stromautarkie</td>
<td>electricAutonomy</td>
<td>Statistiken</td>
<td>digital</td>
<td>km</td>
<td>Reichweite bei verbleibender Ladung</td>
</tr>
		<tr>
<td rowspan="2">Geringe elektrische Reichweite</td>
<td rowspan="2">al_electricAutonomy</td>
			<td rowspan="2"/>
<td rowspan="2">binär</td>
			<td>0</td>
<td>Ausreichende elektrische Autonomie</td>
</tr>
		<tr>
			<td>1</td>
<td>Geringe elektrische Reichweite</td>
</tr>
		<tr>
<td>Batterie-Ladezustand</td>
<td>Batteriestand</td>
<td>Ladezustand</td>
<td>digital</td>
			<td>%</td>
<td>Prozentuale Ladung der Batterie</td>
</tr>
		<tr>
<td rowspan="6">Ladezustand</td>
<td rowspan="6">Ladezustand</td>
<td rowspan="6">Ladezustand</td>
<td rowspan="6">Text</td>
<td>"CHARGING_SYSTEM_CHARGING"</td>
<td>Wird gerade geladen</td>
			<td></td>
</tr>
		<tr>
<td>„CHARGING_SYSTEM_IDLE“</td>
<td>Standby-Ladesystem</td>
</tr>
		<tr>
<td>„CHARGING_SYSTEM_DONE“</td>
<td>Aufladen abgeschlossen</td>
</tr>
		<tr>
<td>„CHARGING_SYSTEM_FAULT“</td>
<td>Fehler beim Ladesystem</td>
</tr>
		<tr>
<td>„CHARGING_SYSTEM_SCHEDULED“</td>
<td>Programmiertes Aufladen</td>
</tr>
		<tr>
<td>„CHARGING_SYSTEM_UNSPECIFIED“</td>
<td>Status unbestimmt</td>
</tr>
		<tr>
<td>Verbleibende Ladezeit</td>
<td>Ladezeit verbleibend</td>
<td>Ladezustand</td>
<td>digital</td>
<td>Minuten</td>
<td>Voraussichtliche Zeit bis zum Ende des Ladevorgangs</td>
</tr>
		<tr>
<td>Zeitpunkt des Ladeendes</td>
<td>Ladeendezeit</td>
			<td></td>
<td>Text</td>
<td>TT HH:MM</td>
<td>Voraussichtliche Ladeendezeit</td>
</tr>
		<tr>
<td rowspan="5">Steckdosenstatus</td>
<td rowspan="5">Anschlussstatus</td>
<td rowspan="5">Ladezustand</td>
<td rowspan="5">Text</td>
<td>"CONNECTION_STATUS_CONNECTED_AC"</td>
<td>An eine Wechselstromsteckdose angeschlossen</td>
</tr>
		<tr>
<td>„CONNECTION_STATUS_CONNECTED_DC“</td>
<td>An einen DC-Anschluss angeschlossen</td>
</tr>
		<tr>
<td>„CONNECTION_STATUS_DISCONNECTED“</td>
<td>Vom Stromnetz getrennt</td>
</tr>
		<tr>
<td>„CONNECTION_STATUS_FAULT“</td>
<td>Irreführung</td>
</tr>
		<tr>
<td>„CONNECTION_STATUS_UNSPECIFIED“</td>
<td>Status unbestimmt</td>
</tr>
	
		<!-- ------ -->
<!-- WASCHMASCHINE -->
		<!-- ------ -->
		<tr>
<td class="subtitle" colspan="6">FENSTERREINIGER</td>
</tr>
		<tbody>
			<tr>
<td rowspan="3">Fensterputz-Stufe</td>
<td rowspan="3">Waschflüssigkeitsstand</td>
<td rowspan="3">Diagnose</td>
<td rowspan="3">Text</td>
<td>„UNSPECIFIED“</td>
<td>Keine Informationen verfügbar</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Normaler Pegel</td>
</tr>
			<tr>
<td>„TOO_LOW“</td>
<td>Niedriger Füllstand</td>
</tr>
			<tr>
<td rowspan='2'>Fensterputz-Alarm</td>
<td rowspan='2'>al_washerFluid</td>
<td rowspan='2'>binär</td>
				<td>0</td>
<td>Der Füllstand ist normal</td>
</tr>
			<tr>
				<td>1</td>
				<td>Alerte (voir la commande <i>washer_fluid_level</i> pour plus de détails)</td>
</tr>
		
			<!-- ------ -->
<!-- BRAKE -->
			<!-- ------ -->
			<tr>
<td class="subtitle" colspan="6">BREMSFLÜSSIGKEIT</td>
</tr>
</tbody>
			<tr>
<td rowspan="3">Bremsflüssigkeitsstand</td>
<td rowspan="3">Bremsflüssigkeitsstand</td>
<td rowspan="3">Bremsen</td>
<td rowspan="3">Text</td>
<td>„UNSPECIFIED“</td>
<td>Keine Informationen verfügbar</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Normaler Pegel</td>
</tr>
			<tr>
<td>„TOO_LOW“</td>
<td>Niedriger Füllstand</td>
</tr>
			<tr>
<td rowspan='2'>Bremsflüssigkeitswarnung</td>
<td rowspan='2'>al_bremsflüssigkeit</td>
<td rowspan='2'>binär</td>
				<td>0</td>
<td>Der Füllstand ist normal</td>
</tr>
			<tr>
				<td>1</td>
				<td>Alerte (voir la commande <i>brake_fluid_fluid_level</i> pour plus de détails)</td>
</tr>
		
			<!-- ---- -->
<!-- TYRE -->
			<!-- ---- -->
			<tr>
<td class="subtitle" colspan="6">REIFENDRUCK</td>
</tr>
			<tr>
				<td rowspan="5">
Reifen vorne links<br>
Reifen vorne rechts<br>
linker Hinterreifen<br>
Reifen hinten rechts
</td>
				<td rowspan="5">
tyreFl<br>
tyreFr<br>
tyreRl<br>
tyreRr
</td>
<td rowspan="5">Reifen</td>
<td rowspan="5">Text</td>
<td>„UNSPECIFIED“</td>
<td>Keine Informationen verfügbar</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Normaler Druck</td>
</tr>
			<tr>
<td>„VERY_LOW_PRESSURE“</td>
<td>Sehr niedriger Druck</td>
</tr>
			<tr>
<td>„LOW_PRESSURE“</td>
<td>Niedriger Druck</td>
</tr>
			<tr>
<td>„HIGH_PRESSURE“</td>
<td>Hoher Druck</td>
</tr>
			<tr>
<td rowspan='2'>Reifenwarnung</td>
<td rowspan='2'>al_tyre</td>
				<td rowspan="2"></td>
<td rowspan='2'>binär</td>
				<td>0</td>
<td>Die Werte sind normal</td>
</tr>
			<tr>
				<td>1</td>
				<td>Alerte (voir les commandes <i>tyre_*</i> pour plus de détails)</td>
</tr>
		
			<!-- ------ -->
<!-- BELEUCHTUNG -->
			<!-- ------ -->
			<tr>
<td class="subtitle" colspan="6">BELEUCHTUNG</td>
</tr>
			<tr>
				<td rowspan="3">
Bremslicht links<br>
Bremslicht rechts<br>
Zentrales Bremslicht<br>
linkes Taglicht<br>
Rechte Tageslichtbeleuchtung<br>
Nebelscheinwerfer<br>
Nebelschlussleuchten<br>
Warnblinklicht<br>
Blinker links <br>
Ampel: Geradeaus <br>
linkes Abblendlicht<br>
Abblendlicht rechts<br>
vordere linke Positionsleuchte<br>
Rechtes vorderes Positionslicht<br>
linkes Rücklicht<br>
Rechte hintere Positionsleuchte<br>
Kochfeld<br>
Feuer zieht sich zurück<br>
Seitenleuchten<br>
Blinker vorne links<br>
Blinker vorne rechts<br>
linker hinterer Blinker<br>
rechtes Rückblinklicht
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
<td rowspan="3">Warnungen</td>
<td rowspan="3">Text</td>
<td>„UNSPECIFIED“</td>
<td>Keine Informationen verfügbar</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Kein Fehler</td>
</tr>
			<tr>
<td>„FEHLER“</td>
<td>Fehler</td>
</tr>
			<tr>
<td rowspan="2">Warnmeldung „Lampen“</td>
<td rowspan="2">al_light</td>
				<td rowspan="2"></td>
<td rowspan="2">binär</td>
				<td>0</td>
<td>Keine defekte Lampe</td>
</tr>
			<tr>
				<td>1</td>
<td>Standard (weitere Informationen finden Sie unter „Lichtsteuerung“)</td>
</tr>

			<!-- ------ -->
<!-- PLUGIN -->
			<!-- ------ -->
			<tr>
<td class="subtitle" colspan="6">PLUGIN</td>
</tr>
			<tr>
<td>Nachrichten für Wigget</td>
<td>msg2wigget</td>
				<td></td>
<td>Text</td>
<td>json</td>
<td>Meldungen zum Betrieb des Widgets im Panel</td>
</tr>
</tbody>
</table>

# Die Endpunkte der Volvocars-APIs
{: .num}

Dieses Plugin nutzt drei Volvocars-APIs. Jede dieser APIs bietet Zugriff auf Endpunkte, die jeweils eine
Informationssammlung. Die obigen Tabellen mit Aktionen und Informationen zeigen an, welcher Endpunkt bereitgestellt wird
die Informationen, die jedem Befehl „info“ oder jeder Aktion des Plugins zugeordnet sind.

Volvo begrenzt die Anzahl der täglichen API-Zugriffe auf 10'000 pro VCC-API-Schlüssel. Um diese Grenze einzuhalten und gleichzeitig
Um zeitnah aktuelle Informationen zu erhalten, greift das Plugin nicht bei allen Endpunkten mit derselben Häufigkeit darauf zu.
Die Position des Fahrzeugs wird beispielsweise jede Minute aktualisiert, um eine gewisse Reaktionsfähigkeit zu gewährleisten, wenn
Das Fahrzeug kommt zu Hause an, während der Bremsflüssigkeitsstand erst alle 60 Minuten überprüft wird.

## Die Endpunkte
{: .num}

<table class="endpoint">
	<thead>
		<tr>
<th rowspan=2>API</th>
<th rowspan=2>Endpunkt</th>
<th rowspan=2>Frequenz</th>
<th colspan=3 style="text-align:center">Anzahl der Anrufe pro Tag</th>
</tr>
<th>jedes Fahrzeug</th>
<th>Verbrennungsmotor</th>
<th>Elektromotor</th>
		<tr>
</tr>
</thead>
	<tbody>
		<tr>
<td rowspan=15>Vernetztes Fahrzeug</td>
<td>Bremsen</td>
<td>60 Min.</td>
			<td>24</td>
</tr>
		<tr>
<td>Bedienbarkeit</td>
<td>5 Min.</td>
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
<td>Diagnose</td>
<td>10 Min.</td>
			<td>144</td>
</tr>
		<tr>
<td>Türen</td>
<td>2 Min.</td>
			<td>720</td>
</tr>
		<tr>
<td>Engine</td>
<td>15 Min.</td>
			<td></td>
			<td>96</td>
</tr>
		<tr>
<td>Engine-Status</td>
<td>5 Min.</td>
			<td></td>
			<td>288</td>
</tr>
		<tr>
<td>Heizöl</td>
<td>30 Min.</td>
			<td></td>
			<td>48</td>
</tr>
		<tr>
<td>Kilometerzähler</td>
<td>15 Min.</td>
			<td>96</td>
</tr>
		<tr>
<td>Statistiken</td>
<td>10 Min.</td>
			<td>144</td>
</tr>
		<tr>
<td>Reifen</td>
<td>30 Min.</td>
			<td>48</td>
</tr>
		<tr>
			<td>vehicles<sup>1</sup></td>
			<td>0</td>
</tr>
		<tr>
<td>Warnungen</td>
<td>30 Min.</td>
			<td>48</td>
</tr>
		<tr>
<td>Windows</td>
<td>2 Min.</td>
			<td>720</td>
</tr>
		<tr>
<td>Vermietung</td>
<td>Vermietung</td>
<td>1 Min.</td>
			<td>1'440</td>
</tr>
		<tr>
<td>Energie</td>
<td>Ladezustand</td>
<td>5 Min.</td>
			<td></td>
			<td></td>
			<td>288</td>
</tr>
		<tr>
<th>Gesamt</th>
			<th></th>
			<th></th>
			<th>3672</th>
			<th>432</th>
			<th>288</th>
</tr>
</tbody>
</table>
<sup>1</sup> Endpunkt, der bei der Synchronisierung eines Kontos aufgerufen wird.

Es gibt also:
+ 4.104 Anrufe pro Tag für ein Fahrzeug mit Verbrennungsmotor.
+ 3.960 Anrufe pro Tag für ein Elektrofahrzeug.
+ 4.392 Anrufe pro Tag für ein Hybridfahrzeug.

Hinzu kommen die Aufrufe beim Absenden einer Bestellung, bei einer Aktualisierung oder bei einer Synchronisierung der mit einem Konto verknüpften Fahrzeuge.

