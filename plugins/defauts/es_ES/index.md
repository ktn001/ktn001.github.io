---
layout : default
pluginId : defauts
lang: es_ES

img01: 01_config_plugin.png
img02: 02_config_surveillance.png
img03: 03_config_consigne.png
img04: 04_historique.png
img05: 05_config_histo.png
img06: 06_defauts_initial.png
img07: 07_defauts_initial_bw.png
img08: 08_defauts_premier_defaut.png
img09: 09_defauts_premier_defaut_bw.png
img10: 10_defauts_acquitte.png
img11: 11_defauts_acquitte_bw.png
img12: 12_defauts_deuxieme_defaut.png
img13: 13_defauts_deuxieme_defaut_bw.png
img14: 14_defauts_plus_de_defaut_pas_acquitte.png
img15: 15_defauts_plus_de_defaut_pas_acquitte_bw.png
---
{% include init_vars %}

# Complemento «{{pluginLabel}}» para Jeedom.
El complemento **{{pluginLabel}}** permite detectar fallos comprobando la coherencia entre un estado y una lectura.

# Algunos ejemplos:
{: .num}

- Una lámpara está encendida pero no consume energía (bombilla defectuosa o señal de retorno errónea).
- Una lámpara apagada, pero con un consumo superior a 1 vatio (fallo en la señal de retorno).
- La bomba está encendida, pero no sale agua.

El complemento también puede notificar fallos cuando el valor de una medición se desvía demasiado de un valor de referencia.

# Configuración del complemento
{: .num}

El complemento no requiere ninguna configuración, solo hay que activarlo.

{% include image.html img=page.img01 %}

# Los equipos
{: .num}

Un dispositivo **{{pluginLabel}}** permite supervisar la coherencia de varias combinaciones de estado y valor. Información
indica, para cada uno de estos controles, si la situación actual es coherente o no.

Además, se activa una notificación **por error** cuando un sistema de supervisión detecta una inconsistencia. Esta notificación permanece activa
hasta que se resuelva, aunque desaparezca la incoherencia.

## Creación
{: .num}

Los dispositivos **{{pluginLabel}}** se crean en la página del complemento, a la que se puede acceder a través del menú
`plugins`==> `Monitorización` ==> `{{pluginLabel}}`.
El equipo se configura mediante tres mandos:
+ Un comando **por defecto**, de tipo informativo, que indica si se ha detectado o se ha detectado alguna inconsistencia por parte de uno de los sistemas de supervisión del equipo.
+ Un comando **Confirmación**, de tipo acción, para confirmar los fallos detectados.
+ Un comando **histórico**, de tipo informativo, que permite visualizar las últimas anomalías detectadas.

## Configuración
{: .num}

### Equipos
{: .num}

Además de las configuraciones habituales, el equipo dispone de dos parámetros que permiten definir el funcionamiento de la **confirmación automática**:
* **Autocompensación**\
indica si los fallos deben confirmarse automáticamente o no.
* **Plazos** *(visible solo si la confirmación automática está activada)*\
Los plazos de espera

### Comprobaciones de coherencia
{: .num}

El panel «Supervisiones» permite gestionar las supervisiones del equipo. El botón «Añadir una supervisión» añade una supervisión de coherencia al equipo.

#### Las comprobaciones de coherencia tienen varios parámetros:
{: .num}

{% include image.html img=page.img02 %}
* ***Nombre:*** Nombre de la supervisión.
* ***Estado:*** Información binaria que hay que vigilar.
* ***Medida:*** Información digital que hay que vigilar.
* ***Límite:*** Valor que debe alcanzar la medición cuando el estado es 1 (se produce una incoherencia si no se alcanza este valor. También se produce una incoherencia si se alcanza este valor cuando el estado es 0).
* ***Retardo:*** Plazos para alcanzar el límite tras un cambio de estado.
* ***Invertir:*** Inversión de la supervisión. El valor debe ser superior al límite cuando el estado es 0.
* ***En:*** Vigilancia activa cuando el estado es 1.
* ***Excluye:*** Vigilancia activa cuando el estado es 0.
* ***Mostrar:*** Visualización de la información.
* ***Visualización invertida:*** Inversión del valor en la pantalla (permite mostrar un icono verde si todo va bien y uno rojo en caso de fallo).
* ***Historial:*** Registro del historial de la información.

### Supervisión de valores de consigna
{: .num}

