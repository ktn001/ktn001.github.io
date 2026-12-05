---
layout : default
pluginId : volvocars
plugin : Volvo
lang: pt_PT

creatorInfos: "Informações sobre o autor"
cv_scopes: "API para veículos conectados"
e_scopes: "API de energia"
ed_scopes: "API do Energy Device"
l_scopes: "API de aluguer"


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
# Plugin «volvocars» para o Jeedom

O plugin **volvocars** permite que o Jeedom interaja com o seu veículo Volvo utilizando
as APIs da Volvocars.

Obrigado ao @Xav-74. Inspirei-me bastante no seu plugin **My BMW** para o widget e o painel.

# Requisitos prévios
{: .num}
Desde a versão de dezembro de 2026, o plugin utiliza o protocolo seguro OAuth para se autenticar
nos servidores da Volvo Cars. Para que o processo de associação da sua conta seja bem-sucedido e
Para que a Volvo possa validar a resposta de autenticação, **o seu servidor Jeedom tem de estar obrigatoriamente
acessível a partir do exterior via HTTPS** (através dos DNS do Jeedom ou de um nome de domínio personalizado com
(certificado SSL válido).

  > :warning: O acesso exclusivamente local não permite concluir a autenticação.

## Definição do URI de redirecionamento
{: .num}

Como poderá ver mais abaixo, terá de indicar um URI de redirecionamento ao configurar
a autenticação no site da Volvocars. Durante o processo de autenticação, o plugin deverá
fornecer um URI de redirecionamento que deverá ser estritamente idêntico ao que foi indicado em
volvocars.

Esta URI deve estar no formato \
`https://<Nome.DNS.externo.jedoom>/plugins/volvocars/core/php/oauth.php`

Para garantir que o URI indicado durante a preparação no volvocars é idêntico ao URI que
que será enviada pelo plugin consiste em começar por instalar o plugin a partir do Jeedom Market, para
ativá-la e, em seguida, abrir a sua página de configuração.

{% include image.html img=page.img19 %}

pode clicar no ícone ![magic](https://api.iconify.design/fa-solid/magic.svg) para
preencha o campo «Redirect URI» com o valor que será enviado pelo plugin.

Guarde e, em seguida, clique no ícone ![copy](https://api.iconify.design/fa-solid/copy.svg) para
Copie o URI para a área de transferência. Poderá então colar esse URI na barra de endereços do
navegador e verifique se chega a uma página em branco com o texto **TESTE OK**.

Se não for esse o caso, corrija o URI na página de configuração do plugin e volte a tentar
teste.

>:bulb: Não vale a pena avançar mais enquanto o URI de redirecionamento não funcionar!


# Registo da sua instância no portal Volvo Cars Developer
{: .num}
A sua instância do plugin tem de estar registada no site developer.volvocars.com para que
para que seja possível conceder-lhe acesso aos dados do seu veículo.

  > :bulb: Se estiver a atualizar a partir de uma versão anterior a dezembro de 2026 e estiver a utilizar uma
  > aplicação não publicada; pode avançar diretamente para [Publicação de
  > a aplicação](#publicationapplication).<br>
  > Poderá, em seguida, editar as suas contas existentes.

## Criação de uma conta *developer*
{: .num}

1. Aceda à página [https://developer.volvocars.com/](https://developer.volvocars.com/){:target="_blank"}
1. Clique em **Inscrever-se**

{% include image.html img=page.img01 %}
1. Selecione a conta que será utilizada para iniciar sessão no developper.volvocars:

{% include image.html img=page.img02 %}
1. Introduza o seu nome de utilizador/palavra-passe para o site selecionado no ponto anterior

{% include image.html img=page.img03 %}

## Criação de uma aplicação API
{: .num}

1. Clique no seu nome de utilizador e, em seguida, em **As suas aplicações API**

{% include image.html img=page.img04 %}
1. Introduza um nome para a aplicação que vai criar e, em seguida, clique em **Criar**. Se tiver
No caso de várias instâncias do Jeedom, é aconselhável criar uma aplicação para cada instância em
em que o plug-in será instalado:

{% include image.html img=page.img05 %}
1. A sua nova aplicação foi criada com um par de chaves API VCC. Poderá voltar a
Volte a esta página mais tarde para obter a sua chave.

{% include image.html img=page.img06 %}

## Publicação da aplicação
{: .num}

1. Clique em **Publicar**

{% include image.html img=page.img07 %}

1. Introduza os seus dados pessoais nos campos de **{{page.creatorInfos}}**

   > :bulb: para *URL dos Termos e Condições*, introduza\
https://\<o seu Jeedom\>/plugins/volvocars/core/php/conditions.php

{% include image.html img=page.img08 %}

1. Selecione todos os âmbitos de
   + {{page.cv_scopes}}
   + {{page.e_scopes}}
   + {{page.l_scopes}}

{% include image.html img=page.img09 %}

1. Introduza o URL de redirecionamento

   > :bulb: Deve ser `https://<o seu Jeedom>/plugins/volvocars/core/php/oauth.php`\
\<o seu Jeedom\>: Nome DNS externo do seu Jeedom.

{% include image.html img=page.img10 %}
  
1. Introduza as informações públicas (provavelmente será o único público)
   
   > :bulb: para *URL dos termos e condições*, introduza\
`https://<o seu Jeedom>/plugins/volvocars/core/php/conditions.php`

{% include image.html img=page.img11 %}

1. Clique em *Ver resumo*

{% include image.html img=page.img12 %}

1. Clique em *Submit*

{% include image.html img=page.img13 %}

1. Copie o **ID do cliente** e o **Segredo do cliente**. Vai precisar destas informações para
configurar a conta no plugin.

   > :warning: Já não terá acesso a estas informações. Se as perder, terá de criar uma
nova aplicação.

{% include image.html img=page.img14 %}

1. Clique em *Fechar*

# Instalação do plugin
{: .num}

O plugin instala-se normalmente a partir da loja do Jeedom. Depois de o instalar, é necessário
Ativar e configurar o acesso às APIs da Volvocars.

## Configuração do plugin
{: .num}

{% include image.html img=page.img15 %}

**API**
: Configurações para o acesso do plugin às APIs
   + ***Chave VCC-API***
: Uma das duas chaves **VCC API key**, qualquer uma delas, da aplicação API criada anteriormente.

   + ***ID do cliente***
: O **ID do cliente** obtido aquando da publicação da aplicação API.

   + ***Cliente Secreto***
: O **Cliente Secreto** obtido aquando da publicação da aplicação API.

**Painel de controlo**
: \
   + ***Utilizar o widget do plugin***
: O widget a utilizar no painel de controlo

**Comandos**
: \
   + ***As aberturas***
: É criado, por predefinição, um comando para cada elemento de abertura (porta, janela, etc.). Os valores destes
os comandos são cadeias de caracteres ('OPEN, CLOSED,...).
: Se for selecionada a opção «aberto» ou «fechado», serão também criados comandos binários.
>:bulb: Não serão criados comandos para os veículos existentes. Depois de ativar e
Depois de guardar estas opções, deve clicar no botão «Criar os comandos em falta»
no separador «Comandos» de cada veículo.

# As contas
{: .num}

Aceda à página do plugin.

{% include image.html img=page.img16 %}

Clique em *Adicionar*. Em seguida, introduza o nome da conta e guarde.

{% include image.html img=page.img17 %}

Agora já pode associar a sua conta diretamente a partir do plugin, seguindo estes passos:

1. Clique no botão «Ligar a conta ao seu Volvo ID».
1. Será aberta automaticamente uma nova aba no seu navegador com a página de início de sessão da Volvo
ID.
1. Introduza os seus dados de acesso (endereço de e-mail e palavra-passe) para iniciar sessão. (esta etapa pode
será automaticamente ignorada se já tiver uma sessão ativa em www.volvocars.com).
>:bulb: Não se esqueça de clicar em «lembrar-me». Caso contrário, a conta perderá a ligação ao
>cerca de 30 minutos.
1. Em seguida, confirme as autorizações (âmbitos) que permitem ao plugin aceder aos dados necessários.
1. Assim que o procedimento estiver concluído, o separador do navegador irá fechar-se automaticamente e a sua conta
será associado (pode clicar em «Atualizar» para confirmar).

{% include image.html img=page.img18 %}

# Os veículos
{: .num}

Os dispositivos Jeedom para os veículos associados a uma conta são criados automaticamente (ou configurados
(atualizado) durante a sincronização da conta

## Sincronização de uma conta (criação de veículos)
{: .num}

+ Clique no botão **Sincronização**
+ Selecionar a conta a sincronizar
+ O novo veículo é adicionado à lista de veículos

  > :bulb: Em alguns casos, o site fornecedor da imagem pode bloquear os acessos efetuados por um script.
Nesse caso, o logótipo da Volvo será exibido no lugar da imagem do veículo. A imagem do veículo deverá
deve ser carregada manualmente a partir da página de configuração do veículo.

{% include image.html img="with_car.png" %}

## Configuração do veículo
{: .num}

{% include image.html img="configuration_vehicle.png" %}

+ **Parâmetros gerais**

Estas configurações são as configurações padrão dos equipamentos Jeedom. Não serão detalhadas aqui.

+ **Parâmetros do veículo**

Estes parâmetros são preenchidos automaticamente durante a sincronização da conta. A edição destes parâmetros está desativada por predefinição, uma vez que não devem ser alterados pelos utilizadores.

Se necessário, é possível ativar a edição destes parâmetros clicando no botão «Editar»

+ **Parâmetros de alertas**

   + *Autonomia elétrica*\
O valor do comando `al_electricAutonomy` passa a **1** quando a autonomia elétrica é inferior
até este limite.

   + *Autossuficiência térmica*\
O valor da ordem `al_fuelAutonomy` passa para **1** quando a autonomia do motor térmico é inferior
até este limite.

+ **Parâmetros de localização**

É possível configurar as coordenadas GPS de dois locais. Serão criados dois comandos para cada um desses locais:
  + `distanceSite#`: Distância entre o local e o veículo
  + `presenceSite#`: valor binário que indica se está no local

Os parâmetros:
  + *Nome*\
Se um site for renomeado, os dois comandos associados também serão renomeados se os seus nomes contiverem o nome antigo
nome do site
  + *Coordenadas GPS*\
As coordenadas GPS do local
  + *Distância máxima (em m)*\
Distância máxima (em metros) entre o veículo e o local para que o veículo seja considerado presente no local.
  + *Obter coordenadas GPS*\
Dois botões que permitem introduzir automaticamente as coordenadas GPS do local:
       + `Jeedom`: Recuperar as coordenadas GPS do Jeedom que foram introduzidas na configuração do Jeedom.
       + `Veículo`: Obtém a posição atual do veículo

+ **Descrição**

Informação livre

+ **Imagem**

Imagem do veículo que será utilizada no painel. Se não for possível recuperar a imagem do veículo durante
No que diz respeito à sincronização da conta, esta será substituída por um logótipo da Volvo e por um botão «Recuperar uma imagem»
do veículo` (ver mais abaixo o procedimento para a recuperação manual da imagem).

+ **Dados brutos**

Este botão abre uma janela pop-up com os dados tal como são fornecidos pelas API. Estas informações podem
poderem ser úteis para análise em caso de problema.

# Recuperação manual da imagem
{: .num}

+ Se não for possível carregar a imagem do veículo, são apresentados o logótipo da Volvo e o botão «Recuperar uma imagem do veículo»:

{% include image.html img="no_image.png" %}

+ Clique no botão «Obter uma imagem do veículo»\
   + O logótipo é substituído por uma imagem do veículo
   + O botão «Recuperar uma imagem do veículo» já não é apresentado:\
   + Está marcada uma área para onde se deve copiar a imagem do veículo

{% include image.html img="image_ready.png" %}

+ Utilize o menu contextual (SEM ATALHO DE TECLADO!) para copiar a imagem.

{% include image.html img="copy_image.png" %}

+ Utilize o menu contextual (SEM ATALHO DE TECLADO!) para colar a imagem em
na área prevista para o efeito.

{% include image.html img="paste_image.png" %}

+ A imagem é enviada para o plugin
+ A área destinada à receção de uma cópia da imagem já não é apresentada.

{% include image.html img="image_uploaded.png" %}

# Os comandos
{: .num}

## As ações
{: .num}

O plugin pode enviar os seguintes comandos ao veículo

+ **desbloquear**\
Destravamento do veículo
+ **lock**\
Bloqueio do veículo
+ **lockReduced**\
Bloqueio no modo de alarme reduzido
+ **climStart**\
Arranque do ar condicionado
+ **climStop**\
Desligamento do ar condicionado
+ **buzina**\
Klaxonne
+ **flash**\
Os pisca-pisca do veículo estão a piscar.
+ **honk_flash**\
Execução simultânea dos comandos *honk* e *flash*

Os comandos efetivamente ativados no plugin para um veículo dependem
funcionalidades do veículo que são transmitidas pelas API (endpoint *commands*).

## Notícias
{: .num}

  > :bulb: Os comandos do tipo *info* não são criados aquando da criação do veículo. São criados
dinamicamente após a ativação do veículo, com base nos dados recebidos das APIs.

<table class="commandes">
	<thead>
		<tr>
<th style='min-width:150px'>Nome</th>
<th>LogicalId</th>
<th>Ponto final da API</th>
<th>Subtipo</th>
<th>Valores/Unidade</th>
<th>Descrição</th>
</tr>
</thead>
	<tbody>

		<!-- -------- -->
<!-- GLOBAL -->
		<!-- -------- -->
		<tr>
<td class="subtitle" colspan="6">GERAIS</td>
</tr>
		<tr>
<td rowspan="4">Disponibilidade</td>
<td rowspan="4">disponibilidade</td>
<td rowspan="4">acessibilidade</td>
<td rowspan="4">texto</td>
<td>"DISPONÍVEL"</td>
<td>O veículo está ligado</td>
</tr>
		<tr>
<td>"INDISPONÍVEL"</td>
<td>O veículo está desligado</td>
</tr>
		<tr>
<td>"NÃO ESPECIFICADO"</td>
<td>Informação indisponível</td>
</tr>
		<tr>
<td>"QUOTA_OUT"</td>
<td>A quota de chamadas à API foi atingida</td>
</tr>
		<tr>
<td rowspan="5">motivo da indisponibilidade</td>
<td rowspan="5">motivo da indisponibilidade</td>
<td rowspan="5">acessibilidade</td>
<td rowspan="5">texto</td>
<td>"NO_INTERNET"</td>
<td>Sem Internet</td>
</tr>
		<tr>
<td>"MODO_DE_POUPANÇA_DE_ENERGIA"</td>
<td>Veículo em modo de espera</td>
</tr>
		<tr>
<td>"CAR_IN_USE"</td>
<td>Manual de utilização do veículo</td>
</tr>
		<tr>
<td>"NÃO ESPECIFICADO"</td>
<td>Informação indisponível</td>
</tr>
		<tr>
			<td>""</td>
<td>O veículo está disponível</td>
</tr>
		<tr>
<td>contador de quilómetros</td>
<td>contador de quilómetros</td>
<td>contador de quilómetros</td>
<td>digital</td>
<td>Km</td>
<td>Quilometragem do veículo</td>
</tr>
		<tr>
<td rowspan="12">serviço</td>
<td rowspan="12">serviço</td>
<td rowspan="12">diagnósticos</td>
<td rowspan="12">texto</td>
<td>"NO_WARNING"</td>
<td>Não é necessário efetuar qualquer intervenção</td>
</tr>
		<tr>
<td>"REGULAR_MAINTENANCE_ALMOST_TIME_FOR_SERVICE"</td>
<td>O prazo para a prestação do serviço está prestes a terminar</td>
</tr>
		<tr>
<td>"ENGINE_HOURS_ALMOST_TIME_FOR_SERVICE"</td>
<td>O tempo de funcionamento do motor antes da manutenção está prestes a terminar</td>
</tr>
		<tr>
<td>"DISTÂNCIA_PERCORRIDA_TEMPO_QUASE_NECESSÁRIO_PARA_A MANUTENÇÃO"</td>
<td>Quilometragem para um serviço que será atingida em breve</td>
</tr>
		<tr>
<td>"REGULAR_MAINTENANCE_TIME_FOR_SERVICE"</td>
<td>Prazo para a prestação de um serviço atingido</td>
</tr>
		<tr>
<td>"ENGINE_HOURS_TIME_FOR_SERVICE"</td>
<td>Tempo de funcionamento do motor antes da entrada em serviço</td>
</tr>
		<tr>
<td>"DISTANCE_DRIVEN_TIME_FOR_SERVICE"</td>
<td>Quilometragem necessária para aceder a um serviço</td>
</tr>
		<tr>
<td>"REGULAR_MAINTENANCE_OVERDUE_FOR_SERVICE"</td>
<td>Prazo de prestação do serviço ultrapassado</td>
</tr>
		<tr>
<td>"ENGINE_HOURS_OVERDUE_FOR_SERVICE"</td>
<td>Tempo de funcionamento do motor antes da entrada em serviço excedido</td>
</tr>
		<tr>
<td>"DISTÂNCIA_PERCORRIDA_EM ATRASO_PARA_MANUTENÇÃO."</td>
<td>Quilometragem para uma revisão ultrapassada</td>
</tr>
		<tr>
<td>"UNKNOWN_WARNING"</td>
<td>Alerta desconhecido</td>
</tr>
		<tr>
<td>"NÃO ESPECIFICADO"</td>
<td>indeterminado</td>
</tr>
		<tr>
<td rowspan="5">Motivo do serviço</td>
<td rowspan="5">serviço Trigger</td>
<td rowspan="5">diagnósticos</td>
<td rowspan="5">texto</td>
<td>CALENDAR_TIME</td>
<td>Tempo decorrido desde o último serviço</td>
</tr>
		<tr>
<td>"À DISTÂNCIA"</td>
<td>Distância percorrida desde a última manutenção</td>
</tr>
		<tr>
<td>"ENGIME_HOURS"</td>
<td>Tempo de funcionamento do motor</td>
</tr>
		<tr>
<td>"NÃO ESPECIFICADO"</td>
<td>Não especificado</td>
</tr>
		<tr>
<td>"DESCONHECIDO"</td>
<td>Desconhecido</td>
</tr>
		<tr>
<td>Horas de funcionamento do motor antes da manutenção</td>
<td>engineHoursToService</td>
<td>diagnósticos</td>
<td>digital</td>
<td>Horário</td>
<td>Tempo de funcionamento do motor até à próxima manutenção</td>
</tr>
		<tr>
<td>Distância até ao início do serviço</td>
<td>distância até ao serviço</td>
<td>diagnósticos</td>
<td>digital</td>
<td>Quilómetros</td>
<td>Distância até ao próximo serviço</td>
</tr>
<td>Dias antes do serviço</td>
<td>timeToService</td>
<td>diagnósticos</td>
<td>digital</td>
<td>Dias</td>
<td>Número de dias com o serviço.<br>A API da VolvoCars devolve ou um número de dias ou um número de meses.
O plugin converte o número de meses em número de dias. Por isso, pode haver um erro de 30 dias.</td>
		<tr>
</tr>
	
		<!-- ------------ -->
<!-- LOCALIZAÇÃO -->
		<!-- ------------ -->
		<tr>
<td class="subtitle" colspan="6">LOCALIZAÇÃO</td>
</tr>
		<tr>
<td>posição</td>
<td>posição</td>
<td>aluguer</td>
<td>coordenadas GPS</td>
<td>&lt;latitude&gt;,&lt;longitude&gt;</td>
<td>posição do veículo</td>
</tr>
		<tr>
<td>à distância &lt;nome_do_site_1&gt;</td>
<td>distanceSite1</td>
			<td></td>
<td>digital</td>
<td>medidor</td>
<td>Distância entre o veículo e o local 1</td>
</tr>
		<tr>
<td rowspan="2">presença &lt;nome_do_site_1&gt;</td>
<td rowspan="2">presenceSite1</td>
			<td rowspan="2"></td>
<td rowspan="2">binário</td>
			<td>0</td>
<td>O veículo não se encontra no local 1</td>
</tr>
		<tr>
			<td>1</td>
<td>O veículo encontra-se no local 1</td>
</tr>
		<tr>
<td>à distância &lt;nome_do_site_2&gt;</td>
<td>distanceSite2</td>
			<td></td>
<td>digital</td>
<td>medidor</td>
<td>Distância entre o veículo e o local 1</td>
</tr>
		<tr>
<td rowspan="2">presença &lt;nome_do_site_2&gt;</td>
<td rowspan="2">presenceSite2</td>
			<td rowspan="2"></td>
<td rowspan="2">binário</td>
			<td>0</td>
<td>O veículo não se encontra no local 2</td>
</tr>
		<tr>
			<td>1</td>
<td>O veículo encontra-se no local 2</td>
</tr>
	
		<!-- -------- -->
<!-- SISTEMAS DE ABERTURA -->
		<!-- -------- -->
		<tr>
<td class="subtitle" colspan="6">PORTAS E JANELAS</td>
</tr>
		<tr>
<td rowspan="3">Bloqueado</td>
<td rowspan="3">bloqueado</td>
<td rowspan="3">portas</td>
<td rowspan="3">texto</td>
<td>BLOQUEADO</td>
<td>Bloquear o veículo</td>
</tr>
		<tr>
<td>DESBLOQUEADO</td>
<td>Desbloquear o veículo</td>
</tr>
		<tr>
<td>NÃO ESPECIFICADO</td>
<td>Informação indisponível</td>
</tr>
		<tr>
			<td rowspan="8">
estado da porta dianteira esquerda<br>
estado da porta dianteira direita<br>
estado da porta traseira esquerda<br>
estado da porta traseira direita<br>
estado da tampa <br>
estado da porta traseira<br>
estado da porta da caldeira<br>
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
portas
</td>
			<td rowspan="12">
texto
</td>
<td rowspan="3">ENCERRADO</td>
<td rowspan="3">fechado</td>
</tr>
		<tr>
</tr>
		<tr>
</tr>
		<tr>
<td rowspan="3">AJAR</td>
<td rowspan="3">entreaberto</td>
</tr>
		<tr>
</tr>
		<tr>
</tr>
		<tr>
<td rowspan="3">ABERTO</td>
<td rowspan="3">aberto</td>
</tr>
		<tr>
</tr>
		<tr>
			<td rowspan="4">
estado do vidro dianteiro esquerdo<br>
estado do vidro dianteiro direito<br>
estado do vidro traseiro esquerdo<br>
estado do vidro traseiro direito<br>
estado do telhado<br>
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
<td rowspan="3">NÃO ESPECIFICADO</td>
<td rowspan="3">Informação indisponível</td>
</tr>
		<tr>
</tr>
		<tr>
</tr>
		<tr>
			<td rowspan="2">
porta dianteira esquerda aberta<br>
porta dianteira direita aberta<br>
porta traseira esquerda aberta<br>
porta traseira direita aberta<br>
vidro dianteiro esquerdo aberto<br>
janela dianteira direita aberta<br>
janela traseira esquerda aberta<br>
janela traseira direita aberta<br>
tampa aberta<br>
teto aberto<br>
porta traseira aberta<br>
porta aberta<br>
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
<td rowspan="2">binário</td>
			<td>0</td>
<td>não aberto</td>
</tr>
		<tr>
			<td>1</td>
<td>aberto</td>
</tr>
		<tr>
			<td rowspan="2">
porta dianteira esquerda fechada<br>
porta dianteira direita fechada<br>
porta traseira esquerda fechada<br>
porta traseira direita fechada<br>
vidro dianteiro esquerdo fechado<br>
vidro dianteiro direito fechado<br>
vidro traseiro esquerdo fechado<br>
janela traseira direita fechada<br>
tampa fechada<br>
teto fechado<br>
porta traseira fechada<br>
porta fechada<br>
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
<td rowspan="2">binário</td>
			<td>0</td>
<td>não está fechado</td>
</tr>
		<tr>
			<td>1</td>
<td>aberto</td>
</tr>
		<tr>
<td rowspan="2">Portas fechadas</td>
<td rowspan="2">allDoorsClosed</td>§
			<td rowspan="2"></td>
<td rowspan="2">binário</td>
			<td>0</td>
<td>uma porta, o capô ou a mala não estão fechados</td>
</tr>
		<tr>
			<td>1</td>
<td>Todas as portas, bem como o capô e a bagageira, estão fechadas</td>
</tr>
		<tr>
<td rowspan="2">Janelas fechadas</td>
<td rowspan="2">allWinsClosed</td>§
			<td rowspan="2"></td>
<td rowspan="2">binário</td>
			<td>0</td>
<td>Uma janela ou o telhado não está fechado</td>
</tr>
		<tr>
			<td>1</td>
<td>Todas as janelas e o telhado estão fechados</td>
</tr>
	
		<!-- ---------------- -->
<!-- Motor térmico -->
		<!-- ---------------- -->
		<tr>
<td class="subtitle" colspan="6">MOTOR TÉRMICO</td>
</tr>
	
		<tr>
<td rowspan="2">motor em funcionamento</td>
<td rowspan="2">engineON</td>
<td rowspan="2">estado do motor</td>
<td rowspan="2">binário</td>
			<td>0</td>
<td>motor parado</td>
</tr>
		<tr>
			<td>1</td>
<td>motor em funcionamento</td>
</tr>
		<tr>
<td>consumo de combustível</td>
<td>consoFuel</td>
<td>estatísticas</td>
<td>digital</td>
<td>l/100 km</td>
<td>consumo médio calculado pelo veículo</td>
</tr>
		<tr>
<td>consumo de combustível (percurso)</td>
<td>consoFuelTrip</td>
<td>estatísticas</td>
<td>digital</td>
<td>l/100 km</td>
<td>consumo médio desde o início do percurso automático</td>
</tr>
		<tr>
<td>combustível</td>
<td>quantidade de combustível</td>
<td>combustível</td>
<td>digital</td>
<td>l</td>
<td>Quantidade de combustível restante</td>
</tr>
		<tr>
<td>autonomia térmica</td>
<td>fuelAutonomy</td>
<td>estatísticas</td>
<td>digital</td>
<td>Km</td>
<td>Autonomia com o combustível restante</td>
</tr>
		<tr>
<td rowspan="2">Baixa autonomia de combustível</td>
<td rowspan="2">al_fuelAutonomy</td>
			<td rowspan="2"/>
<td rowspan="2">binário</td>
			<td>0</td>
<td>Autonomia de combustível suficiente</td>
</tr>
		<tr>
			<td>1</td>
<td>Baixa autonomia de combustível</td>
</tr>
	
<!-- ÓLEO -->
		<tr>
<td rowspan="5">nível de óleo</td>
<td rowspan="5">nível de óleo</td>
<td rowspan="5">diagnóstico do motor</td>
<td rowspan="5">texto</td>
<td>"NÃO ESPECIFICADO"</td>
<td>Informação indisponível</td>
</tr>
		<tr>
<td>"NO_WARNING"</td>
<td>Nível normal</td>
</tr>
		<tr>
<td>"SERVICE_REQUIRED"</td>
<td>Requer um serviço</td>
</tr>
		<tr>
<td>"TOO_LOW"</td>
<td>Nível baixo</td>
</tr>
		<tr>
<td>"TOO_HIGH"</td>
<td>Nível superior</td>
</tr>
		<tr>
<td rowspan='2'>alerta de óleo</td>
<td rowspan='2'>al_oil</td>
			<td rowspan='2'></td>
<td rowspan='2'>binário</td>
			<td>0</td>
<td>O nível de óleo está normal</td>
</tr>
		<tr>
			<td>1</td>
			<td>Alerte (voir la commande <i>oil_level</i> pour plus de détails)</td>
</tr>
	
<!-- FLUIDO DE ARREFECIMENTO -->
		<tr>
<td rowspan="3">nível do líquido de arrefecimento</td>
<td rowspan="3">nível do líquido de arrefecimento</td>
<td rowspan="3">diagnóstico do motor</td>
<td rowspan="3">texto</td>
<td>"NÃO ESPECIFICADO"</td>
<td>Informação indisponível</td>
</tr>
		<tr>
<td>"NO_WARNING"</td>
<td>Nível normal</td>
</tr>
		<tr>
<td>"TOO_LOW"</td>
<td>Nível baixo</td>
</tr>
		<tr>
<td rowspan='2'>alerta de líquido de arrefecimento</td>
<td rowspan='2'>al_coolant</td>
			<td rowspan='2'></td>
<td rowspan='2'>binário</td>
			<td>0</td>
<td>O nível está normal</td>
</tr>
		<tr>
			<td>1</td>
			<td>Alerte (voir la commande <i>coolant_level</i> pour plus de détails)</td>
</tr>
	
		<!-- ----------------- -->
<!-- Motor elétrico -->
		<!-- ----------------- -->
		<tr>
<td class="subtitle" colspan="6">MOTOR ELÉCTRICO</td>
</tr>
		<tr>
<td>consumo de energia elétrica</td>
<td>consoElectric</td>
<td>estatísticas</td>
<td>digital</td>
<td>kW/100 km</td>
<td>Consumo médio calculado pelo veículo</td>
</tr>
		<tr>
<td>Autonomia elétrica</td>
<td>electricAutonomy</td>
<td>estatísticas</td>
<td>digital</td>
<td>Km</td>
<td>Autonomia com a carga restante</td>
</tr>
		<tr>
<td rowspan="2">Baixa autonomia elétrica</td>
<td rowspan="2">al_electricAutonomy</td>
			<td rowspan="2"/>
<td rowspan="2">binário</td>
			<td>0</td>
<td>Autonomia elétrica suficiente</td>
</tr>
		<tr>
			<td>1</td>
<td>Baixa autonomia elétrica</td>
</tr>
		<tr>
<td>nível de carga da bateria</td>
<td>nível da bateria</td>
<td>estado_de_carregamento</td>
<td>digital</td>
			<td>%</td>
<td>Percentagem de carga da bateria</td>
</tr>
		<tr>
<td rowspan="6">Estado da carga</td>
<td rowspan="6">estado de carregamento</td>
<td rowspan="6">estado_de_carregamento</td>
<td rowspan="6">texto</td>
<td>"CHARGING_SYSTEM_CHARGING"</td>
<td>A carregar</td>
			<td></td>
</tr>
		<tr>
<td>"CHARGING_SYSTEM_IDLE"</td>
<td>Sistema de recarga em espera</td>
</tr>
		<tr>
<td>"CHARGING_SYSTEM_DONE"</td>
<td>Carregamento concluído</td>
</tr>
		<tr>
<td>"CHARGING_SYSTEM_FAULT"</td>
<td>Erro no sistema de carregamento</td>
</tr>
		<tr>
<td>"CHARGING_SYSTEM_SCHEDULED"</td>
<td>Carregamento programado</td>
</tr>
		<tr>
<td>"CHARGING_SYSTEM_UNSPECIFIED"</td>
<td>Estado indeterminado</td>
</tr>
		<tr>
<td>Tempo de carregamento restante</td>
<td>Tempo restante de carregamento</td>
<td>estado_de_carregamento</td>
<td>digital</td>
<td>minutos</td>
<td>Tempo estimado até ao fim da recarga</td>
</tr>
		<tr>
<td>Hora de fim do carregamento</td>
<td>hora de fim do carregamento</td>
			<td></td>
<td>texto</td>
<td>dd HH:MM</td>
<td>Hora prevista para o fim do carregamento</td>
</tr>
		<tr>
<td rowspan="5">Estado da tomada</td>
<td rowspan="5">estado do conector</td>
<td rowspan="5">estado_de_carregamento</td>
<td rowspan="5">texto</td>
<td>"CONNECTION_STATUS_CONNECTED_AC"</td>
<td>Ligada a uma tomada de corrente alternada</td>
</tr>
		<tr>
<td>"CONNECTION_STATUS_CONNECTED_DC"</td>
<td>Ligada a um terminal de corrente contínua</td>
</tr>
		<tr>
<td>"CONNECTION_STATUS_DISCONNECTED"</td>
<td>Desligada</td>
</tr>
		<tr>
<td>"CONNECTION_STATUS_FAULT"</td>
<td>Equívoco</td>
</tr>
		<tr>
<td>"CONNECTION_STATUS_UNSPECIFIED"</td>
<td>Estado indeterminado</td>
</tr>
	
		<!-- ------ -->
<!-- MÁQUINA DE LAVAR -->
		<!-- ------ -->
		<tr>
<td class="subtitle" colspan="6">LAVADOR DE JANELAS</td>
</tr>
		<tbody>
			<tr>
<td rowspan="3">Nível de limpeza de vidros</td>
<td rowspan="3">nível do líquido do lava-vidros</td>
<td rowspan="3">diagnósticos</td>
<td rowspan="3">texto</td>
<td>"NÃO ESPECIFICADO"</td>
<td>Informação indisponível</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Nível normal</td>
</tr>
			<tr>
<td>"TOO_LOW"</td>
<td>Nível baixo</td>
</tr>
			<tr>
<td rowspan='2'>alerta de lavagem de vidros</td>
<td rowspan='2'>al_washerFluid</td>
<td rowspan='2'>binário</td>
				<td>0</td>
<td>O nível está normal</td>
</tr>
			<tr>
				<td>1</td>
				<td>Alerte (voir la commande <i>washer_fluid_level</i> pour plus de détails)</td>
</tr>
		
			<!-- ------ -->
<!-- BRAKE -->
			<!-- ------ -->
			<tr>
<td class="subtitle" colspan="6">LÍQUIDO DE TRAVÕES</td>
</tr>
</tbody>
			<tr>
<td rowspan="3">Nível do líquido dos travões</td>
<td rowspan="3">nível do líquido dos travões</td>
<td rowspan="3">travões</td>
<td rowspan="3">texto</td>
<td>"NÃO ESPECIFICADO"</td>
<td>Informação indisponível</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Nível normal</td>
</tr>
			<tr>
<td>"TOO_LOW"</td>
<td>Nível baixo</td>
</tr>
			<tr>
<td rowspan='2'>alerta de nível do líquido dos travões</td>
<td rowspan='2'>al_brake_fluid</td>
<td rowspan='2'>binário</td>
				<td>0</td>
<td>O nível está normal</td>
</tr>
			<tr>
				<td>1</td>
				<td>Alerte (voir la commande <i>brake_fluid_fluid_level</i> pour plus de détails)</td>
</tr>
		
			<!-- ---- -->
<!-- TYRE -->
			<!-- ---- -->
			<tr>
<td class="subtitle" colspan="6">PRESSÃO DOS PNEUS</td>
</tr>
			<tr>
				<td rowspan="5">
pneu dianteiro esquerdo<br>
pneu dianteiro direito<br>
pneu traseiro esquerdo<br>
pneu traseiro direito
</td>
				<td rowspan="5">
tyreFl<br>
tyreFr<br>
tyreRl<br>
tyreRr
</td>
<td rowspan="5">pneu</td>
<td rowspan="5">texto</td>
<td>"NÃO ESPECIFICADO"</td>
<td>Informação indisponível</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Pressão normal</td>
</tr>
			<tr>
<td>"VERY_LOW_PRESSURE"</td>
<td>Pressão muito baixa</td>
</tr>
			<tr>
<td>"LOW_PRESSURE"</td>
<td>Baixa pressão</td>
</tr>
			<tr>
<td>"HIGH_PRESSURE"</td>
<td>Pressão elevada</td>
</tr>
			<tr>
<td rowspan='2'>alerta de pneus</td>
<td rowspan='2'>al_tyre</td>
				<td rowspan="2"></td>
<td rowspan='2'>binário</td>
				<td>0</td>
<td>As pressões estão normais</td>
</tr>
			<tr>
				<td>1</td>
				<td>Alerte (voir les commandes <i>tyre_*</i> pour plus de détails)</td>
</tr>
		
			<!-- ------ -->
<!-- LUZES -->
			<!-- ------ -->
			<tr>
<td class="subtitle" colspan="6">ILUMINAÇÃO</td>
</tr>
			<tr>
				<td rowspan="3">
luz de travão esquerda<br>
luz de travão direita<br>
luz de travão central<br>
luz diurna esquerda<br>
luz de dia direita<br>
faróis de nevoeiro dianteiros<br>
luzes de nevoeiro traseiras<br>
luzes de emergência<br>
luz de direção esquerda<br>
sinal de luz em linha reta<br>
luz de cruzamento esquerda<br>
luzes de cruzamento à direita<br>
luz de posição dianteira esquerda<br>
luz de posição dianteira direita<br>
luz de posição traseira esquerda<br>
luz de posição traseira direita<br>
placa de incêndio<br>
incêndio recua<br>
luzes laterais<br>
pisca-pisca dianteiro esquerdo<br>
pisca-pisca dianteiro direito<br>
pisca-pisca traseiro esquerdo<br>
luz de pisca traseira direita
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
<td rowspan="3">avisos</td>
<td rowspan="3">texto</td>
<td>"NÃO ESPECIFICADO"</td>
<td>Informação indisponível</td>
</tr>
			<tr>
<td>"NO_WARNING"</td>
<td>Sem defeitos</td>
</tr>
			<tr>
<td>"FALHA"</td>
<td>Defeito</td>
</tr>
			<tr>
<td rowspan="2">alerta de lâmpadas</td>
<td rowspan="2">al_light</td>
				<td rowspan="2"></td>
<td rowspan="2">binário</td>
				<td>0</td>
<td>Não há nenhuma lâmpada avariada</td>
</tr>
			<tr>
				<td>1</td>
<td>Predefinição (consulte os comandos de iluminação para mais detalhes)</td>
</tr>

			<!-- ------ -->
<!-- PLUGIN -->
			<!-- ------ -->
			<tr>
<td class="subtitle" colspan="6">PLUGIN</td>
</tr>
			<tr>
<td>mensagens para o Wigget</td>
<td>msg2wigget</td>
				<td></td>
<td>texto</td>
<td>json</td>
<td>Mensagens relativas ao funcionamento do widget do painel</td>
</tr>
</tbody>
</table>

# Os endpoints das APIs da Volvocars
{: .num}

Este plugin utiliza três APIs da Volvocars. Cada uma destas APIs dá acesso a pontos de extremidade que fornecem, cada um, um
conjunto de informações. As tabelas de ações e informações acima indicam qual o endpoint fornecido
a informação associada a cada um dos comandos «info» ou «action» do plugin.

A Volvo limita o número de acessos diários às APIs a 10 000 por chave VCC-API. Para respeitar este limite e, ao mesmo tempo,
Para garantir informações atualizadas sem grande demora, o plugin não acede a todos os endpoints com a mesma frequência.
A posição do veículo é, por exemplo, atualizada de minuto a minuto para permitir uma certa capacidade de resposta quando
O veículo chega a casa, enquanto o nível do líquido dos travões só é verificado a cada 60 minutos.

## Os terminais
{: .num}

<table class="endpoint">
	<thead>
		<tr>
<th rowspan=2>API</th>
<th rowspan=2>ponto terminal</th>
<th rowspan=2>frequência</th>
<th colspan=3 style="text-align:center">Número de chamadas diárias</th>
</tr>
<th>qualquer veículo</th>
<th>motor térmico</th>
<th>motor elétrico</th>
		<tr>
</tr>
</thead>
	<tbody>
		<tr>
<td rowspan=15>Veículo conectado</td>
<td>travões</td>
<td>60 min.</td>
			<td>24</td>
</tr>
		<tr>
<td>acessibilidade de comando</td>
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
<td>portas</td>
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
<td>estado do motor</td>
<td>5 min.</td>
			<td></td>
			<td>288</td>
</tr>
		<tr>
<td>combustível</td>
<td>30 min.</td>
			<td></td>
			<td>48</td>
</tr>
		<tr>
<td>contador de quilómetros</td>
<td>15 min.</td>
			<td>96</td>
</tr>
		<tr>
<td>estatísticas</td>
<td>10 min.</td>
			<td>144</td>
</tr>
		<tr>
<td>pneus</td>
<td>30 min.</td>
			<td>48</td>
</tr>
		<tr>
			<td>vehicles<sup>1</sup></td>
			<td>0</td>
</tr>
		<tr>
<td>avisos</td>
<td>30 min.</td>
			<td>48</td>
</tr>
		<tr>
<td>Windows</td>
<td>2 min.</td>
			<td>720</td>
</tr>
		<tr>
<td>Aluguer</td>
<td>aluguer</td>
<td>1 min.</td>
			<td>1'440</td>
</tr>
		<tr>
<td>Energia</td>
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
<sup>1</sup> Endpoint chamado durante a sincronização de uma conta.

Portanto, temos:
+ 4104 chamadas por dia para um veículo a combustão.
+ 3960 chamadas por dia para um veículo elétrico.
+ 4392 chamadas por dia para um veículo híbrido.

A isto acrescentam-se as chamadas efetuadas aquando do envio de um pedido, de uma atualização ou de uma sincronização dos veículos associados a uma conta.

