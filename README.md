# Atles 0.6

Consulta [INSTAL-LACIO.txt](INSTAL-LACIO.txt) per a la instal·lació, els enllaços permanents i els criteris de recerca. El text següent documenta les versions anteriors.

# Separació del catàleg i el Taller

Aquesta distribució pública obre en mode clar per defecte i conserva la preferència de tema del visitant. Manté totes les fitxes, les imatges de les fonts, els mapes i les anotacions IIIF. El Taller 0.3 s'obre des d'«Edita» a la capçalera de cada fitxa. El botó transmet el codi de vint xifres i el Taller sol·licita només data/taller/CODI.json. Configura assets/taller-config.js amb l'URL HTTPS real del Taller (el valor provisional taller.atles.es requereix DNS). El Taller és un repositori independent. Les dades editorials de sortida del registre són a data/taller. El script validar_proposta.py permet revisar un JSON exportat sense alterar automàticament el catàleg.

# Atles de Catalunya

Descomprimeix el paquet i copia tots els fitxers a la carpeta de publicació, al costat d’index.html. Aquest paquet conté tots els fitxers de la versió actual del web. Les 853 carpetes numèriques es troben dins de iiif/. Els recursos de disseny són a assets/ i les taules auxiliars a data/. Conserva una còpia del repositori anterior abans de substituir-lo. CNAME conté atles.es. Les imatges es carreguen des dels repositoris originals. Per obrir un registre directament, utilitza l’adreça amb coixinet i el codi de vint xifres. El fitxer 404.html redirigeix també les rutes numèriques.

## Lectura de les làmines

Tria Text → Llegendes revisades per obrir les sis estampes del setge. Després de les metadades, obre Transcripció i prem Amplia per comparar el text i la traducció. El filtre Amb text inclou títols i fragments. Les traduccions automàtiques són esborranys i necessiten una revisió lingüística i històrica. Els colors són estimacions de les imatges disponibles i les fonts són aproximacions modernes. Les fitxes sense mostra de color utilitzen un fons neutre fix. Les fonts locals es distribueixen amb les seves llicències.

## Edició

A assets/lectures.js cada clau identifica una fitxa. Els camps orig i ca contenen paràgrafs, amb el títol al primer lloc. El camp style admet serif, cursiva, italica i gotica. Els camps paper i ink indiquen els colors hexadecimals. Actualitza state quan acabis la revisió. Les fitxes de la sèrie revisada comencen amb Llegenda. Els crèdits i la procedència de les imatges es conserven a assets/sources.js. Els documents de l’AHCB pendents de verificació només es mostren directament en la previsualització local, excepte les còpies ja disponibles a Commons. L’accés als documents externs depèn de cada institució.

## Barcelona històrica