{% include image.html img=page.img03 %}
* ***Nombre:*** Nombre de la supervisión.
* ***Estado:*** Información binaria utilizada para controlar el funcionamiento de la vigilancia.
* ***Medida:*** Información digital; se señalará un fallo si el valor de esta medida se aleja demasiado del valor de consigna.
* ***Instrucciones:*** Información digital, valor que debe alcanzar la vivienda.
* ***Límite:*** Se notifica un fallo si el valor absoluto de la diferencia entre el valor de referencia y la lectura es superior a este límite.
* ***Tempo de inspiración:*** Periodo, en segundos, durante el cual se desactiva la supervisión tras un cambio de ***estado***.
* ***En:*** La supervisión se activa cuando el ***estado*** es 1, si esta opción está activada.
* ***Fuera de casa:*** La vigilancia se activa cuando el ***estado*** es 0, si esta opción está activada.
* ***Historial:*** Registro del historial de la información.

### Un poco de historia
{: .num}

{% include image.html img=page.img04 %}

El comando *histórico* y su widget permiten ver los cinco últimos fallos que se han producido. El número de eventos que aparecen en la lista se puede configurar.

Se puede configurar el periodo de retención de los eventos que aparecen en la lista. Los eventos que se hayan producido antes de que finalice dicho periodo se eliminan de la lista. Así, los eventos que se hayan producido hace más de dos días se eliminan de la lista si el periodo de retención es de dos días.

#### El historial tiene varios parámetros:
{: .num}

{% include image.html img=page.img05 %}

* ***Nombre:*** Nombre del historial.
* ***Tamaño:***  Número de entradas del historial que se muestran en el widget (5 como máximo)
* ***Retención:*** Tiempo durante el cual se conserva una entrada en el historial. Este tiempo puede expresarse en minutos, horas o días.
* ***Formato de fecha:*** Formato de la fecha en el historial.\
Son compatibles los siguientes formatos (solicita la incorporación de otros formatos a través del foro de Jeedom):

| formato | ejemplo |
    | ------ | ------- |
| dd-mm HH:MM:SS | 02-06 17:35:40 |
| dd/mm HH:MM:SS | 02/06 17:35:40 |
| dd/mm/aa HH:MM:SS | 02/06/21 17:35:40 |
| dd mmm aaaa HH:MM:SS | 2 de junio de 2021 17:35:40 |

* ***Mostrar:*** Indica si el widget debe mostrarse o no.

# Ejemplos
{: .num}

<table>
  <thead>
    <tr>
<th style="text-align: left">Paso</th>
<th style="text-align: center">Widget del equipo (color)</th>
<th style="text-align: center">Widget del equipo (negro/blanco)</th>
<th style="text-align: left">Observaciones</th>
</tr>
</thead>
  <tbody>
    <tr>
<td>Situación inicial:</td>
<td style="text-align:center;">{% include image.html img=page.img06 %}</td>
<td style="text-align:center;">{% include image.html img=page.img07 %}</td>
<td>No hay fallos; los sistemas de vigilancia funcionan con normalidad.</td>
</tr>
    <tr>
      <td>1<sup>ière</sup>surveillance en en état anormal</td>
<td style="text-align:center;">{% include image.html img=page.img08 %}</td>
<td style="text-align:center;">{% include image.html img=page.img09 %}</td>
<td>El icono de fallo indica que se ha producido una anomalía que no se ha resuelto.</td>
</tr>
    <tr>
      <td>1<sup>ière</sup>Acquittement du défaut</td>
<td style="text-align:center;">{% include image.html img=page.img10 %}</td>
<td style="text-align:center;">{% include image.html img=page.img11 %}</td>
<td>El fallo se ha resuelto haciendo clic en el icono (o mediante la resolución automática). El icono de fallo indica que la anomalía sigue presente.</td>
</tr>
    <tr>
      <td>2<sup>ième</sup> anomalie</td>
<td style="text-align:center;">{% include image.html img=page.img12 %}</td>
<td style="text-align:center;">{% include image.html img=page.img13 %}</td>
<td>El icono de fallo indica que hay una nueva anomalía</td>
</tr>
    <tr>
<td>Desaparición de las anomalías</td>
<td style="text-align:center;">{% include image.html img=page.img14 %}</td>
<td style="text-align:center;">{% include image.html img=page.img15 %}</td>
<td>El icono de fallo indica que se ha producido al menos una anomalía que no se ha resuelto.</td>
</tr>
    <tr>
<td>Desaparición de las anomalías</td>
<td style="text-align:center;">{% include image.html img=page.img06 %}</td>
<td style="text-align:center;">{% include image.html img=page.img07 %}</td>
<td>El icono de fallo indica que se ha producido al menos una anomalía que no se ha resuelto.</td>
</tr>
</tbody>
</table>
