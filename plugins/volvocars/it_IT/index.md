---
layout : default
pluginId : volvocars
plugin : Volvo
lang: it_IT

creatorInfos: "Informazioni sull'autore"
cv_scopes: "API per veicoli connessi"
e_scopes: "API Energy"
ed_scopes: "API Energy Device"
l_scopes: "API di noleggio"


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
# Plugin "volvocars" per Jeedom

Il plugin **volvocars** consente a Jeedom di interagire con la vostra auto Volvo utilizzando
le API di Volvocars.

Grazie a @Xav-74, mi sono ispirato molto al suo plugin **My BMW** per il widget e il pannello.

# Requisiti
{: .num}
A partire dalla versione del dicembre 2026, il plugin utilizza il protocollo sicuro OAuth per l'autenticazione
presso i server di Volvo Cars. Affinché il processo di associazione del tuo account vada a buon fine e
Affinché Volvo possa convalidare il ritorno dell'autenticazione, **il vostro server Jeedom deve assolutamente essere
accessibile dall'esterno tramite HTTPS** (tramite i DNS Jeedom o un nome di dominio personalizzato con
(certificato SSL valido).

  > :warning: L'accesso solo locale non consente di completare l'autenticazione.

## Definizione dell'URI di reindirizzamento
{: .num}

Come vedrete più avanti, dovrete specificare un URI di reindirizzamento durante la configurazione di
l'autenticazione sul sito di volvocars. Durante il processo di autenticazione, il plugin dovrà
fornire un URI di reindirizzamento che dovrà essere esattamente identico a quello indicato su
volvocars.

Questo URI deve essere nel formato \
`https://<Nome.DNS.esterno.jedoom>/plugins/volvocars/core/php/oauth.php`

Per assicurarsi che l'URI indicato durante la preparazione su volvocars sia identico all'URI che
che verrà inviata dal plugin è quella di iniziare installando il plugin dal Jeedom Market, da
attivarla e quindi aprire la sua pagina di configurazione.

{% include image.html img=page.img19 %}

potete cliccare sull'icona ![magic](https://api.iconify.design/fa-solid/magic.svg) per
compilare il campo `Redirect URI` con il valore che verrà inviato dal plugin.

Salva e poi clicca sull'icona ![copy](https://api.iconify.design/fa-solid/copy.svg) per
copia l'URI negli appunti. Potrai quindi incollare questo URI nella barra degli indirizzi del
Apri il browser e verifica di arrivare effettivamente a una pagina bianca con il testo **TEST OK**.

Se così non fosse, correggi l'URI nella pagina di configurazione del plugin e riprova
test.

>:bulb: È inutile andare oltre finché l'URI di reindirizzamento non funziona!


