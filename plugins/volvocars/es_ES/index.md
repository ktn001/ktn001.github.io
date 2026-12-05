---
layout : default
pluginId : volvocars
plugin : Volvo
lang: es_ES

creatorInfos: "Información del autor"
cv_scopes: "API para vehículos conectados"
e_scopes: "API de energía"
ed_scopes: "API de dispositivos energéticos"
l_scopes: "Alquiler de API"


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
# Complemento «volvocars» para Jeedom

El complemento **volvocars** permite a Jeedom interactuar con tu vehículo Volvo utilizando
las API de Volvocars.

Gracias a @Xav-74. Me he inspirado mucho en su plugin **My BMW** para el widget y el panel.

# Requisitos previos
{: .num}
Desde la versión de diciembre de 2026, el complemento utiliza el protocolo seguro OAuth para autenticarse
en los servidores de Volvo Cars. Para que el proceso de vinculación de tu cuenta se complete con éxito y
Para que Volvo pueda validar la respuesta de autenticación, **tu servidor Jeedom debe estar obligatoriamente
accesible desde el exterior mediante HTTPS** (a través de los DNS de Jeedom o un nombre de dominio personalizado con
(certificado SSL válido).

  > :warning: El acceso únicamente local no permite completar la autenticación.

## Definición del URI de redirección
{: .num}

Más abajo verás que tendrás que indicar un URI de redirección al configurar
la autenticación en la página web de volvocars. Durante el proceso de autenticación, el complemento deberá
proporcionar una URI de redirección que deberá ser exactamente igual a la que se ha indicado en
volvocars.

Esta URI debe tener el formato \
`https://<Nombre.DNS.externo.jedoom>/plugins/volvocars/core/php/oauth.php`

Para asegurarse de que el URI indicado durante la configuración en volvocars sea idéntico al URI que
que enviará el complemento es empezar por instalar el complemento desde el Jeedom Market, para
activarla y, a continuación, abrir su página de configuración.

{% include image.html img=page.img19 %}

¡Puedes hacer clic en el icono ![magic](https://api.iconify.design/fa-solid/magic.svg) para
Rellena el campo «Redirect URI» con el valor que enviará el complemento.

Guarda y, a continuación, haz clic en el icono ![copiar](https://api.iconify.design/fa-solid/copy.svg) para
Copia la URI en el portapapeles. A continuación, podrás pegar esa URI en la barra de direcciones del
Navega por la web y comprueba que se abre una página en blanco con el texto **PRUEBA OK**.

Si no es así, corrige la URI en la página de configuración del complemento y vuelve a intentar el
prueba.

>:bulb: ¡No tiene sentido seguir adelante mientras la URL de redirección no funcione!


# Registro de tu instancia en el portal Volvo Cars Developer
{: .num}
Tu instancia del complemento debe estar registrada en la página web developer.volvocars.com para que
para que sea posible concederle acceso a los datos de tu vehículo.

  > :bulb: Si actualizas desde una versión anterior a diciembre de 2026 y utilizas una
  > Si la aplicación no está publicada, puedes pasar directamente a [Publicación de
  > la aplicación](#publicationapplication).<br>
  > A continuación, podrás editar tus cuentas existentes.

## Creación de una cuenta *developer*
{: .num}

1. Ve a la página [https://developer.volvocars.com/](https://developer.volvocars.com/){:target="_blank"}
1. Haz clic en **Registrarse**

{% include image.html img=page.img01 %}
1. Selecciona la cuenta que se utilizará para identificarte en developper.volvocars:

{% include image.html img=page.img02 %}
1. Introduce tu nombre de usuario y contraseña para el sitio web seleccionado en el punto anterior

{% include image.html img=page.img03 %}

## Creación de una aplicación API
{: .num}

1. Haz clic en tu nombre de usuario y, a continuación, en **Tus aplicaciones API**

{% include image.html img=page.img04 %}
1. Introduce un nombre para la aplicación que vas a crear y, a continuación, haz clic en **Crear**. Si tienes
Si se tienen varias instancias de Jeedom, se recomienda crear una aplicación para cada instancia en
en la que se instalará el complemento:

{% include image.html img=page.img05 %}
1. Tu nueva aplicación se ha creado con un par de claves API de VCC. Podrás volver a
Vuelve a esta página más tarde para recoger tu clave.

{% include image.html img=page.img06 %}

## Publicación de la aplicación
{: .num}

1. Haz clic en **Publicar**

{% include image.html img=page.img07 %}

1. Introduce tus datos personales en los campos de **{{page.creatorInfos}}**

   > :bulb: en *URL de los términos y condiciones*, introduce\
https://\<tu jeedom\>/plugins/volvocars/core/php/conditions.php

{% include image.html img=page.img08 %}

1. Selecciona todos los ámbitos de
   + {{page.cv_scopes}}
   + {{page.e_scopes}}
   + {{page.l_scopes}}

{% include image.html img=page.img09 %}

1. Introduce la URL de redirección

   > :bulb: Debe ser `https://<tu Jeedom>/plugins/volvocars/core/php/oauth.php`\
\<tu Jeedom\>: Nombre DNS externo de tu Jeedom.

{% include image.html img=page.img10 %}
  
1. Introduce la información pública (probablemente serás el único público)
   
   > :bulb: en *URL de términos y condiciones*, introduce\
`https://<tu jeedom>/plugins/volvocars/core/php/conditions.php`

{% include image.html img=page.img11 %}

1. Haz clic en *Ver resumen*

{% include image.html img=page.img12 %}

1. Haz clic en *Enviar*

{% include image.html img=page.img13 %}

1. Copia el **ID de cliente** y el **secreto de cliente**. Necesitarás esta información para
Configurar la cuenta en el complemento.

   > :advertencia: Ya no tendrás acceso a esta información. Si la pierdes, tendrás que crear una
nueva aplicación.

{% include image.html img=page.img14 %}

1. Haz clic en *Cerrar*

# Instalación del complemento
{: .num}

El complemento se instala de forma estándar desde el mercado de Jeedom. Una vez instalado, hay que
Para activarla y configurarla, hay que acceder a las API de Volvocars.

## Configuración del complemento
{: .num}

{% include image.html img=page.img15 %}

**API**
: Configuraciones para que el complemento acceda a las API
   + ***Clave VCC-API***
: Una de las dos claves **VCC API key**, da igual cuál, de la aplicación API creada anteriormente.

   + ***ID de cliente***
: El **ID de cliente** obtenido al publicar la aplicación API.

   + ***Cliente secreto***
: El **cliente secreto** obtenido al publicar la aplicación API.

**Panel de control**
: \
   + ***Utilizar el widget del plugin***
: El widget que hay que utilizar en el panel de control

**Mandos**
: \
   + ***Las ventanas y puertas***
: Se crea un comando por defecto para cada elemento móvil (puerta, ventana, etc.). Los valores de estos
Los comandos son cadenas de caracteres («OPEN», «CLOSED», etc.).
: Si se selecciona la opción «abierto» o «cerrado», también se crearán comandos binarios.
>:bulb: No se crearán comandos para los vehículos existentes. Tras activar y
Una vez guardadas estas opciones, debes hacer clic en el botón «Crear los comandos que faltan».
de la pestaña «Comandos» de cada vehículo.

# Las cuentas
{: .num}

Accede a la página del complemento.

{% include image.html img=page.img16 %}

Haz clic en *Añadir*, introduce el nombre de la cuenta y guarda los cambios.

{% include image.html img=page.img17 %}

Ahora puedes vincular tu cuenta directamente desde el complemento siguiendo estos pasos:

1. Haz clic en el botón «Vincular la cuenta a tu Volvo ID».
1. Se abrirá automáticamente una nueva pestaña en tu navegador con la página de inicio de sesión de Volvo
ID.
1. Introduce tus datos de acceso (dirección de correo electrónico y contraseña) para iniciar sesión. (Este paso puede
se ignorará automáticamente si ya tienes una sesión activa en www.volvocars.com).
>:bulb: No olvides hacer clic en «recordarme». De lo contrario, la cuenta perderá su vinculación con el
>en unos 30 minutos.
1. A continuación, confirma los permisos (ámbitos) que permiten al complemento acceder a los datos necesarios.
1. Una vez finalizado el proceso, la pestaña del navegador se cerrará automáticamente y tu cuenta
quedará vinculado (puedes hacer clic en «Actualizar» para confirmarlo).

{% include image.html img=page.img18 %}

# Los vehículos
{: .num}

Los dispositivos Jeedom para los vehículos asociados a una cuenta se crean automáticamente (o se configuran
(actualizada) al sincronizar la cuenta

## Sincronización de una cuenta (creación de vehículos)
{: .num}

+ Haz clic en el botón **Sincronización**
+ Selecciona la cuenta que quieres sincronizar
+ El nuevo vehículo se añade a la lista de vehículos

  > :bulb: En algunos casos, el sitio web del proveedor de imágenes puede bloquear el acceso realizado mediante un script.
En ese caso, se mostrará el logotipo de Volvo en lugar de la imagen del vehículo. La imagen del vehículo deberá
se puede cargar manualmente desde la página de configuración del vehículo.

{% include image.html img="with_car.png" %}

## Configuración del vehículo
{: .num}

{% include image.html img="configuration_vehicle.png" %}

+ **Configuración general**

Estos parámetros son los parámetros estándar de los dispositivos Jeedom. No se detallarán aquí.

+ **Parámetros del vehículo**

Estos parámetros se rellenan automáticamente al sincronizar la cuenta. La edición de estos parámetros está desactivada por defecto, ya que los usuarios no deberían modificarlos.

Si es necesario, se puede habilitar la edición de estos parámetros haciendo clic en el botón «Editar».

+ **Configuración de alertas**

   + *Autonomía eléctrica*\
El valor del comando `al_electricAutonomy` pasa a **1** cuando la autonomía eléctrica es inferior a
hasta ese límite.

   + *Autosuficiencia térmica*\
El valor de la orden `al_fuelAutonomy` pasa a **1** cuando la autonomía del motor térmico es inferior a
hasta ese límite.

+ **Parámetros de localización**

Se pueden configurar las coordenadas GPS de dos ubicaciones. Se crearán dos comandos para cada una de estas ubicaciones:
  + `distanceSite#`: Distancia entre la instalación y el vehículo
  + `presenceSite#`: valor binario que indica si hay alguien en las instalaciones

Los parámetros:
  + *Nombre*\
Si se cambia el nombre de un sitio, los dos comandos asociados también cambiarán de nombre si sus nombres contienen el antiguo.
nombre del sitio web
  + *Coordenadas GPS*\
Las coordenadas GPS del emplazamiento
  + *Distancia máxima (en m)*\
Distancia máxima (en metros) entre el vehículo y el recinto para que el vehículo aparezca como presente en el recinto.
  + *Obtener coordenadas GPS*\
Dos botones que permiten introducir automáticamente las coordenadas GPS del lugar:
       + `Jeedom`: Recupera las coordenadas GPS de Jeedom que se han introducido en la configuración de Jeedom.
       + `Vehículo`: Obtiene la posición actual del vehículo

+ **Descripción**

Información libre

+ **Imagen**

Imagen del vehículo que se utilizará en el panel. Si no se ha podido recuperar la imagen del vehículo durante
En cuanto a la sincronización de la cuenta, se sustituirá por un logotipo de Volvo y un botón «Recuperar una imagen».
del vehículo (consulta más abajo el procedimiento para recuperar la imagen manualmente).

+ **Datos sin procesar**

Este botón abre una ventana emergente con los datos tal y como los proporcionan las API. Esta información puede
que pueden resultar útiles para el análisis en caso de que surja algún problema.

# Recuperación manual de la imagen
{: .num}

+ Si no se ha podido cargar la imagen del vehículo, aparecerán el logotipo de Volvo y el botón «Recuperar una imagen del vehículo»:

{% include image.html img="no_image.png" %}

+ Haz clic en el botón «Obtener una imagen del vehículo»\
   + El logotipo se sustituye por una imagen del vehículo
   + El botón «Recuperar una imagen del vehículo» ya no aparece:\
   + Se ha marcado un área para pegar allí la imagen del vehículo

{% include image.html img="image_ready.png" %}

+ Utiliza el menú contextual (¡SIN ATAJOS DE TECLADO!) para copiar la imagen.

{% include image.html img="copy_image.png" %}

+ Utiliza el menú contextual (¡SIN ATAJOS DE TECLADO!) para pegar la imagen en
la zona prevista para ello.

{% include image.html img="paste_image.png" %}

+ La imagen se envía al complemento
+ Ya no se muestra el área destinada a recibir una copia de la imagen.

{% include image.html img="image_uploaded.png" %}

# Los mandos
{: .num}

## Las acciones
{: .num}

El complemento puede enviar al vehículo los siguientes comandos

+ **desbloquear**\
Desbloqueo del vehículo
+ **cerradura**\
Bloqueo del vehículo
+ **lockReduced**\
Bloqueo en modo de alarma reducida
+ **climStart**\
Puesta en marcha del aire acondicionado
+ **climStop**\
Apagado del aire acondicionado
+ **bip**\
Klaxonne
+ **flash**\
Las luces de intermitencia del vehículo parpadean.
+ **honk_flash**\
Ejecución simultánea de los comandos *honk* y *flash*

Los controles que se activan realmente en el complemento para un vehículo dependen de
las funciones del vehículo que se transmiten a través de las API (puntos finales *comandos*).

## Noticias
{: .num}

  > :bulb: Los comandos de tipo *info* no se crean al crear el vehículo. Se crean
de forma dinámica tras la activación del vehículo, en función de los datos recibidos de las API.

<table class="commandes">
	<thead>
		<tr>
<th style='min-width:150px'>Nombre</th>
<th>LogicalId</th>
<th>Punto final de la API</th>
<th>Subtipo</th>
<th>Valores/Unidad</th>
<th>Descripción</th>
</tr>
</thead>
	<tbody>

		<!-- -------- -->
<!-- GLOBALES -->
		<!-- -------- -->
		<tr>
<td class="subtitle" colspan="6">GLOBALES</td>
</tr>
		<tr>
<td rowspan="4">Disponibilidad</td>
<td rowspan="4">disponibilidad</td>
<td rowspan="4">accesibilidad</td>
<td rowspan="4">texto</td>
<td>«DISPONIBLE»</td>
<td>El vehículo está conectado</td>
</tr>
		<tr>
<td>«NO DISPONIBLE»</td>
<td>El vehículo está desconectado</td>
</tr>
		<tr>
<td>«SIN ESPECIFICAR»</td>
<td>Información no disponible</td>
</tr>
		<tr>
<td>«QUOTA_OUT»</td>
<td>Se ha alcanzado el límite de llamadas a la API</td>
</tr>
		<tr>
<td rowspan="5">motivo de la indisponibilidad</td>
<td rowspan="5">motivo de indisponibilidad</td>
<td rowspan="5">accesibilidad</td>
<td rowspan="5">texto</td>
<td>«NO_INTERNET»</td>
<td>Sin conexión a Internet</td>
</tr>
		<tr>
<td>«POWER_SAVING_MODE»</td>
<td>Vehículo en modo de espera</td>
</tr>
		<tr>
<td>«CAR_IN_USE»</td>
<td>Manual de uso del vehículo</td>
</tr>
		<tr>
<td>«SIN ESPECIFICAR»</td>
<td>Información no disponible</td>
</tr>
		<tr>
			<td>""</td>
<td>El vehículo está disponible</td>
</tr>
		<tr>
<td>cuentakilómetros</td>
<td>cuentakilómetros</td>
<td>cuentakilómetros</td>
<td>digital</td>
<td>Km</td>
<td>Kilometraje del vehículo</td>
</tr>
		<tr>
<td rowspan="12">servicio</td>
<td rowspan="12">servicio</td>
<td rowspan="12">diagnósticos</td>
<td rowspan="12">texto</td>
<td>"NO_WARNING"</td>
<td>No hay que realizar ninguna tarea de mantenimiento</td>
</tr>
		<tr>
<td>«REGULAR_MAINTENANCE_ALMOST_TIME_FOR_SERVICE»</td>
<td>El plazo para un servicio está a punto de agotarse</td>
</tr>
		<tr>
<td>"ENGINE_HOURS_ALMOST_TIME_FOR_SERVICE"</td>
<td>El tiempo de funcionamiento del motor antes de la puesta en servicio está a punto de agotarse</td>
</tr>
		<tr>
<td>«DISTANCIA RECORRIDA: TIEMPO PRÓXIMO AL DE MANTENIMIENTO»</td>
<td>El límite de kilometraje de un servicio se alcanzará pronto</td>
</tr>
		<tr>
<td>«REGULAR_MAINTENANCE_TIME_FOR_SERVICE»</td>
<td>Se ha alcanzado el plazo de prestación del servicio</td>
</tr>
		<tr>
<td>«ENGINE_HOURS_TIME_FOR_SERVICE»</td>
<td>Tiempo de funcionamiento del motor antes de la puesta en servicio transcurrido</td>
</tr>
		<tr>
<td>«DISTANCIA_RECORRIDA_TIEMPO_DE_SERVICIO»</td>
<td>Kilometraje para alcanzar un servicio</td>
</tr>
		<tr>
<td>«REGULAR_MAINTENANCE_OVERDUE_FOR_SERVICE»</td>
<td>Se ha superado el plazo de prestación del servicio</td>
</tr>
		<tr>
<td>«ENGINE_HOURS_OVERDUE_FOR_SERVICE»</td>
<td>Se ha superado el tiempo de funcionamiento del motor antes de la puesta en servicio</td>
</tr>
		<tr>
<td>«DISTANCIA RECORRIDA CON EL SERVICIO VENCIDO».</td>
<td>Kilometraje para un servicio caducado</td>
</tr>
		<tr>
<td>«UNKNOWN_WARNING»</td>
<td>Alerta desconocida</td>
</tr>
		<tr>
<td>«SIN ESPECIFICAR»</td>
<td>indeterminado</td>
</tr>
		<tr>
<td rowspan="5">Motivo de la visita</td>
<td rowspan="5">servicio Trigger</td>
<td rowspan="5">diagnósticos</td>
<td rowspan="5">texto</td>
<td>CALENDAR_TIME</td>
<td>Tiempo transcurrido desde el último servicio</td>
</tr>
		<tr>
<td>«A DISTANCIA»</td>
<td>Distancia recorrida desde la última revisión</td>
</tr>
		<tr>
<td>«ENGIME_HOURS»</td>
<td>Tiempo de funcionamiento del motor</td>
</tr>
		<tr>
<td>«SIN ESPECIFICAR»</td>
<td>Sin especificar</td>
</tr>
		<tr>
<td>«DESCONOCIDO»</td>
<td>Desconocido</td>
</tr>
		<tr>
<td>Horas de funcionamiento del motor antes de la revisión</td>
<td>motorHorasHastaServicio</td>
<td>diagnósticos</td>
<td>digital</td>
<td>Horario</td>
<td>Tiempo de funcionamiento del motor hasta la próxima revisión</td>
</tr>
		<tr>
<td>Distancia antes del servicio</td>
<td>distancia al servicio</td>
<td>diagnósticos</td>
<td>digital</td>
<td>Kilómetros</td>
<td>Distancia hasta la próxima parada</td>
</tr>
<td>Días antes de la prestación del servicio</td>
<td>timeToService</td>
<td>diagnósticos</td>
<td>digital</td>
<td>Días</td>
<td>Número de días con el servicio.<br>La API de volvocars devuelve un número de días o un número de meses.
El complemento convierte el número de meses en número de días. Por lo tanto, puede haber un error de 30 días.</td>
		<tr>
</tr>
	
		<!-- ------------ -->
<!-- LOCALIZACIÓN -->
		<!-- ------------ -->
		<tr>
<td class="subtitle" colspan="6">UBICACIÓN</td>
</tr>
		<tr>
<td>posición</td>
<td>posición</td>
<td>alquiler</td>
<td>coordenadas GPS</td>
<td>&lt;latitud&gt;,&lt;longitud&gt;</td>
<td>posición del vehículo</td>
</tr>
		<tr>
<td>a distancia &lt;nombre_sitio_1&gt;</td>
<td>distanceSite1</td>
			<td></td>
<td>digital</td>
<td>metro</td>
<td>Distancia entre el vehículo y el emplazamiento 1</td>
</tr>
		<tr>
<td rowspan="2">presencia &lt;nombre_sitio_1&gt;</td>
<td rowspan="2">presenceSite1</td>
			<td rowspan="2"></td>
<td rowspan="2">binario</td>
			<td>0</td>
<td>El vehículo no se encuentra en la ubicación 1</td>
</tr>
		<tr>
			<td>1</td>
<td>El vehículo se encuentra en la ubicación 1</td>
</tr>
		<tr>
<td>a distancia &lt;nombre_sitio_2&gt;</td>
<td>distanceSite2</td>
			<td></td>
<td>digital</td>
<td>metro</td>
<td>Distancia entre el vehículo y el emplazamiento 1</td>
</tr>
		<tr>
<td rowspan="2">presencia &lt;nombre_sitio_2&gt;</td>
<td rowspan="2">presenceSite2</td>
			<td rowspan="2"></td>
<td rowspan="2">binario</td>
			<td>0</td>
<td>El vehículo no se encuentra en la ubicación 2</td>
</tr>
		<tr>
			<td>1</td>
<td>El vehículo se encuentra en la parcela 2</td>
</tr>
	
		<!-- -------- -->
<!-- SISTEMAS DE APERTURA -->
		<!-- -------- -->
		<tr>
<td class="subtitle" colspan="6">VENTANAS Y PUERTAS</td>
</tr>
		<tr>
<td rowspan="3">Bloqueado</td>
<td rowspan="3">bloqueado</td>
<td rowspan="3">puertas</td>
<td rowspan="3">texto</td>
<td>BLOQUEADO</td>
<td>Bloqueo del vehículo</td>
</tr>
		<tr>
<td>DESBLOQUEADO</td>
<td>Desbloqueo del vehículo</td>
</tr>
		<tr>
<td>SIN ESPECIFICAR</td>
<td>Información no disponible</td>
</tr>
		<tr>
			<td rowspan="8">
estado de la puerta delantera izquierda<br>
estado de la puerta delantera derecha<br>
estado de la puerta trasera izquierda<br>
estado de la puerta trasera derecha<br>
estado de la cubierta <br>
estado del portón trasero<br>
estado de la trampilla<br>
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
puertas
</td>
			<td rowspan="12">
texto
</td>
<td rowspan="3">CERRADO</td>
<td rowspan="3">cerrado</td>
</tr>
		<tr>
</tr>
		<tr>
</tr>
		<tr>
<td rowspan="3">AJAR</td>
<td rowspan="3">entreabierto</td>
</tr>
		<tr>
</tr>
		<tr>
</tr>
		<tr>
<td rowspan="3">ABIERTO</td>
<td rowspan="3">abierto</td>
</tr>
		<tr>
</tr>
		<tr>
			<td rowspan="4">
estado de la luneta delantera izquierda<br>
estado de la luneta delantera derecha<br>
Estado de la luneta trasera izquierda <br>
Estado de la luneta trasera derecha <br>
estado del tejado<br>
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
<td rowspan="3">SIN ESPECIFICAR</td>
<td rowspan="3">Información no disponible</td>
</tr>
		<tr>
</tr>
		<tr>
</tr>
		<tr>
			<td rowspan="2">
puerta delantera izquierda abierta<br>
puerta delantera derecha abierta<br>
puerta trasera izquierda abierta<br>
puerta trasera derecha abierta<br>
ventanilla delantera izquierda abierta<br>
ventanilla delantera derecha abierta<br>
ventanilla trasera izquierda abierta<br>
ventanilla trasera derecha abierta<br>
capó abierto<br>
techo abierto<br>
portón trasero abierto<br>
trampilla abierta<br>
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
<td>no está abierto</td>
</tr>
		<tr>
			<td>1</td>
<td>abierto</td>
</tr>
		<tr>
			<td rowspan="2">
puerta delantera izquierda cerrada<br>
puerta delantera derecha cerrada<br>
puerta trasera izquierda cerrada<br>
puerta trasera derecha cerrada<br>
ventanilla delantera izquierda cerrada<br>
ventanilla delantera derecha cerrada<br>
ventanilla trasera izquierda cerrada<br>
ventanilla trasera derecha cerrada<br>
tapa cerrada<br>
techo cerrado<br>
portón trasero cerrado<br>
compuerta cerrada<br>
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
<td>no cerrado</td>
</tr>
		<tr>
			<td>1</td>
<td>abierto</td>
</tr>
		<tr>
<td rowspan="2">Puertas cerradas</td>
<td rowspan="2">allDoorsClosed</td>§
			<td rowspan="2"></td>
<td rowspan="2">binario</td>
			<td>0</td>
<td>una puerta, el capó o el maletero no están cerrados</td>
</tr>
		<tr>
			<td>1</td>
<td>Todas las puertas, así como el capó y el maletero, están cerrados</td>
</tr>
		<tr>
<td rowspan="2">Ventanas cerradas</td>
<td rowspan="2">allWinsClosed</td>§
			<td rowspan="2"></td>
<td rowspan="2">binario</td>
			<td>0</td>
<td>Hay una ventana o el tejado que no está cerrado</td>
</tr>
		<tr>
			<td>1</td>
<td>Todas las ventanas y el tejado están cerrados</td>
</tr>
	
		<!-- ---------------- -->
<!-- Motor térmico -->
		<!-- ---------------- -->
		<tr>
<td class="subtitle" colspan="6">MOTOR TÉRMICO</td>
</tr>
	
		<tr>
<td rowspan="2">motor en funcionamiento</td>
<td rowspan="2">engineON</td>
<td rowspan="2">estado del motor</td>
<td rowspan="2">binario</td>
			<td>0</td>
<td>motor parado</td>
</tr>
		<tr>
			<td>1</td>
<td>motor en marcha</td>
</tr>
		<tr>
<td>consumo de combustible</td>
<td>consoFuel</td>
<td>estadísticas</td>
<td>digital</td>
<td>l/100 km</td>
<td>consumo medio calculado por el vehículo</td>
</tr>
		<tr>
<td>consumo de combustible (trayecto)</td>
<td>consoFuelTrip</td>
<td>estadísticas</td>
<td>digital</td>
<td>l/100 km</td>
<td>consumo medio desde el inicio del recorrido automático</td>
</tr>
		<tr>
<td>combustible</td>
<td>cantidad de combustible</td>
<td>gasóleo</td>
<td>digital</td>
<td>l</td>
<td>Cantidad de combustible restante</td>
</tr>
		<tr>
<td>autonomía térmica</td>
<td>fuelAutonomy</td>
<td>estadísticas</td>
<td>digital</td>
<td>Km</td>
<td>Autonomía con el combustible restante</td>
</tr>
		<tr>
<td rowspan="2">Baja autonomía de combustible</td>
<td rowspan="2">al_fuelAutonomy</td>
			<td rowspan="2"/>
<td rowspan="2">binario</td>
			<td>0</td>
<td>Autonomía suficiente de combustible</td>
</tr>
		<tr>
			<td>1</td>
<td>Baja autonomía de combustible</td>
</tr>
	
<!-- ACEITE -->
		<tr>
<td rowspan="5">nivel de aceite</td>
<td rowspan="5">nivel de aceite</td>
<td rowspan="5">diagnóstico del motor</td>
<td rowspan="5">texto</td>
<td>«SIN ESPECIFICAR»</td>
<td>Información no disponible</td>
</tr>
		<tr>
<td>"NO_WARNING"</td>
<td>Nivel normal</td>
</tr>
		<tr>
<td>«SERVICIO_NECESARIO»</td>
<td>Requiere un servicio</td>
</tr>
		<tr>
<td>«TOO_LOW»</td>
<td>Nivel bajo</td>
</tr>
		<tr>
<td>«TOO_HIGH»</td>
<td>Nivel alto</td>
</tr>
		<tr>
<td rowspan='2'>alerta de aceite</td>
<td rowspan='2'>al_oil</td>
			<td rowspan='2'></td>
<td rowspan='2'>binario</td>
			<td>0</td>
<td>El nivel de aceite es normal</td>
</tr>
		<tr>
			<td>1</td>
			<td>Alerte (voir la commande <i>oil_level</i> pour plus de détails)</td>
</tr>
	
<!-- REFRIGERANTE -->
		<tr>
<td rowspan="3">nivel del líquido refrigerante</td>
<td rowspan="3">nivel de refrigerante</td>
<td rowspan="3">diagnóstico del motor</td>
<td rowspan="3">texto</td>
<td>«SIN ESPECIFICAR»</td>
<td>Información no disponible</td>
</tr>
		<tr>
<td>"NO_WARNING"</td>
<td>Nivel normal</td>
</tr>
		<tr>
<td>«TOO_LOW»</td>
<td>Nivel bajo</td>
</tr>
		<tr>
<td rowspan='2'>alerta de líquido refrigerante</td>
<td rowspan='2'>al_coolant</td>
			<td rowspan='2'></td>
<td rowspan='2'>binario</td>
			<td>0</td>
<td>El nivel es normal</td>
</tr>
		<tr>
			<td>1</td>
			<td>Alerte (voir la commande <i>coolant_level</i> pour plus de détails)</td>
</tr>
	
		<!-- ----------------- -->
<!-- Motor eléctrico -->
		<!-- ----------------- -->
		<tr>
<td class="subtitle" colspan="6">MOTOR ELÉCTRICO</td>
</tr>
		<tr>
<td>consumo eléctrico</td>
<td>consoElectric</td>
<td>estadísticas</td>
<td>digital</td>
<td>kW/100 km</td>
<td>Consumo medio calculado por el vehículo</td>
</tr>
		<tr>
<td>Autonomía eléctrica</td>
<td>electricAutonomy</td>
<td>estadísticas</td>
<td>digital</td>
<td>Km</td>
<td>Autonomía con la carga restante</td>
</tr>
		<tr>
<td rowspan="2">Baja autonomía eléctrica</td>
<td rowspan="2">al_electricAutonomy</td>
			<td rowspan="2"/>
<td rowspan="2">binario</td>
			<td>0</td>
<td>Autonomía eléctrica suficiente</td>
</tr>
		<tr>
			<td>1</td>
<td>Baja autonomía eléctrica</td>
</tr>
		<tr>
<td>nivel de carga de la batería</td>
<td>nivel de batería</td>
<td>estado_de_recarga</td>
<td>digital</td>
			<td>%</td>
<td>Porcentaje de carga de la batería</td>
</tr>
		<tr>
<td rowspan="6">Estado de la carga</td>
<td rowspan="6">estado de carga</td>
<td rowspan="6">estado_de_recarga</td>
<td rowspan="6">texto</td>
<td>«CHARGING_SYSTEM_CHARGING»</td>
<td>Cargando...</td>
			<td></td>
</tr>
		<tr>
<td>«CHARGING_SYSTEM_IDLE»</td>
<td>Sistema de recarga en espera</td>
</tr>
		<tr>
<td>«CHARGING_SYSTEM_DONE»</td>
<td>Carga completada</td>
</tr>
		<tr>
<td>«CHARGING_SYSTEM_FAULT»</td>
<td>Error en el sistema de recarga</td>
</tr>
		<tr>
<td>«CHARGING_SYSTEM_SCHEDULED»</td>
<td>Recarga programada</td>
</tr>
		<tr>
<td>«CHARGING_SYSTEM_UNSPECIFIED»</td>
<td>Estado indeterminado</td>
</tr>
		<tr>
<td>Tiempo de carga restante</td>
<td>tiempo restante de carga</td>
<td>estado_de_recarga</td>
<td>digital</td>
<td>minutos</td>
<td>Tiempo estimado hasta que termine la recarga</td>
</tr>
		<tr>
<td>Hora de finalización de la carga</td>
<td>hora de finalización de la carga</td>
			<td></td>
<td>texto</td>
<td>dd hh:mm</td>
<td>Hora prevista de finalización de la carga</td>
</tr>
		<tr>
<td rowspan="5">Estado del enchufe</td>
<td rowspan="5">estado del conector</td>
<td rowspan="5">estado_de_recarga</td>
<td rowspan="5">texto</td>
<td>«CONNECTION_STATUS_CONNECTED_AC»</td>
<td>Conectada a una toma de corriente de CA</td>
</tr>
		<tr>
<td>«CONNECTION_STATUS_CONNECTED_DC»</td>
<td>Conectada a un terminal de corriente continua</td>
</tr>
		<tr>
<td>«CONNECTION_STATUS_DISCONNECTED»</td>
<td>Desconectada</td>
</tr>
		<tr>
<td>«CONNECTION_STATUS_FAULT»</td>
<td>Un malentendido</td>
</tr>
		<tr>
<td>«CONNECTION_STATUS_UNSPECIFIED»</td>
<td>Estado indeterminado</td>
</tr>
	
		<!-- ------ -->
<!-- LAVADORA -->
		<!-- ------ -->
		<tr>
<td class="subtitle" colspan="6">LIMPIAVENTANAS</td>
</tr>
		<tbody>
			<tr>
<td rowspan="3">Nivel de limpieza de cristales</td>
<td rowspan="3">nivel de líquido de la lavadora</td>
<td rowspan="3">diagnósticos</td>
<td rowspan="3">texto</td>
<td>«SIN ESPECIFICAR»</td>
<td>Información no disponible</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Nivel normal</td>
</tr>
			<tr>
<td>«TOO_LOW»</td>
<td>Nivel bajo</td>
</tr>
			<tr>
<td rowspan='2'>alerta de limpiacristales</td>
<td rowspan='2'>al_washerFluid</td>
<td rowspan='2'>binario</td>
				<td>0</td>
<td>El nivel es normal</td>
</tr>
			<tr>
				<td>1</td>
				<td>Alerte (voir la commande <i>washer_fluid_level</i> pour plus de détails)</td>
</tr>
		
			<!-- ------ -->
<!-- BRAKE -->
			<!-- ------ -->
			<tr>
<td class="subtitle" colspan="6">LÍQUIDO DE FRENOS</td>
</tr>
</tbody>
			<tr>
<td rowspan="3">Nivel del líquido de frenos</td>
<td rowspan="3">Nivel de líquido de frenos</td>
<td rowspan="3">frenos</td>
<td rowspan="3">texto</td>
<td>«SIN ESPECIFICAR»</td>
<td>Información no disponible</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Nivel normal</td>
</tr>
			<tr>
<td>«TOO_LOW»</td>
<td>Nivel bajo</td>
</tr>
			<tr>
<td rowspan='2'>alerta de líquido de frenos</td>
<td rowspan='2'>al_líquido_de_frenos</td>
<td rowspan='2'>binario</td>
				<td>0</td>
<td>El nivel es normal</td>
</tr>
			<tr>
				<td>1</td>
				<td>Alerte (voir la commande <i>brake_fluid_fluid_level</i> pour plus de détails)</td>
</tr>
		
			<!-- ---- -->
<!-- TYRE -->
			<!-- ---- -->
			<tr>
<td class="subtitle" colspan="6">PRESIÓN DE LOS NEUMÁTICOS</td>
</tr>
			<tr>
				<td rowspan="5">
neumático delantero izquierdo<br>
neumático delantero derecho<br>
neumático trasero izquierdo<br>
neumático trasero derecho
</td>
				<td rowspan="5">
tyreFl<br>
tyreFr<br>
tyreRl<br>
tyreRr
</td>
<td rowspan="5">neumático</td>
<td rowspan="5">texto</td>
<td>«SIN ESPECIFICAR»</td>
<td>Información no disponible</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Presión normal</td>
</tr>
			<tr>
<td>«VERY_LOW_PRESSURE»</td>
<td>Presión muy baja</td>
</tr>
			<tr>
<td>«LOW_PRESSURE»</td>
<td>Presión baja</td>
</tr>
			<tr>
<td>«HIGH_PRESSURE»</td>
<td>Presión elevada</td>
</tr>
			<tr>
<td rowspan='2'>alerta de neumáticos</td>
<td rowspan='2'>al_tyre</td>
				<td rowspan="2"></td>
<td rowspan='2'>binario</td>
				<td>0</td>
<td>Las presiones son normales</td>
</tr>
			<tr>
				<td>1</td>
				<td>Alerte (voir les commandes <i>tyre_*</i> pour plus de détails)</td>
</tr>
		
			<!-- ------ -->
<!-- LUCES -->
			<!-- ------ -->
			<tr>
<td class="subtitle" colspan="6">ILUMINACIÓN</td>
</tr>
			<tr>
				<td rowspan="3">
luz de freno izquierda<br>
luz de freno derecha<br>
luz de freno central<br>
luz diurna izquierda<br>
luz diurna directa<br>
luces antiniebla delanteras<br>
luces antiniebla traseras<br>
luces de emergencia<br>
luz de giro a la izquierda<br>
luz de carretera<br>
luz de cruce izquierda<br>
luz de cruce derecha<br>
luz de posición delantera izquierda<br>
luz de posición delantera derecha<br>
luz de posición trasera izquierda<br>
luz de posición trasera derecha<br>
placa de fuego<br>
El fuego retrocede<br>
luces laterales<br>
luz intermitente delantera izquierda<br>
intermitente delantero derecho<br>
intermitente trasero izquierdo<br>
luz intermitente trasera derecha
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
<td rowspan="3">advertencias</td>
<td rowspan="3">texto</td>
<td>«SIN ESPECIFICAR»</td>
<td>Información no disponible</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Sin fallos</td>
</tr>
			<tr>
<td>«FALLO»</td>
<td>Defecto</td>
</tr>
			<tr>
<td rowspan="2">alerta de lámparas</td>
<td rowspan="2">al_light</td>
				<td rowspan="2"></td>
<td rowspan="2">binario</td>
				<td>0</td>
<td>No hay ninguna lámpara estropeada</td>
</tr>
			<tr>
				<td>1</td>
<td>Por defecto (consulta los mandos de las luces para obtener más detalles)</td>
</tr>

			<!-- ------ -->
<!-- PLUGIN -->
			<!-- ------ -->
			<tr>
<td class="subtitle" colspan="6">PLUGIN</td>
</tr>
			<tr>
<td>mensajes para wigget</td>
<td>msg2wigget</td>
				<td></td>
<td>texto</td>
<td>json</td>
<td>Mensajes sobre el funcionamiento del widget del panel</td>
</tr>
</tbody>
</table>

# Los puntos finales de las API de Volvocars
{: .num}

Este complemento utiliza tres API de VolvoCars. Cada una de estas API da acceso a puntos finales que proporcionan, cada uno de ellos, un
conjunto de datos. Las tablas de acciones y de información anteriores indican qué punto final proporciona
la información asociada a cada uno de los comandos «info» o «acción» del complemento.

Volvo limita el número de accesos diarios a las API a 10 000 por clave VCC-API. Para respetar este límite y, al mismo tiempo,
Para disponer de información actualizada sin demasiada demora, el complemento no accede a todos los puntos finales con la misma frecuencia.
La posición del vehículo, por ejemplo, se actualiza cada minuto para permitir cierta capacidad de respuesta cuando
El vehículo llega a casa, mientras que el nivel del líquido de frenos solo se comprueba cada 60 minutos.

## Los dispositivos finales
{: .num}

<table class="endpoint">
	<thead>
		<tr>
<th rowspan=2>API</th>
<th rowspan=2>punto final</th>
<th rowspan=2>frecuencia</th>
<th colspan=3 style="text-align:center">Número de llamadas diarias</th>
</tr>
<th>cualquier vehículo</th>
<th>motor térmico</th>
<th>motor eléctrico</th>
		<tr>
</tr>
</thead>
	<tbody>
		<tr>
<td rowspan=15>Vehículo conectado</td>
<td>frenos</td>
<td>60 min.</td>
			<td>24</td>
</tr>
		<tr>
<td>accesibilidad de control</td>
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
<td>diagnósticos</td>
<td>10 min.</td>
			<td>144</td>
</tr>
		<tr>
<td>puertas</td>
<td>2 min.</td>
			<td>720</td>
</tr>
		<tr>
<td>motor</td>
<td>15 min.</td>
			<td></td>
			<td>96</td>
</tr>
		<tr>
<td>estado del motor</td>
<td>5 min.</td>
			<td></td>
			<td>288</td>
</tr>
		<tr>
<td>gasóleo</td>
<td>30 min.</td>
			<td></td>
			<td>48</td>
</tr>
		<tr>
<td>cuentakilómetros</td>
<td>15 min.</td>
			<td>96</td>
</tr>
		<tr>
<td>estadísticas</td>
<td>10 min.</td>
			<td>144</td>
</tr>
		<tr>
<td>neumáticos</td>
<td>30 min.</td>
			<td>48</td>
</tr>
		<tr>
			<td>vehicles<sup>1</sup></td>
			<td>0</td>
</tr>
		<tr>
<td>advertencias</td>
<td>30 min.</td>
			<td>48</td>
</tr>
		<tr>
<td>Windows</td>
<td>2 min.</td>
			<td>720</td>
</tr>
		<tr>
<td>Alquiler</td>
<td>alquiler</td>
<td>1 min.</td>
			<td>1'440</td>
</tr>
		<tr>
<td>Energía</td>
<td>estado de recarga</td>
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
<sup>1</sup> Punto final al que se accede al sincronizar una cuenta.

Así pues, hay:
+ 4104 llamadas al día por un vehículo de combustión.
+ 3.960 llamadas al día para un vehículo eléctrico.
+ 4392 llamadas al día para un vehículo híbrido.

A esto hay que añadir las llamadas que se realizan al enviar un pedido, al actualizar la página o al sincronizar los vehículos asociados a una cuenta.