La carpeta carta conté vint-i-nou mapes vectorials locals del centre de Barcelona i l’entorn. Són adaptacions de la [Carta Històrica de Barcelona](https://www.barcelona.cat/museuhistoria/cartahistorica/) del MUHBA, Ajuntament de Barcelona. S’han convertit les tessel·les vectorials de nivell 14 a SVG, se n’ha delimitat l’extensió i se n’han adaptat els colors i les capes. Els mapes adaptats es distribueixen amb la llicència [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Cal conservar l’atribució, limitar-ne l’ús a finalitats no comercials i compartir les adaptacions amb la mateixa llicència.

La fitxa tria el mapa més proper a l’any de l’obra. En cas d’empat tria l’anterior. Per a les obres sense data, es mostra com a referència el mapa de 1903 o el de 1840 per a Sarrià. Es pot canviar al desplegable. El marcador indica l’indret representat, la zona o el punt de vista segons les dades disponibles. No s’hi afegeix cap marcador si no se’n coneix la ubicació o si queda fora del mapa. La procedència es pot consultar a la secció de mapes. Els cercles discontinus indiquen zones de referència i no representen límits històrics ni marges d’error mesurats. Les paletes clara i fosca es desen a carta/clar i carta/fosc.

Les icones de metadades són de Microsoft Fluent UI System Icons (llicència MIT a assets/Fluent-LICENSE.txt). La cronologia, la genealogia i la constel·lació estan desactivades. Les dades es conserven per poder-les recuperar.

## Carta Històrica · actualització

El catàleg inclou les 29 edicions cartogràfiques del MUHBA, des del 150 aC fins al 2010. L'edició etiquetada 10 aC en el catàleg de capes del MUHBA es recupera del servei amb l'identificador 14ac. El desplegable Actualitat utilitza OpenStreetMap en línia, amb la seva atribució pròpia. L’última reconstrucció històrica és de 2010.

Els SVG històrics es troben en ambdues paletes, a carta/clar i carta/fosc. Es carreguen sota demanda. Es conserven les antigues rutes carta/ANY.svg per compatibilitat amb pàgines en memòria cau.

S'indica l'orientació segons la làmina quan es pot observar la costa o la configuració urbana. Les altres fitxes parteixen del nord geogràfic. L'orientació es pot ajustar en qualsevol moment, i el marcador es desplaça amb el mapa. Per gravats del segle XVIII amb traçat anterior a la Ciutadella s'utilitza la reconstrucció de 1700. Entre 1700 i 1749, quan no hi ha una identificació específica, s'ofereix el mapa de 1700 com a referència ajustable: la data d'impressió pot ser posterior al paisatge que representa.

Puja tots els fitxers del ZIP conservant l'estructura de carpetes. No cal eliminar els altres fitxers del repositori.

Referència per al plànol de Basire de 1744: [Centro Nacional de Información Geográfica](https://centrodedescargas.cnig.es/CentroDescargas/detalleArchivo?sec=10900293) i [catàleg del BOE](https://www.boe.es/biblioteca_juridica/pdf/PUB-DH-2021-219_2.pdf#page=174).

## IIIF i georeferenciació

El catàleg complet és a `iiif/catalogue.json` i cada fitxa conserva les dades espacials a `iiif/CODI/record.json`. La col·lecció IIIF Presentation 3 és a `iiif/collection.json`; cada manifest utilitza l'URL de la digitalització i les dimensions comprovades de la versió exacta referenciada. En alguns casos és un Canvas de la còpia de 2200 píxels o de la previsualització: els punts de control sempre fan referència al Canvas concret, no a un original de dimensions desconegudes. Els documents amb drets pendents no tenen un manifest d'imatge públic.

La georeferenciació utilitza l'[extensió IIIF Georeference](https://iiif.io/api/extension/georef/), amb coordenades geogràfiques WGS84 (longitud, latitud) i coordenades de recurs (x, y). Les anotacions incompletes preserven els punts preexistents sense inventar-ne un tercer. Les dues primeres alineacions manuals, de les làmines 655 i 657, són provisionals, amb punts de control a edificis o espais identificables. Les localitzacions generals i escenes utilitzen [IIIF navPlace](https://iiif.io/api/extension/navplace/), no una deformació de la imatge. El punt de cobertura d'un plànol indica l'àmbit general, no el centre exacte ni la seva extensió.

El taller separat (Atles Taller 0.2, mòdul IIIF avançat) permet consultar les 853 fitxes, seleccionar parelles de punts entre imatge i mapa, delimitar una zona cartogràfica amb un polígon, previsualitzar una alineació afí provisional si hi ha com a mínim tres punts no col·lineals, i exportar anotacions IIIF o localitzacions navPlace. Els canvis es desen com a esborranys al navegador. Per publicar una revisió, cal revisar el JSON exportat i incorporar-lo al fitxer corresponent del repositori, sincronitzant les dades del catàleg, el manifest i l'anotació. Una imatge local que no té Canvas publicat només serveix per al treball provisional. No es publica ni es puja automàticament.

`iiif/locations.geojson` és l'índex geogràfic de totes les localitzacions conegudes, incloses les aproximades. `iiif/revisio.csv` permet prioritzar les fitxes pendents. Els recursos IIIF tenen identificadors absoluts sota https://atles.es/iiif/ i es resolen en publicar el paquet al domini.

## Instal·lació completa

Descomprimeix el ZIP i copia el seu contingut directament a l’arrel de publicació de GitHub Pages (no el fitxer ZIP). Conserva els fitxers ocults, especialment .nojekyll, i CNAME. Es recomana GitHub Desktop o Git per pujar totes les carpetes en un únic commit. Les digitalitzacions institucionals es continuen carregant des de les fonts externes; el paquet no és una còpia fora de línia dels originals.

## Interfície simplificada

La capçalera mostra només la marca Atles i la navegació activa. El catàleg obre i tanca les fitxes directament, sense transicions entre imatges ni ampliació en passar-hi el cursor. Es conserven la càrrega animada de llibres i el visor.

## Edificis i monuments
El registre d'autoritats es conserva a edificis.json. Les relacions individuals són al camp landmarks de cada record.json i de iiif/catalogue.json; els punts publicats en Canvas verificats són anotacions IIIF tagging. Les coordenades geogràfiques, quan són conegudes, s'inclouen a iiif/landmarks.geojson. Les posicions de la làmina són xywh, amb dimensions exactes de Canvas i certesa pròpia. No es traslladen automàticament entre còpies ni s'assignen edificis per mera proximitat.
Al catàleg, tria un edifici a Filtres o cerca'l pel nom. A la fitxa, prem el nom per consultar totes les referències. Els punts sobre la imatge són opcionals i només apareixen quan coincideix la digitalització. Les identificacions provisionals (marcadors discontinus) requereixen revisió. Un plànol georeferenciat no garanteix que cada edifici sigui visible.
data/Edificis_revisio.csv conté les referències inicials; els registres sense identificació es marquen pendents, no absents. El registre també inclou edificis sense cap referència identificada encara.


## Publicació editorial 0.5
A Settings → Pages → Source, seleccioneu **GitHub Actions** (no Deploy from a branch).
A Settings → Actions → General, permeteu els workflows i els permisos d'escriptura del token si la política de l'organització ho requereix.
Pugeu els JSON exportats a `propostes/` i feu commit a main (o reviseu una pull request abans de fusionar-la).
El workflow Publicar Atles valida i aplica totes les propostes pendents, fa un commit i desplega Pages. Les propostes originals queden a `propostes/publicades/`.
Un conflicte atura tot el lot sense commit. Les fonts són obligatòries però la verificació històrica és humana.
La tipologia editorial es mostra a la fitxa; la reclassificació de les famílies històriques i els CSV de revisió antics no es regenera automàticament.