# Registrazione della propria istanza nel portale Volvo Cars Developer
{: .num}
La vostra istanza del plugin deve essere registrata sul sito developer.volvocars.com affinché possa
sia possibile concedergli l'accesso ai dati del vostro veicolo.

  > :bulb: Se state effettuando la migrazione da una versione precedente al dicembre 2026 e utilizzate una
  > applicazione non pubblicata, è possibile passare direttamente a [Pubblicazione di
  > l'applicazione](#publicationapplication).<br>
  > Potrete quindi modificare i vostri account esistenti.

## Creazione di un account *developer*
{: .num}

1. Vai alla pagina [https://developer.volvocars.com/](https://developer.volvocars.com/){:target="_blank"}
1. Clicca su **Registrati**

{% include image.html img=page.img01 %}
1. Seleziona l'account che verrà utilizzato per effettuare l'accesso su developper.volvocars:

{% include image.html img=page.img02 %}
1. Inserisci nome utente e password per il sito selezionato al punto precedente

{% include image.html img=page.img03 %}

## Creazione di un'applicazione API
{: .num}

1. Clicca sul tuo nome utente e poi su **Le tue applicazioni API**

{% include image.html img=page.img04 %}
1. Inserisci un nome per l'applicazione che stai per creare, quindi fai clic su **Crea**. Se hai
In presenza di più istanze Jeedom, si consiglia di creare un'applicazione per ciascuna istanza in
su cui verrà installato il plug-in:

{% include image.html img=page.img05 %}
1. La vostra nuova applicazione è stata creata con una coppia di chiavi API VCC. Potrete tornare su
Torna su questa pagina più tardi per recuperare la tua chiave.

{% include image.html img=page.img06 %}

## Pubblicazione dell'applicazione
{: .num}

1. Fai clic su **Pubblica**

{% include image.html img=page.img07 %}

1. Inserisci i tuoi dati personali nei campi di **{{page.creatorInfos}}**

   > :bulb: per *URL dei termini e delle condizioni*, inserisci\
https://\<il vostro Jeedom\>/plugins/volvocars/core/php/conditions.php

{% include image.html img=page.img08 %}

1. Seleziona tutti gli ambiti di
   + {{page.cv_scopes}}
   + {{page.e_scopes}}
   + {{page.l_scopes}}

{% include image.html img=page.img09 %}

1. Inserisci l'URL di reindirizzamento

   > :bulb: Deve essere `https://<il vostro Jeedom>/plugins/volvocars/core/php/oauth.php`\
\<il tuo Jeedom\>: nome DNS esterno del tuo Jeedom.

{% include image.html img=page.img10 %}
  
1. Inserisci le informazioni pubbliche (probabilmente sarai l'unico pubblico)
   
   > :bulb: per *URL dei termini e delle condizioni*, inserisci\
`https://<il vostro Jeedom>/plugins/volvocars/core/php/conditions.php`

{% include image.html img=page.img11 %}

1. Fai clic su *Visualizza riepilogo*

{% include image.html img=page.img12 %}

1. Fai clic su *Invia*

{% include image.html img=page.img13 %}

1. Copia il **Client ID** e il **Client Secret**. Queste informazioni ti serviranno per
configurare l'account nel plugin.

   > :warning: Non avrete più accesso a queste informazioni. Se le perdete, dovrete crearne una
nuova applicazione.

{% include image.html img=page.img14 %}

1. Fare clic su *Chiudi*

# Installazione del plugin
{: .num}

Il plugin si installa in modo standard dal market di Jeedom. Una volta installato, è necessario
Attivare e configurare l'accesso alle API di Volvocars.

## Configurazione del plugin
{: .num}

{% include image.html img=page.img15 %}

**API**
: Configurazioni per l'accesso del plugin alle API
   + ***Chiave VCC-API***
: Una delle due chiavi **VCC API key**, indipendentemente da quale, dell'applicazione API creata in precedenza.

   + ***ID cliente***
: Il **Client ID** ottenuto al momento della pubblicazione dell'applicazione API.

   + ***Codice segreto***
: Il **Client Secret** ottenuto al momento della pubblicazione dell'applicazione API.

**Pannello di controllo**
: \
   + ***Utilizzare il widget del plugin***
: Il widget da utilizzare nella dashboard

**Comandi**
: \
   + ***Le finestre apribili***
: Per ogni elemento apribile (porta, finestra, ecc.) viene creato un comando predefinito. I valori di questi
I comandi sono stringhe di caratteri ('OPEN, CLOSED,...).
: Se viene selezionata l'opzione `aperto` o `chiuso`, verranno creati anche comandi binari.
>:bulb: Non verranno creati comandi per i veicoli esistenti. Dopo aver attivato e
Dopo aver salvato queste opzioni, è necessario fare clic sul pulsante "Crea i comandi mancanti"
dalla scheda "Comandi" di ciascun veicolo.

# Gli account
{: .num}

Vai alla pagina del plugin.

{% include image.html img=page.img16 %}

Fare clic su *Aggiungi*, quindi inserire il nome dell'account e salvare.

{% include image.html img=page.img17 %}

Ora puoi collegare il tuo account direttamente dal plugin seguendo questi passaggi:

1. Fai clic sul pulsante «Collega l'account al tuo Volvo ID».
1. Nel browser si aprirà automaticamente una nuova scheda con la pagina di accesso Volvo
ID.
1. Inserisci le tue credenziali (indirizzo e-mail e password) per effettuare l'accesso. (Questo passaggio può
verrà automaticamente ignorata se hai già una sessione attiva su www.volvocars.com).
>:bulb: Non dimenticate di cliccare su «ricordami». Altrimenti, l'account perderà il collegamento con
>circa 30 minuti.
1. Conferma quindi le autorizzazioni (scope) che consentono al plugin di accedere ai dati necessari.
1. Una volta completata la procedura, la scheda del browser si chiuderà automaticamente e il tuo account
sarà collegato (è possibile fare clic su `Aggiorna` per confermarlo).

{% include image.html img=page.img18 %}

# I veicoli
{: .num}

I dispositivi Jeedom per i veicoli associati a un account vengono creati automaticamente (o aggiornati
(aggiornato) durante la sincronizzazione dell'account

## Sincronizzazione di un account (creazione dei veicoli)
{: .num}

+ Fare clic sul pulsante **Sincronizzazione**
+ Seleziona l'account da sincronizzare
+ Il nuovo veicolo viene aggiunto all'elenco dei veicoli

  > :bulb: In alcuni casi, il sito che ospita l'immagine potrebbe bloccare gli accessi effettuati tramite uno script.
In questo caso, al posto dell'immagine del veicolo verrà visualizzato il logo Volvo. L'immagine del veicolo dovrà
deve essere caricata manualmente dalla pagina di configurazione del veicolo.

{% include image.html img="with_car.png" %}

## Configurazione del veicolo
{: .num}

{% include image.html img="configuration_vehicle.png" %}

+ **Impostazioni generali**

Queste impostazioni sono quelle standard delle apparecchiature Jeedom. Non verranno descritte in dettaglio in questa sede.

+ **Impostazioni del veicolo**

Questi parametri vengono compilati automaticamente durante la sincronizzazione dell'account. La modifica di questi parametri è disabilitata per impostazione predefinita, poiché non dovrebbero essere modificati dagli utenti.

Se necessario, è possibile sbloccare la modifica di questi parametri cliccando sul pulsante `Modifica`

+ **Impostazioni degli avvisi**

   + *Autonomia elettrica*\
Il valore del comando `al_electricAutonomy` diventa **1** quando l'autonomia elettrica è inferiore
a questo limite.

   + *Autonomia termica*\
Il valore del comando `al_fuelAutonomy` passa a **1** quando l'autonomia del motore termico è inferiore
a questo limite.

+ **Impostazioni di localizzazione**

È possibile configurare le coordinate GPS di due siti. Per ciascuno di questi siti verranno creati due comandi:
  + `distanceSite#`: Distanza tra il sito e il veicolo
  + `presenceSite#`: valore binario che indica se l'utente è presente sul sito

Le impostazioni:
  + *Nome*\
Se si rinomina un sito, anche i due comandi associati verranno rinominati se i loro nomi contengono il nome precedente
nome del sito
  + *Coordinate GPS*\
Le coordinate GPS del sito
  + *Distanza massima (in m)*\
Distanza massima (in metri) tra il veicolo e il sito affinché il veicolo risulti presente sul sito.
  + *Recupera coordinate GPS*\
Due pulsanti che consentono di inserire automaticamente le coordinate GPS del sito:
       + `Jeedom`: Recupera le coordinate GPS di Jeedom che sono state inserite nella configurazione di Jeedom.
       + `Veicolo`: Recupera la posizione attuale del veicolo

+ **Descrizione**

Informazioni libere

+ **Immagine**

Immagine del veicolo che verrà utilizzata nel pannello. Se non è stato possibile recuperare l'immagine del veicolo durante
della sincronizzazione dell'account, verrà sostituita da un logo Volvo e da un pulsante "Recupera immagine"
del veicolo` (vedere più avanti per la procedura di recupero manuale dell'immagine).

+ **Dati grezzi**

Questo pulsante apre una finestra pop-up con i dati forniti dalle API. Queste informazioni possono
possono essere utili per l'analisi in caso di problemi.

# Recupero manuale dell'immagine
{: .num}

+ Se non è stato possibile caricare l'immagine del veicolo, vengono visualizzati il logo Volvo e il pulsante `Recupera un'immagine del veicolo`:

{% include image.html img="no_image.png" %}

+ Fare clic sul pulsante `Recupera un'immagine del veicolo`\
   + Il logo viene sostituito da un'immagine del veicolo
   + Il pulsante `Recupera un'immagine del veicolo` non viene più visualizzato:\
   + È contrassegnata un'area in cui incollare l'immagine del veicolo

{% include image.html img="image_ready.png" %}

+ Utilizza il menu contestuale (NESSUNA SCORCIATOIA DA TASTIERA!) per copiare l'immagine.

{% include image.html img="copy_image.png" %}

+ Utilizzare il menu contestuale (NESSUNA SCORCIATOIA DA TASTIERA!) per incollare l'immagine in
l'area prevista a tale scopo.

{% include image.html img="paste_image.png" %}

+ L'immagine viene inviata al plugin
+ L'area destinata alla ricezione di una copia dell'immagine non viene più visualizzata.

{% include image.html img="image_uploaded.png" %}

# I comandi
{: .num}

## Le azioni
{: .num}

Il plugin può inviare al veicolo i seguenti comandi

+ **sblocca**\
Sblocco del veicolo
+ **lock**\
Blocco del veicolo
+ **lockReduced**\
Blocco con modalità di allarme ridotto
+ **climStart**\
Avvio del climatizzatore
+ **climStop**\
Spegnimento del climatizzatore
+ **honk**\
Klaxonne
+ **flash**\
Le luci di posizione del veicolo lampeggiano.
+ **honk_flash**\
Esecuzione simultanea dei comandi *honk* e *flash*

I comandi effettivamente attivati nel plugin per un veicolo dipendono
funzionalità del veicolo trasmesse tramite le API (endpoint *commands*).

## Notizie
{: .num}

  > :bulb: I comandi di tipo *info* non vengono creati al momento della creazione del veicolo. Vengono creati
in modo dinamico dopo l'accensione del veicolo, in base ai dati ricevuti dalle API.

<table class="commandes">
	<thead>
		<tr>
<th style='min-width:150px'>Nome</th>
<th>LogicalId</th>
<th>Endpoint API</th>
<th>Sottotipo</th>
<th>Valori/Unità</th>
<th>Descrizione</th>
</tr>
</thead>
	<tbody>

		<!-- -------- -->
<!-- GLOBALI -->
		<!-- -------- -->
		<tr>
<td class="subtitle" colspan="6">GENERALI</td>
</tr>
		<tr>
<td rowspan="4">Disponibilità</td>
<td rowspan="4">disponibilità</td>
<td rowspan="4">accessibilità</td>
<td rowspan="4">testo</td>
<td>"DISPONIBILE"</td>
<td>Il veicolo è connesso</td>
</tr>
		<tr>
<td>"NON DISPONIBILE"</td>
<td>Il veicolo è scollegato</td>
</tr>
		<tr>
<td>"NON SPECIFICATO"</td>
<td>Informazioni non disponibili</td>
</tr>
		<tr>
<td>"QUOTA_OUT"</td>
<td>È stato raggiunto il limite di chiamate API</td>
</tr>
		<tr>
<td rowspan="5">motivo dell'indisponibilità</td>
<td rowspan="5">motivo della non disponibilità</td>
<td rowspan="5">accessibilità</td>
<td rowspan="5">testo</td>
<td>"NO_INTERNET"</td>
<td>Nessuna connessione a Internet</td>
</tr>
		<tr>
<td>"MODALITÀ_RISPARMIO_ENERGIA"</td>
<td>Veicolo in modalità standby</td>
</tr>
		<tr>
<td>"CAR_IN_USE"</td>
<td>Istruzioni per l'uso del veicolo</td>
</tr>
		<tr>
<td>"NON SPECIFICATO"</td>
<td>Informazioni non disponibili</td>
</tr>
		<tr>
			<td>""</td>
<td>Il veicolo è disponibile</td>
</tr>
		<tr>
<td>contachilometri</td>
<td>contachilometri</td>
<td>contachilometri</td>
<td>digitale</td>
<td>Km</td>
<td>Chilometraggio del veicolo</td>
</tr>
		<tr>
<td rowspan="12">servizio</td>
<td rowspan="12">servizio</td>
<td rowspan="12">diagnostica</td>
<td rowspan="12">testo</td>
<td>"NO_WARNING"</td>
<td>Nessun intervento da effettuare</td>
</tr>
		<tr>
<td>"REGULAR_MAINTENANCE_ALMOST_TIME_FOR_SERVICE"</td>
<td>Il termine per il servizio sta per scadere</td>
</tr>
		<tr>
<td>"ENGINE_HOURS_ALMOST_TIME_FOR_SERVICE"</td>
<td>Il tempo di funzionamento del motore prima della messa in servizio sta per scadere</td>
</tr>
		<tr>
<td>"DISTANZA PERCORSA - TEMPO RIMANENTE PER L'INTERVENTO DI MANUTENZIONE"</td>
<td>Chilometraggio per un servizio che sarà presto raggiunto</td>
</tr>
		<tr>
<td>"REGULAR_MAINTENANCE_TIME_FOR_SERVICE"</td>
<td>Termine per l'erogazione del servizio raggiunto</td>
</tr>
		<tr>
<td>"ENGINE_HOURS_TIME_FOR_SERVICE"</td>
<td>Tempo di funzionamento del motore prima dell'avvio trascorso</td>
</tr>
		<tr>
<td>"Tempo di percorrenza per l'intervento"</td>
<td>Chilometraggio per un servizio raggiunto</td>
</tr>
		<tr>
<td>"REGULAR_MAINTENANCE_OVERDUE_FOR_SERVICE"</td>
<td>Tempo di attesa per un servizio superato</td>
</tr>
		<tr>
<td>"ENGINE_HOURS_OVERDUE_FOR_SERVICE"</td>
<td>Tempo di funzionamento del motore prima della messa in servizio superato</td>
</tr>
		<tr>
<td>"DISTANZA PERCORSA IN RITARDO PER MANUTENZIONE."</td>
<td>Chilometraggio per un servizio superato</td>
</tr>
		<tr>
<td>"UNKNOWN_WARNING"</td>
<td>Avviso sconosciuto</td>
</tr>
		<tr>
<td>"NON SPECIFICATO"</td>
<td>indeterminato</td>
</tr>
		<tr>
<td rowspan="5">Motivo della richiesta di assistenza</td>
<td rowspan="5">servizio Trigger</td>
<td rowspan="5">diagnostica</td>
<td rowspan="5">testo</td>
<td>CALENDAR_TIME</td>
<td>Tempo trascorso dall'ultimo servizio</td>
</tr>
		<tr>
<td>"DISTANZA"</td>
<td>Distanza percorsa dall'ultimo intervento</td>
</tr>
		<tr>
<td>"ENGIME_HOURS"</td>
<td>Tempo di funzionamento del motore</td>
</tr>
		<tr>
<td>"NON SPECIFICATO"</td>
<td>Non specificato</td>
</tr>
		<tr>
<td>"UNKNOWN"</td>
<td>Sconosciuto</td>
</tr>
		<tr>
<td>Ore di funzionamento del motore prima della manutenzione</td>
<td>engineHoursToService</td>
<td>diagnostica</td>
<td>digitale</td>
<td>Orari</td>
<td>Tempo di funzionamento del motore prima della prossima manutenzione</td>
</tr>
		<tr>
<td>Distanza prima dell'intervento</td>
<td>distanza dal servizio</td>
<td>diagnostica</td>
<td>digitale</td>
<td>Chilometri</td>
<td>Distanza fino alla prossima fermata</td>
</tr>
<td>Giorni prima dell'attivazione del servizio</td>
<td>timeToService</td>
<td>diagnostica</td>
<td>digitale</td>
<td>Giorni</td>
<td>Numero di giorni di utilizzo del servizio.<br>L'API volvocars restituisce un numero di giorni o un numero di mesi.
Il plugin converte il numero di mesi in numero di giorni. È quindi possibile che si verifichi un errore di 30 giorni.</td>
		<tr>
</tr>
	
		<!-- ------------ -->
<!-- LOCALIZZAZIONE -->
		<!-- ------------ -->
		<tr>
<td class="subtitle" colspan="6">POSIZIONE</td>
</tr>
		<tr>
<td>posizione</td>
<td>posizione</td>
<td>affitto</td>
<td>coordinate GPS</td>
<td>&lt;latitudine&gt;,&lt;longitudine&gt;</td>
<td>posizione del veicolo</td>
</tr>
		<tr>
<td>a distanza &lt;nome_sito_1&gt;</td>
<td>distanceSite1</td>
			<td></td>
<td>digitale</td>
<td>metro</td>
<td>Distanza tra il veicolo e il sito 1</td>
</tr>
		<tr>
<td rowspan="2">presenza &lt;nome_sito_1&gt;</td>
<td rowspan="2">presenceSite1</td>
			<td rowspan="2"></td>
<td rowspan="2">binario</td>
			<td>0</td>
<td>Il veicolo non si trova nel sito 1</td>
</tr>
		<tr>
			<td>1</td>
<td>Il veicolo si trova nel sito 1</td>
</tr>
		<tr>
<td>a distanza &lt;nome_sito_2&gt;</td>
<td>distanceSite2</td>
			<td></td>
<td>digitale</td>
<td>metro</td>
<td>Distanza tra il veicolo e il sito 1</td>
</tr>
		<tr>
<td rowspan="2">presenza &lt;nome_sito_2&gt;</td>
<td rowspan="2">presenceSite2</td>
			<td rowspan="2"></td>
<td rowspan="2">binario</td>
			<td>0</td>
<td>Il veicolo non si trova nel sito 2</td>
</tr>
		<tr>
			<td>1</td>
<td>Il veicolo si trova nel sito 2</td>
</tr>
	
		<!-- -------- -->
<!-- SERRAMENTI -->
		<!-- -------- -->
		<tr>
<td class="subtitle" colspan="6">SERRAMENTI</td>
</tr>
		<tr>
<td rowspan="3">Bloccato</td>
<td rowspan="3">bloccato</td>
<td rowspan="3">porte</td>
<td rowspan="3">testo</td>
<td>BLOCCATO</td>
<td>Blocco veicolo</td>
</tr>
		<tr>
<td>SBLOCCATO</td>
<td>Sblocco veicolo</td>
</tr>
		<tr>
<td>NON SPECIFICATO</td>
<td>Informazioni non disponibili</td>
</tr>
		<tr>
			<td rowspan="8">
stato della porta anteriore sinistra<br>
stato della porta anteriore destra<br>
stato della porta posteriore sinistra<br>
stato della porta posteriore destra<br>
stato del cofano<br>
stato portellone<br>
stato del portello<br>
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
porte
</td>
			<td rowspan="12">
testo
</td>
<td rowspan="3">CHIUSO</td>
<td rowspan="3">chiuso</td>
</tr>
		<tr>
</tr>
		<tr>
</tr>
		<tr>
<td rowspan="3">AJAR</td>
<td rowspan="3">semi-aperto</td>
</tr>
		<tr>
</tr>
		<tr>
</tr>
		<tr>
<td rowspan="3">APERTO</td>
<td rowspan="3">aperto</td>
</tr>
		<tr>
</tr>
		<tr>
			<td rowspan="4">
stato del parabrezza anteriore sinistro<br>
condizioni del parabrezza anteriore destro<br>
stato del finestrino posteriore sinistro<br>
condizioni del finestrino posteriore destro<br>
stato del tetto<br>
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
<td rowspan="3">NON SPECIFICATO</td>
<td rowspan="3">Informazioni non disponibili</td>
</tr>
		<tr>
</tr>
		<tr>
</tr>
		<tr>
			<td rowspan="2">
porta anteriore sinistra aperta<br>
porta anteriore destra aperta<br>
portiera posteriore sinistra aperta<br>
portiera posteriore destra aperta<br>
finestrino anteriore sinistro aperto<br>
finestrino anteriore destro aperto<br>
finestrino posteriore sinistro aperto<br>
finestrino posteriore destro aperto<br>
coperchio aperto<br>
tetto apribile<br>
portellone aperto<br>
sportello aperto<br>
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
<td rowspan="2">binario</td>
			<td>0</td>
<td>non aperto</td>
</tr>
		<tr>
			<td>1</td>
<td>aperto</td>
</tr>
		<tr>
			<td rowspan="2">
porta anteriore sinistra chiusa<br>
porta anteriore destra chiusa<br>
portiera posteriore sinistra chiusa<br>
portiera posteriore destra chiusa<br>
finestrino anteriore sinistro chiuso<br>
finestrino anteriore destro chiuso<br>
finestrino posteriore sinistro chiuso<br>
finestrino posteriore destro chiuso<br>
coperchio chiuso<br>
tetto chiuso<br>
portellone chiuso<br>
sportello chiuso<br>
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
<td rowspan="2">binario</td>
			<td>0</td>
<td>non chiuso</td>
</tr>
		<tr>
			<td>1</td>
<td>aperto</td>
</tr>
		<tr>
<td rowspan="2">Porte chiuse</td>
<td rowspan="2">allDoorsClosed</td>§
			<td rowspan="2"></td>
<td rowspan="2">binario</td>
			<td>0</td>
<td>una porta, il cofano o il bagagliaio non sono chiusi</td>
</tr>
		<tr>
			<td>1</td>
<td>Tutte le portiere, il cofano e il bagagliaio sono chiusi</td>
</tr>
		<tr>
<td rowspan="2">Finestre chiuse</td>
<td rowspan="2">allWinsClosed</td>§
			<td rowspan="2"></td>
<td rowspan="2">binario</td>
			<td>0</td>
<td>Una finestra o il tetto non sono chiusi</td>
</tr>
		<tr>
			<td>1</td>
<td>Tutte le finestre e il tetto sono chiusi</td>
</tr>
	
		<!-- ---------------- -->
<!-- Motore termico -->
		<!-- ---------------- -->
		<tr>
<td class="subtitle" colspan="6">MOTORE TERMICO</td>
</tr>
	
		<tr>
<td rowspan="2">motore in funzione</td>
<td rowspan="2">engineON</td>
<td rowspan="2">stato_motore</td>
<td rowspan="2">binario</td>
			<td>0</td>
<td>motore spento</td>
</tr>
		<tr>
			<td>1</td>
<td>motore in funzione</td>
</tr>
		<tr>
<td>consumo di carburante</td>
<td>consoFuel</td>
<td>statistiche</td>
<td>digitale</td>
<td>l/100 km</td>
<td>consumo medio calcolato dal veicolo</td>
</tr>
		<tr>
<td>consumo di carburante (percorso)</td>
<td>consoFuelTrip</td>
<td>statistiche</td>
<td>digitale</td>
<td>l/100 km</td>
<td>consumo medio dall'inizio del percorso automatico</td>
</tr>
		<tr>
<td>carburante</td>
<td>quantità di combustibile</td>
<td>gasolio</td>
<td>digitale</td>
<td>l</td>
<td>Quantità di carburante rimanente</td>
</tr>
		<tr>
<td>autonomia termica</td>
<td>fuelAutonomy</td>
<td>statistiche</td>
<td>digitale</td>
<td>Km</td>
<td>Autonomia con il carburante rimanente</td>
</tr>
		<tr>
<td rowspan="2">Bassa autonomia del carburante</td>
<td rowspan="2">al_fuelAutonomy</td>
			<td rowspan="2"/>
<td rowspan="2">binario</td>
			<td>0</td>
<td>Autonomia di carburante sufficiente</td>
</tr>
		<tr>
			<td>1</td>
<td>Bassa autonomia del carburante</td>
</tr>
	
<!-- OLIO -->
		<tr>
<td rowspan="5">livello dell'olio</td>
<td rowspan="5">livello dell'olio</td>
<td rowspan="5">diagnostica del motore</td>
<td rowspan="5">testo</td>
<td>"NON SPECIFICATO"</td>
<td>Informazioni non disponibili</td>
</tr>
		<tr>
<td>"NO_WARNING"</td>
<td>Livello normale</td>
</tr>
		<tr>
<td>"SERVICE_REQUIRED"</td>
<td>Richiede un intervento</td>
</tr>
		<tr>
<td>"TOO_LOW"</td>
<td>Livello basso</td>
</tr>
		<tr>
<td>"TOO_HIGH"</td>
<td>Livello superiore</td>
</tr>
		<tr>
<td rowspan='2'>allarme olio</td>
<td rowspan='2'>al_oil</td>
			<td rowspan='2'></td>
<td rowspan='2'>binario</td>
			<td>0</td>
<td>Il livello dell'olio è normale</td>
</tr>
		<tr>
			<td>1</td>
			<td>Alerte (voir la commande <i>oil_level</i> pour plus de détails)</td>
</tr>
	
<!-- LIQUIDO DI RAFFREDDAMENTO -->
		<tr>
<td rowspan="3">livello del liquido di raffreddamento</td>
<td rowspan="3">livello del liquido di raffreddamento</td>
<td rowspan="3">diagnostica del motore</td>
<td rowspan="3">testo</td>
<td>"NON SPECIFICATO"</td>
<td>Informazioni non disponibili</td>
</tr>
		<tr>
<td>"NO_WARNING"</td>
<td>Livello normale</td>
</tr>
		<tr>
<td>"TOO_LOW"</td>
<td>Livello basso</td>
</tr>
		<tr>
<td rowspan='2'>allarme liquido di raffreddamento</td>
<td rowspan='2'>al_coolant</td>
			<td rowspan='2'></td>
<td rowspan='2'>binario</td>
			<td>0</td>
<td>Il livello è normale</td>
</tr>
		<tr>
			<td>1</td>
			<td>Alerte (voir la commande <i>coolant_level</i> pour plus de détails)</td>
</tr>
	
		<!-- ----------------- -->
<!-- Motore elettrico -->
		<!-- ----------------- -->
		<tr>
<td class="subtitle" colspan="6">MOTORE ELETTRICO</td>
</tr>
		<tr>
<td>consumo elettrico</td>
<td>consoElectric</td>
<td>statistiche</td>
<td>digitale</td>
<td>kW/100 km</td>
<td>Consumo medio calcolato dal veicolo</td>
</tr>
		<tr>
<td>Autonomia elettrica</td>
<td>electricAutonomy</td>
<td>statistiche</td>
<td>digitale</td>
<td>Km</td>
<td>Autonomia con la carica residua</td>
</tr>
		<tr>
<td rowspan="2">Bassa autonomia elettrica</td>
<td rowspan="2">al_electricAutonomy</td>
			<td rowspan="2"/>
<td rowspan="2">binario</td>
			<td>0</td>
<td>Autonomia elettrica sufficiente</td>
</tr>
		<tr>
			<td>1</td>
<td>Bassa autonomia elettrica</td>
</tr>
		<tr>
<td>livello di carica della batteria</td>
<td>livello della batteria</td>
<td>stato_ricarica</td>
<td>digitale</td>
			<td>%</td>
<td>Percentuale di carica della batteria</td>
</tr>
		<tr>
<td rowspan="6">Stato di carica</td>
<td rowspan="6">stato di ricarica</td>
<td rowspan="6">stato_ricarica</td>
<td rowspan="6">testo</td>
<td>"CHARGING_SYSTEM_CHARGING"</td>
<td>Ricarica in corso</td>
			<td></td>
</tr>
		<tr>
<td>"CHARGING_SYSTEM_IDLE"</td>
<td>Sistema di ricarica in stand-by</td>
</tr>
		<tr>
<td>"CHARGING_SYSTEM_DONE"</td>
<td>Ricarica completata</td>
</tr>
		<tr>
<td>"CHARGING_SYSTEM_FAULT"</td>
<td>Errore nel sistema di ricarica</td>
</tr>
		<tr>
<td>"CHARGING_SYSTEM_SCHEDULED"</td>
<td>Ricarica programmata</td>
</tr>
		<tr>
<td>"CHARGING_SYSTEM_UNSPECIFIED"</td>
<td>Stato indeterminato</td>
</tr>
		<tr>
<td>Tempo di ricarica rimanente</td>
<td>Tempo rimanente per la ricarica</td>
<td>stato_ricarica</td>
<td>digitale</td>
<td>minuti</td>
<td>Tempo stimato fino al completamento della ricarica</td>
</tr>
		<tr>
<td>Ora di fine ricarica</td>
<td>ora di fine ricarica</td>
			<td></td>
<td>testo</td>
<td>gg HH:MM</td>
<td>Ora prevista di fine ricarica</td>
</tr>
		<tr>
<td rowspan="5">Stato della presa</td>
<td rowspan="5">stato del connettore</td>
<td rowspan="5">stato_ricarica</td>
<td rowspan="5">testo</td>
<td>"CONNECTION_STATUS_CONNECTED_AC"</td>
<td>Collegata a una presa CA</td>
</tr>
		<tr>
<td>"CONNECTION_STATUS_CONNECTED_DC"</td>
<td>Collegata a un terminale CC</td>
</tr>
		<tr>
<td>"CONNECTION_STATUS_DISCONNECTED"</td>
<td>Scollegata</td>
</tr>
		<tr>
<td>"CONNECTION_STATUS_FAULT"</td>
<td>Prese ingannevoli</td>
</tr>
		<tr>
<td>"CONNECTION_STATUS_UNSPECIFIED"</td>
<td>Stato indeterminato</td>
</tr>
	
		<!-- ------ -->
<!-- LAVATRICE -->
		<!-- ------ -->
		<tr>
<td class="subtitle" colspan="6">LAVAVETRI</td>
</tr>
		<tbody>
			<tr>
<td rowspan="3">Livello lavavetri</td>
<td rowspan="3">livello del liquido della lavatrice</td>
<td rowspan="3">diagnostica</td>
<td rowspan="3">testo</td>
<td>"NON SPECIFICATO"</td>
<td>Informazioni non disponibili</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Livello normale</td>
</tr>
			<tr>
<td>"TOO_LOW"</td>
<td>Livello basso</td>
</tr>
			<tr>
<td rowspan='2'>avviso lavavetri</td>
<td rowspan='2'>al_washerFluid</td>
<td rowspan='2'>binario</td>
				<td>0</td>
<td>Il livello è normale</td>
</tr>
			<tr>
				<td>1</td>
				<td>Alerte (voir la commande <i>washer_fluid_level</i> pour plus de détails)</td>
</tr>
		
			<!-- ------ -->
<!-- BRAKE -->
			<!-- ------ -->
			<tr>
<td class="subtitle" colspan="6">LIQUIDO FRENI</td>
</tr>
</tbody>
			<tr>
<td rowspan="3">Livello del liquido dei freni</td>
<td rowspan="3">livello del liquido dei freni</td>
<td rowspan="3">freni</td>
<td rowspan="3">testo</td>
<td>"NON SPECIFICATO"</td>
<td>Informazioni non disponibili</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Livello normale</td>
</tr>
			<tr>
<td>"TOO_LOW"</td>
<td>Livello basso</td>
</tr>
			<tr>
<td rowspan='2'>avviso liquido freni</td>
<td rowspan='2'>al_brake_fluid</td>
<td rowspan='2'>binario</td>
				<td>0</td>
<td>Il livello è normale</td>
</tr>
			<tr>
				<td>1</td>
				<td>Alerte (voir la commande <i>brake_fluid_fluid_level</i> pour plus de détails)</td>
</tr>
		
			<!-- ---- -->
<!-- TYRE -->
			<!-- ---- -->
			<tr>
<td class="subtitle" colspan="6">PRESSIONE DEGLI PNEUMATICI</td>
</tr>
			<tr>
				<td rowspan="5">
pneumatico anteriore sinistro<br>
pneumatico anteriore destro<br>
pneumatico posteriore sinistro<br>
pneumatico posteriore destro
</td>
				<td rowspan="5">
tyreFl<br>
tyreFr<br>
tyreRl<br>
tyreRr
</td>
<td rowspan="5">pneumatico</td>
<td rowspan="5">testo</td>
<td>"NON SPECIFICATO"</td>
<td>Informazioni non disponibili</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Pressione normale</td>
</tr>
			<tr>
<td>"VERY_LOW_PRESSURE"</td>
<td>Pressione molto bassa</td>
</tr>
			<tr>
<td>"LOW_PRESSURE"</td>
<td>Pressione bassa</td>
</tr>
			<tr>
<td>"HIGH_PRESSURE"</td>
<td>Pressione elevata</td>
</tr>
			<tr>
<td rowspan='2'>avviso pneumatici</td>
<td rowspan='2'>al_tyre</td>
				<td rowspan="2"></td>
<td rowspan='2'>binario</td>
				<td>0</td>
<td>Le pressioni sono nella norma</td>
</tr>
			<tr>
				<td>1</td>
				<td>Alerte (voir les commandes <i>tyre_*</i> pour plus de détails)</td>
</tr>
		
			<!-- ------ -->
<!-- LUCI -->
			<!-- ------ -->
			<tr>
<td class="subtitle" colspan="6">ILLUMINAZIONE</td>
</tr>
			<tr>
				<td rowspan="3">
luce dei freni sinistra<br>
luce freno destra<br>
luce di stop centrale<br>
luce diurna sinistra<br>
luce diurna a destra<br>
fari antinebbia anteriori<br>
fari antinebbia posteriori<br>
luci di emergenza<br>
luci di posizione sinistra<br>
semaforo, strada diritta<br>
luci anabbaglianti a sinistra<br>
luci anabbaglianti a destra<br>
luce di posizione anteriore sinistra<br>
luce di posizione anteriore destra<br>
luce di posizione posteriore sinistra<br>
luce di posizione posteriore destra<br>
piastra di accensione<br>
il fuoco si sta allontanando<br>
luci laterali<br>
spia anteriore sinistra lampeggiante<br>
spia anteriore destra lampeggiante<br>
lampeggiante posteriore sinistro<br>
lampeggiante posteriore destro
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
al_turnIndicazioneRr
</td>
<td rowspan="3">avvisi</td>
<td rowspan="3">testo</td>
<td>"NON SPECIFICATO"</td>
<td>Informazioni non disponibili</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Nessun difetto</td>
</tr>
			<tr>
<td>"GUASTO"</td>
<td>Errore</td>
</tr>
			<tr>
<td rowspan="2">avviso lampade</td>
<td rowspan="2">al_light</td>
				<td rowspan="2"></td>
<td rowspan="2">binario</td>
				<td>0</td>
<td>Nessuna lampada difettosa</td>
</tr>
			<tr>
				<td>1</td>
<td>Impostazione predefinita (vedere i comandi delle luci per ulteriori dettagli)</td>
</tr>

			<!-- ------ -->
<!-- PLUGIN -->
			<!-- ------ -->
			<tr>
<td class="subtitle" colspan="6">PLUGIN</td>
</tr>
			<tr>
<td>messaggi per Wigget</td>
<td>msg2wigget</td>
				<td></td>
<td>testo</td>
<td>json</td>
<td>Messaggi relativi al funzionamento del widget del pannello</td>
</tr>
</tbody>
</table>

# Gli endpoint delle API di Volvocars
{: .num}

Questo plugin utilizza tre API di volvocars. Ciascuna di queste API consente di accedere a endpoint che forniscono ciascuno un
insieme di informazioni. Le tabelle delle azioni e delle informazioni sopra riportate indicano quale endpoint viene fornito
le informazioni associate a ciascuno dei comandi "info" o "azione" del plugin.

Volvo limita il numero di accessi giornalieri alle API a 10'000 per chiave VCC-API. Per rispettare tale limite pur
per garantire informazioni aggiornate in tempi rapidi, il plugin non accede a tutti gli endpoint con la stessa frequenza.
La posizione del veicolo, ad esempio, viene aggiornata ogni minuto per garantire una certa reattività quando
il veicolo arriva a casa mentre il livello del liquido dei freni viene controllato solo ogni 60 minuti.

## I dispositivi terminali
{: .num}

<table class="endpoint">
	<thead>
		<tr>
<th rowspan=2>API</th>
<th rowspan=2>endpoint</th>
<th rowspan=2>frequenza</th>
<th colspan=3 style="text-align:center">Numero di chiamate giornaliere</th>
</tr>
<th>qualsiasi veicolo</th>
<th>motore termico</th>
<th>motore elettrico</th>
		<tr>
</tr>
</thead>
	<tbody>
		<tr>
<td rowspan=15>Veicolo connesso</td>
<td>freni</td>
<td>60 min.</td>
			<td>24</td>
</tr>
		<tr>
<td>comandi e accessibilità</td>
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
<td>diagnostica</td>
<td>10 min.</td>
			<td>144</td>
</tr>
		<tr>
<td>porte</td>
<td>2 min.</td>
			<td>720</td>
</tr>
		<tr>
<td>motore</td>
<td>15 min.</td>
			<td></td>
			<td>96</td>
</tr>
		<tr>
<td>stato del motore</td>
<td>5 min.</td>
			<td></td>
			<td>288</td>
</tr>
		<tr>
<td>gasolio</td>
<td>30 min.</td>
			<td></td>
			<td>48</td>
</tr>
		<tr>
<td>contachilometri</td>
<td>15 min.</td>
			<td>96</td>
</tr>
		<tr>
<td>statistiche</td>
<td>10 min.</td>
			<td>144</td>
</tr>
		<tr>
<td>pneumatici</td>
<td>30 min.</td>
			<td>48</td>
</tr>
		<tr>
			<td>vehicles<sup>1</sup></td>
			<td>0</td>
</tr>
		<tr>
<td>avvisi</td>
<td>30 min.</td>
			<td>48</td>
</tr>
		<tr>
<td>Windows</td>
<td>2 min.</td>
			<td>720</td>
</tr>
		<tr>
<td>Affitto</td>
<td>affitto</td>
<td>1 min.</td>
			<td>1'440</td>
</tr>
		<tr>
<td>Energia</td>
<td>stato di ricarica</td>
<td>5 min.</td>
			<td></td>
			<td></td>
			<td>288</td>
</tr>
		<tr>
<th>Totale</th>
			<th></th>
			<th></th>
			<th>3672</th>
			<th>432</th>
			<th>288</th>
</tr>
</tbody>
</table>
<sup>1</sup> Endpoint chiamato durante la sincronizzazione di un account.

Ci sono quindi:
+ 4104 chiamate al giorno per un veicolo a combustione interna.
+ 3.960 chiamate al giorno per un veicolo elettrico.
+ 4392 chiamate al giorno per un veicolo ibrido.

A ciò si aggiungono le chiamate effettuate durante l'invio di un ordine, un aggiornamento o una sincronizzazione dei veicoli associati a un account.

