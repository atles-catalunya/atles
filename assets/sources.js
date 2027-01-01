// Add only reviewed internal copy keys here. See README.md.
const releaseIDs=[];
const institutions={
  "C10001": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1086",
    "title": "Barcelona ; Eçiia",
    "inv": "RM.192767",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Hoefnagel, Georg ; Braun ; Hogenberg",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1086/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1086"
  },
  "C10002": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347678",
    "title": "Barcelona",
    "inv": "18109",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Jansson, Jan",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347678/160362020/11230_5D76_18109-1.JPG",
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347678/160360113/11230_5D76_18109-2.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347678/160362020",
    "pdf": false
  },
  "C10004": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160346658",
    "title": "Barcelona",
    "inv": "18111",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Valegio, F. · Conzatti, Giovanni Battista",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160346658/160355715/11230_5D76_18111-A.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/160346658/160358110/11230_5D76_18111.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160346658/160355715",
    "pdf": false
  },
  "C10005": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1437",
    "title": "Reges Arragoniae ex Barchinonensibus: Barchinon vulgo Barcellona",
    "inv": "RM.215272",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Albizio, Antonio ; Custos, Dominicus",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1437/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1437"
  },
  "C10013": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160351088",
    "title": "Barcelona",
    "inv": "18114",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Valckenier, G. J. · Zeiler, M.",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160351088/160362739/11230_5D76_18114.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160351088/160362739",
    "pdf": false
  },
  "C10021": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1872",
    "title": "Nouvelle description de la fameuse ville de Barcelone cappitalle de la province de Catalogne / A Paris: chez Lou. Boissevin a la rue St Iaques a limage Ste Geneviesve, 164[5]",
    "inv": "RM.291076",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Boisseau, Jean",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1872/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1872"
  },
  "C10022": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350466",
    "title": "[Barcelona. Vista general des del port. Apareixen els escuts de la Casa Reial Francesa i de la Casa Comtal de Barcelona fruit de l'aliança arran la Guerra del Segadors. Inclou una llegenda]",
    "inv": "18116",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Boisseau, Jean",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350466/197330460/11230_5D76_18116.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350466/197330460",
    "pdf": false
  },
  "C10023": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350375",
    "title": "[Barcelona vista des del mar. A la part inferior una llegenda numèrica informa dels edificis i llocs més importants representats al gravat]",
    "inv": "18117",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Mariette, P. · Perelle, Nicolas · Saulieu, Guillaume de",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350375/160361498/11230_5D76_18117.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350375/160361498",
    "pdf": false
  },
  "C10026": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347650",
    "title": "[Barcelona vista des del mar durant el setge de 1652]",
    "inv": "18120",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Miotte, Pierre",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347650/160353529/11230_5D76_18120.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347650/160353529",
    "pdf": false
  },
  "C10028": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1162",
    "title": "Plan du siége de la ville de Barcelone avec la carte de la côte de la mer depuis le cap de Cervere jusqu'aux environs de Llobregat / dedié au roy",
    "inv": "RM.3984",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Beaulieu, Reine-Michelle",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1162/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1162"
  },
  "C10030": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1479",
    "title": "Plan du siége de la ville de Barcelone avec la carte de la côte de la mer depuis le cap de Cervere jusqu'aux environs de Llobregat / dedié au roy",
    "inv": "RM.215776",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Beaulieu, Sieur de",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1479/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1479"
  },
  "C10035": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/atles/id/616",
    "title": "Plan de la ville de Barcelone",
    "inv": "RL.9721_067",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "[Beaulieu, sieur de]",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/atles:616/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/atles/id/616"
  },
  "C10037": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347150",
    "title": "Plan de la Ville de Barcelone",
    "inv": "18122",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Mortier, Pieter · Scherm, L.",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347150/160358427/11230_5D76_18122.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347150/160358427",
    "pdf": false
  },
  "C10038": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/atles/id/670",
    "title": "Mont-Iovy",
    "inv": "RL.9721_073",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "[Beaulieu, sieur de]",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/atles:670/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/atles/id/670"
  },
  "C10039": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/atles/id/633",
    "title": "Plan de la citadelle dessignée a faire au Montiuich, pres Barcelone",
    "inv": "RL.9721_071",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "[Beaulieu, sieur de] ; Des Roches, sieur",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/atles:633/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/atles/id/633"
  },
  "C10040": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347774",
    "title": "Barcelonne. Capital de Catalogne.",
    "inv": "18123",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Beaulieu, Reine-Michèle de · Beaulieu, Sébastian de Pontault de · Perelle, Adam",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347774/160353795/11230_5D76_18123.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347774/160353795",
    "pdf": false
  },
  "C10045": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160346660",
    "title": "Barcelone / Barcelone, Ville Capitale de la Principauté [de] Catalogne scituée sur la mer Mediterranée.",
    "inv": "18125",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Aveline, Pierre",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160346660/197364644/11230_5D76_18125.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160346660/197364644",
    "pdf": false
  },
  "C10046": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347759",
    "title": "Barcelone / Barcelone, Ville Capitale de la Principauté Catalogne scituée sur la mer Mediterranée.",
    "inv": "18126",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Aveline, Pierre · Esnault et Rapilly · Rapilly, Michel",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347759/160353022/11230_5D76_18126.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347759/160353022",
    "pdf": false
  },
  "C10052": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160345632",
    "title": "LA CEREMONIE DU MARIAGE / DE MONSEIGNEUR / LE DUC BOURGOGNE / AVEC MADAME / LA PRINCESSE DE SAVOIE / Dans la Chapelle de Versailles / Le Decembre 1697. / Avec les Actions de Guerre et de Paix de l'Añée 1697.",
    "inv": "18961",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160345632/197456817/11230_5D76_18961.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160345632/197456817",
    "pdf": false
  },
  "C10060": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160348192",
    "title": "BARCELONE REBELLE, ASSIEGÉE LE 12 JUILLET 1714. PAR LE MARECHAL DE BERWICK / Generalissime des troupes de France et d'espagne. Prise d'Assault le 11 Septembre. Et Sauvée du pillage en Se Soumettant à la discretion du Roy d'Espagne.",
    "inv": "18942",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160348192/160361633/11230_5D76_18942.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160348192/160361633",
    "pdf": false
  },
  "C10067": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350663",
    "title": "Principauté de Catalogne et Partie du Roussillon. Kart van Catalonien.",
    "inv": "18128",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Feuille, D. de la",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350663/197362634/11230_5D76_18128.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350663/197362634",
    "pdf": false
  },
  "C10068": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1449",
    "title": "Veue ou profil de Barcelone capitale de Catalogne",
    "inv": "RM.215326",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Fer, Nicolas de",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1449/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1449"
  },
  "C10069": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1453",
    "title": "Barcelonne ville et port fameux d'Espagne",
    "inv": "RM.215332",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Fer, N. ; Inselin",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1453/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1453"
  },
  "C10070": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161111649",
    "title": "Barcelonne. Ville et Port fameux d'Espagne, Capitale / de la Principauté de Catalogne, Située / sur la Mer Mediterranée, a 40. de / grez 40. minutes de Latitude et / a 22. Degr 38. Min. de Longit.",
    "inv": "2544",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Vauban, S. de ; Fer, N. de ; Mortier, P.",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161111649/161139529/11202_C0202_02544%20%20MHCB%2010950%29.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161111649/161139529",
    "pdf": true
  },
  "C10071": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349462",
    "title": "Le nouveau plan de Barcelonne · Inselin",
    "inv": "18943",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Inselin, Charles",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349462/160358208/11230_5D76_18943.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349462/160358208",
    "pdf": false
  },
  "C10072": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160346867",
    "title": "Le nouveau plan de Barcelonne · Alfonso",
    "inv": "18132",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Alfonso, Ferdinand · Mariette, Denis · Van Loon, H.",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160346867/160355664/11230_5D76_18132.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160346867/160355664",
    "pdf": false
  },
  "C10073": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161109126",
    "title": "Plan de la ville de Barcelone, capitale de la Principauté de Catalogne. Profil de Barcelone. Le Port.",
    "inv": "10486",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Nolin, Jean Baptiste",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161109126/254483548/11202_C0202_10486an.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/161109126/254478907/11202_C0202_10486re.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161109126/254483548",
    "pdf": false
  },
  "C10078": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177522525",
    "title": "Ciudad de Barcelona (...) Dedicado al Rey N.S. D. Carlos II",
    "inv": "18912",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Puche, Clemente (actiu a Madrid entre 1699 i 1728). Dibuixant i gravador",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177522525/254525425/11204_C0403_18912%20_MHCB%20742_.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177522525/254525425",
    "pdf": true
  },
  "C10084": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161110145",
    "title": "Plano de Barcelona sitiada por las armas de Francia el dia 12 de junio y defendida hasta 5 de agosto del año 1697, que fué entregada (...) capìtulando (...) el Excmo. Sr. Don Jorge Landagrave de Hassia, Virrey y Capitan Genera",
    "inv": "7719",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Gazán, Francesc · Gianola, Giovanni",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161110145/161151198/11202_C0202_07719.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161110145/161151198",
    "pdf": true
  },
  "C10087": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350503",
    "title": "BARCELONNE / Capitale de la Principauté de Catalogne.",
    "inv": "18944",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350503/160362750/11230_5D76_18944.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350503/160362750",
    "pdf": false
  },
  "C10088": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161112780",
    "title": "Barcelona",
    "inv": "2542",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161112780/161159448/11202_C0202_02542.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161112780/161159448",
    "pdf": false
  },
  "C10089": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/atles/id/286",
    "title": "Barcino, Hispan. Tarrconensis, à Carthaginensibus ad Mediterraneum mare condita, prope Rubricati et Baetulonis amnium ostia = Vista de Barcelona, en Catalonia, fundado por los Carthaginos",
    "inv": "RL.1718_115",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Berge, Pieter van den",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/atles:286/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/atles/id/286"
  },
  "C10092": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177527779",
    "title": "VEUE OU PROFIL DE BARCELONE CAPITALE DE CATALOGNE",
    "inv": "17800",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "De Fer, Nicolas · Vauban, S. de",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177527779/177567062/11204_C0402_17800.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177527779/177567062",
    "pdf": false
  },
  "C10095": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161111150",
    "title": "Barcelonne. Ville et Port fameux d'Espagne, Capitale de la Principautée de Catalogne, située sur la mer Mediterranée ...",
    "inv": "2569",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161111150/161142636/11202_C0202_02569.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161111150/161142636",
    "pdf": false
  },
  "C10099": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1131",
    "title": "Barcelona / by Iohn Gaudy; The harbour of Malta; A large chart of port Maon on the island Minorca on the Mediterranean",
    "inv": "RM.2586",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Gaudy, John;  Mount, Richard; Mount, Williams; Page, Thomas",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1131/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1131"
  },
  "C10102": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160346651",
    "title": "Plan et environs de Barcelonne · Bailleul",
    "inv": "18965",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Bailleul, Gaspar",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160346651/197364130/11230_5D76_18965.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160346651/197364130",
    "pdf": false
  },
  "C10104": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/2377",
    "title": "A true and exact plan of all the old & new fortifications of Barcelona / sold by  David Mortier, book, map and print seller at the Sign of Erasmus's Head, in the Strand",
    "inv": "RM.221454",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Mortier, David",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:2377/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/2377"
  },
  "C10106": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1434",
    "title": "Plan de la ville de Barcelone et chateau de Mont Iuy,  avec les approches de l'Armee de France sous les ordres de Monsieur le Mareschall comte Tessé / Alex. Forbes ; a la Haye, chez Anna  Beek",
    "inv": "RM.215263",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Forbes, Alexander ; Beek, Anna",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1434/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1434"
  },
  "C10110": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347658",
    "title": "BARCELONA",
    "inv": "18947",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Fehr, Peter",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347658/160355779/11230_5D76_18947.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347658/160355779",
    "pdf": false
  },
  "C10117": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177524195",
    "title": "[1713. Vaixells ancorats al port de Barcelona; des de Montjuïc es disparen salves]",
    "inv": "18869",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177524195/177561978/11204_C0403_18869.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177524195/177561978",
    "pdf": false
  },
  "C10119": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/2001",
    "title": "Plan general von Barcelona vor welche die belagerung auff gehoben worden a. 1706",
    "inv": "RM.16587",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Merian, família ; Heinscheit, Anton",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:2001/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/2001"
  },
  "C10120": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/4860",
    "title": "Grundiss der aprochen vor Barcelone anno 1706",
    "inv": "RM.301453",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:4860/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/4860"
  },
  "C10121": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350660",
    "title": "Barcelona, d; 6. Maÿ 1706. von der Frantzös[ischen] belägerung, d; 12. Maÿ unter einer / Sonnen-Finsternus erlöset",
    "inv": "18483",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350660/160361250/11230_5D76_18483.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350660/160361250",
    "pdf": false
  },
  "C10124": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161112433",
    "title": "Barcelona ; zynde in't Jaer 1705 door de Geallieerde verovert wert den 4 April 1706 (...)",
    "inv": "2559",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161112433/161135819/11202_C0202_02559.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161112433/161135819",
    "pdf": false
  },
  "C10125": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161111850",
    "title": "Barcelona aande Middelandschezee, wel eer in der Carthaginenseren, Gothen, Sarazeenen en eindelyk der Franschen krygsmagt, onderwerpt sich koning Carel de III den 14 Oct. 1705 / Barcinonem Hisp. Tarraconensis urbem littoralem Hispanis eripiunt Gall",
    "inv": "2543",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Schenk, Pieter [\"Pieter Schenk I\" o \"Schenk el vell\"]",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161111850/161143163/11202_C0202_02543.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161111850/161143163",
    "pdf": false
  },
  "C10130": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347580",
    "title": "Her verlaten en opbreeken der Franse Vlooten en Leeger voor Barcelona. op den 12 May. 1706...",
    "inv": "18948",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347580/160355870/11230_5D76_18948.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347580/160355870",
    "pdf": false
  },
  "C10131": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347645",
    "title": "Reeds BARCELONE Wil KAREL kroonê / Hespere, IVre oMnes potes o! DepeLLere gaLLos",
    "inv": "18486",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347645/197340181/11230_5D76_18486.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347645/197340181",
    "pdf": false
  },
  "C10137": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177522343",
    "title": "[1706. Final del setge de Barcelona per les tropes borbòniques] La levée du siège de Barcelonne.",
    "inv": "4919",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "De la Feuille · Kaarsgieter",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177522343/177554756/11204_C0403_04919.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177522343/177554756",
    "pdf": false
  },
  "C10141": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349654",
    "title": "LE PLAN DE BARCELONNE ET DE SES ENVIRONS. Très-exactement Levés sur les Lieux, par un Ingenieur, en 1706. Mis au jour, à Amsterdam par Nicolas Visscher, avec Privilege. / PLATTE GROND, DES STERCKE STAD, en CASTEEL BARCELONA, e",
    "inv": "18949",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Visscher, Nicolas",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349654/160361654/11230_5D76_18949.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349654/160361654",
    "pdf": false
  },
  "C10148": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349642",
    "title": "RELACION DIARIA / DEL / SITIO / DE / BARCELONA /CAPITAL DEL PRINCIPADO DE CATALUÑA. / CON LICENCIA, Y PRIVILEGIO.",
    "inv": "18519",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349642/160354578/11230_5D76_18519.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349642/160354578",
    "pdf": false
  },
  "C10154": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160348788",
    "title": "Le plan de Barcelonne et de ses environs · De Fer",
    "inv": "19044",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Fer, Nicolas de",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160348788/160364034/11230_5D76_19044.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160348788/160364034",
    "pdf": false
  },
  "C10157": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350578",
    "title": "PLANTA DE LA CIVDAD / DE BARCELONA / ASSE- / DIADA POR LAS ARMAS / DE LAS DOS CORONAS / Año 1714. POR EXmo. Sr. / DVQVE DE BERVIK.",
    "inv": "18520",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350578/160362053/11230_5D76_18520.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350578/160362053",
    "pdf": false
  },
  "C10159": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349879",
    "title": "Le Profil de la Ville et cité de BARCELONNE, Capitale de la Province de Catalogne.",
    "inv": "18522",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349879/160362834/11230_5D76_18522.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349879/160362834",
    "pdf": false
  },
  "C10160": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1095",
    "title": "Barcelona, die Haupt Statt in Catalonien",
    "inv": "RM.215200",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Stridbeck, John el jove",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1095/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1095"
  },
  "C10162": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349758",
    "title": "[Barcelona. La ciutat principal del Principat de Catalunya] Barcelona. Die HaupStatt des Fürstenthums Catalonien",
    "inv": "18523",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Stridbeck, Johann",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349758/160354765/11204_5D76_18523.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349758/160354765",
    "pdf": false
  },
  "C10163": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177518242",
    "title": "[Barcelona. Vista de la ciutat durant el setge de 1713-1714] BARCINO MAGNA PARENS",
    "inv": "18265",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Santa Cruz Llunell, Francesc de (enginyer militar) · Dietell, Franz Ambros (gravador) · Van Ghelen, Jan (impressor)",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177518242/177551249/11204_C0402_18265.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177518242/177551249",
    "pdf": false
  },
  "C10165": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347885",
    "title": "BARCINO. BARCELONA",
    "inv": "18524",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Leopold, Joseph Friederich",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347885/160354622/11230_5D76_18524.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347885/160354622",
    "pdf": false
  },
  "C10167": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160351078",
    "title": "Die / Anländung Könings / CAROLI / in / Catalonien, / und / Erfolgter Einzug / in / Barcelona.",
    "inv": "18951",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Corvinus, Johann August · Decker, Paul · Wolff, Jeremias",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160351078/197364241/11230_5D76_18951.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160351078/197364241",
    "pdf": false
  },
  "C10168": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347457",
    "title": "Nachdem in dem Französische[m] Kriegs Cabinet der Schluss gefast worde[n] ...",
    "inv": "18525",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Corvinus, Johann August · Decker, Paul · Rugendas, Georg Philip · Wolff, Jeremias",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347457/197367170/11230_5D76_18525.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347457/197367170",
    "pdf": false
  },
  "C10169": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1547",
    "title": "Wie die Königle Braut Elisabetha Christina, aus dem Hause Braunschweig Wolffenbüttel, vo. Ihro König Maj. Carolo III zu Barcellona empfangen u. Prächtigst heim geführt worden... : [1708] / Paul Decker archit. invent. et delin. ; Ieremias Wolff excudit Aug. Vind. ; Iohan. August Corvinus scupsit",
    "inv": "RM.215242",
    "rights": "Domini públic. En enllaços, reproduccions o altres usos d’aquest recurs us agraïm si citeu la font \"Institut Cartogràfic i Geològic de Catalunya (ICGC)\".",
    "credit": "Wolff, Jeremias ; Decker, Paul ; Corvinus, Iohann August",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1547/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1547"
  },
  "C10171": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347644",
    "title": "La Città di BARCELLONA, in Cattalonia.",
    "inv": "18952",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Corvinus, Johann August · Decker, Paul · Rugendas, Georg Philip · Wolff, Jeremias",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347644/160352094/11230_5D76_18952.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347644/160352094",
    "pdf": false
  },
  "C10173": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/2975",
    "title": "Plan de Barcelone, du fort de Mont Iouy, et leurs environs, ville capitale de la Catalogne",
    "inv": "RM.290640",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Beaurain, Jean, chevalier de",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:2975/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/2975"
  },
  "C10174": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349775",
    "title": "PLAN DE LA VILLE / ET CITADELLE DE / BARCELONE. / Ville Capitale de la principauté de Catalogne",
    "inv": "19045",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Bailleul, Gaspar",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349775/160351873/11230_5D76_19045.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349775/160351873",
    "pdf": false
  },
  "C10175": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/atles/id/734",
    "title": "Plan de la ville et port de Barcelone du fort Mont Jouy et l'etat ou ils etoient en 1697",
    "inv": "RL.5781_027",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Michelot, Henri ; Bremond, Laurent ; Starckman, Peter",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/atles:734/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/atles/id/734"
  },
  "C10177": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347944",
    "title": "Representations des actions les plus Considerables du Siege d'une Place.",
    "inv": "18953",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Rigaud, Jacques",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347944/160352741/11230_5D76_18953.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347944/160352741",
    "pdf": false
  },
  "C10178": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349657",
    "title": "Comment l'on soutient et repousse les Sorties.",
    "inv": "18543",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Rigaud, Jacques",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349657/197333307/11230_5D76_18543.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349657/197333307",
    "pdf": false
  },
  "C10179": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347940",
    "title": "Attaque et Logement du Chemin Couvert.",
    "inv": "18544",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Rigaud, Jacques",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347940/160352033/11230_5D76_18544.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347940/160352033",
    "pdf": false
  },
  "C10180": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347473",
    "title": "Attaque de deux Bastions les breches faites par le Mineur.",
    "inv": "18545",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Rigaud, Jacques",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347473/160361900/11230_5D76_18545.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347473/160361900",
    "pdf": false
  },
  "C10181": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347784",
    "title": "L'assaut donné au Corps de la Place",
    "inv": "18546",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Rigaud, Jacques",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347784/254652195/11230_5D76_18546.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347784/254652195",
    "pdf": false
  },
  "C10182": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160348645",
    "title": "La Place Laissée au pillage.",
    "inv": "18547",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Rigaud, Jacques",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160348645/160355662/11230_5D76_18547.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160348645/160355662",
    "pdf": false
  },
  "C10183": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349052",
    "title": "Ouverture de La Tranchée. On ouvre ordinairement ... / Die Eröffnung der Tranchee oder Lauff-grabens. Man eröffnet gemeininglich ...",
    "inv": "18548",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Engelbrecht, Martin · Rigaud, Jacques",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349052/160354855/11230_5D76_18548.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349052/160354855",
    "pdf": false
  },
  "C10184": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350072",
    "title": "Comment l'on soutient et repousse les Sorties. Quand on a avancé... / Wie man die Ausfälle aushält und zurück treibt. Wann man mit denen ...",
    "inv": "18549",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Engelbrecht, Martin · Rigaud, Jacques",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350072/197336625/11230_5D76_18549.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350072/197336625",
    "pdf": false
  },
  "C10185": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160351571",
    "title": "Attaque et Logement du Chemin Couvert. Lors qu'on a perfectioné... / Der Angriff des Logements in dem verdeckten Weg. Wann man die kleine Paralel-Linie ...",
    "inv": "18550",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Engelbrecht, Martin · Rigaud, Jacques",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160351571/160363028/11230_5D76_18550.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160351571/160363028",
    "pdf": false
  },
  "C10186": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160348889",
    "title": "[1714] Attaque de deux Bastions les breches faites par le Mineur. Le Logement du Chemin Couvert ... / Der Angriff zweyer Bollwercke nach denen von den Minierern gemachten Breschen. Nach dem man in dem bedeckten Wege ...",
    "inv": "18551",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Engelbrecht, Martin · Rigaud, Jacques",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160348889/160362823/11230_5D76_18551.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160348889/160362823",
    "pdf": false
  },
  "C10187": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160348857",
    "title": "L'assaut donné au Corps de la Place. Les Bastions etant pris ... / Der Sturm auf den Haupt-Ort der Festung. Wen nun die Bollwerck erobert ...",
    "inv": "18552",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Engelbrecht, Martin · Rigaud, Jacques",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160348857/160353020/11230_5D.76_03_18552.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160348857/160353020",
    "pdf": false
  },
  "C10188": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160346154",
    "title": "La Place Laissée au pillage. / Il est rare...",
    "inv": "18553",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Engelbrecht, Martin · Rigaud, Jacques",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160346154/160353690/11230_5D76_18553.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160346154/160353690",
    "pdf": false
  },
  "C10189": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1129",
    "title": "Siege of Barcelona · 1 · Opening the trenches",
    "inv": "RM.215789",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Rigaud, Jacques ; Parr, Nathaniel ; Bowles, John",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1129/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1129"
  },
  "C10190": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1130",
    "title": "Siege of Barcelona · 2 · Repulsing a sortie",
    "inv": "RM.215790",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Rigaud, Jacques ; Parr, Nathaniel ; Bowles, John",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1130/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1130"
  },
  "C10191": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1131",
    "title": "Siege of Barcelona · 3 · The covered way",
    "inv": "RM.215791",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Rigaud, Jacques ; Parr, Nathaniel ; Bowles, Joh",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1131/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1131"
  },
  "C10192": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1132",
    "title": "Siege of Barcelona · 4 · Attack on two bastions",
    "inv": "RM.215792",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Rigaud, Jacques ; Parr, Nathaniel ; Bowles, John",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1132/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1132"
  },
  "C10193": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1133",
    "title": "Siege of Barcelona · 5 · Assault on the city",
    "inv": "RM.215793",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Rigaud, Jacques ; Parr, Nathaniel ; Bowles, John",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1133/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1133"
  },
  "C10194": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1128",
    "title": "Siege of Barcelona · 6 · The sack of the city",
    "inv": "RM.215343",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Rigaud, Jacques ; Parr, Nathaniel ; Bowles, John",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1128/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1128"
  },
  "C10200": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160346349",
    "title": "COMMENT L'ON SOUTIENT ET REPOUSSE LES SORTIES. [inscripció invertida]",
    "inv": "18554",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Probst, Georg Balthasar · Probst, Georg Matthaeus",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160346349/197330454/11230_5D76_18554.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160346349/197330454",
    "pdf": false
  },
  "C10201": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350459",
    "title": "ATTAQUE ET LOGEMENT DU CHEMIN COUVERT [inscripció invertida].",
    "inv": "18555",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Probst, Georg Balthasar · Probst, Georg Matthaeus",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350459/160358429/11230_5D76_18555.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350459/160358429",
    "pdf": false
  },
  "C10202": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347366",
    "title": "ATTAQUE DE DEUX BASTIONS LES BRECHES FAITES PAR LE MINEUR. [inscripció invertida].",
    "inv": "18556",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Probst, Georg Balthasar · Probst, Georg Matthaeus",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347366/160352115/11230_5D76_18556.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347366/160352115",
    "pdf": false
  },
  "C10203": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349867",
    "title": "L'ASSAUT DONNÉ AU CORPS DE LA PLACE. [inscripció invertida]",
    "inv": "18557",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Probst, Georg Balthasar · Probst, Georg Matthaeus",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349867/160361659/11230_5D76_18557.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349867/160361659",
    "pdf": false
  },
  "C10204": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160346348",
    "title": "LA PLACE LAISSÉE AU PILLAGE. [inscripció invertida]",
    "inv": "18558",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Probst, Georg Balthasar · Probst, Georg Matthaeus",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160346348/197336720/11230_5D76_18558.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160346348/197336720",
    "pdf": false
  },
  "C10206": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350275",
    "title": "VUE DE BARCELLONNE. [inscripció invertida]",
    "inv": "19294",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350275/160363944/11230_5D76_19294.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350275/160363944",
    "pdf": false
  },
  "C10207": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160346752",
    "title": "PRISE DE BARCELONNE [inscripció invertida]",
    "inv": "18560",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160346752/160355718/11230_5D76_18560.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160346752/160355718",
    "pdf": false
  },
  "C10208": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160348042",
    "title": "VUE DU SIEGE DE BARCELONE. CIUDAD DE BARCELONA ASITEADA [inscripció invertida]",
    "inv": "18561",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160348042/197364646/11230_5D76_18561.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160348042/197364646",
    "pdf": false
  },
  "C10210": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160351581",
    "title": "VUE DU SIEGE DE DRESDE. CIUDAD DE DRESDE ASITEADA [inscripció invertida]",
    "inv": "18562",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160351581/160363260/11230_5D76_18562.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160351581/160363260",
    "pdf": false
  },
  "C10211": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350354",
    "title": "VUE DU SIEGE DE DRESDE. CIUDAD DE DRESDE ASITEADA. [inscripció invertida].",
    "inv": "18563",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350354/160354022/11230_5D76_18563.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350354/160354022",
    "pdf": false
  },
  "C10213": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350677",
    "title": "PRISE DE COLBERT [inscripció invertida]",
    "inv": "18564",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350677/160362018/11230_5D76_18564.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350677/160362018",
    "pdf": false
  },
  "C10214": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160348876",
    "title": "SIÉGE de BERGOPZOOM [inscripció invertida].",
    "inv": "18565",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160348876/160358607/11230_5D76_18565.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160348876/160358607",
    "pdf": false
  },
  "C10215": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350666",
    "title": "SIÉGE DE BERGOPZOOM [inscripció invertida]",
    "inv": "18566",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350666/197367156/11230_5D76_18566.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350666/197367156",
    "pdf": false
  },
  "C10216": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160351070",
    "title": "PILLAGE DE BERGOPZOM [inscripció invertida]",
    "inv": "18617",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160351070/197363035/11230_5D76_18617.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160351070/197363035",
    "pdf": false
  },
  "C10217": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160348160",
    "title": "The SIEGE of / BARCELONA taken by the / Earl of Peterborough in the / Year 1705.",
    "inv": "18618",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Scotin, G.",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160348160/160352866/11230_5D76_18618.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160348160/160352866",
    "pdf": false
  },
  "C10218": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347643",
    "title": "The SIEGE of BARCELONA taken by the EARL of PETERBOROUGH in the Year 1705",
    "inv": "18619",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347643/197337177/11230_5D76_18619.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347643/197337177",
    "pdf": false
  },
  "C10219": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1423",
    "title": "Plan of the town of Barcelona / C. Du Bosc exc.",
    "inv": "RM.192773",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Du Bosc, C.",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1423/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1423"
  },
  "C10221": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160351079",
    "title": "BARCELONE / Capitale de la / Principauté de Catalogne, / Evêché et Port de Mer.",
    "inv": "18622",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160351079/160364044/11230_5D76_18622.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160351079/160364044",
    "pdf": false
  },
  "C10224": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/2373",
    "title": "Barcino metropolis Hispanici Principatus Cataloniae in littore maris Mediterranei... / cura impensis Matth. Seutteri...",
    "inv": "RM.221453",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Seutter, Matthäus",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:2373/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/2373"
  },
  "C10225": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/2018",
    "title": "Plan of the city of Barcelona / for Mr. Tindal´s Continuation of Mr. Rapin´s History of England ; I. Basire sculp.",
    "inv": "RM.275743",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Tindal, Nicholas; Rapin, Paul de; Basires, Isaac",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:2018/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/2018"
  },
  "C10226": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161110756",
    "title": "[Plànol de Barcelona]",
    "inv": "19252",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Croisey, Jean Baptiste (gravador)",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161110756/161147500/11202_C0202_19252.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161110756/161147500",
    "pdf": false
  },
  "C10232": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1599",
    "title": "Veduta della Città e del porto di Barcellona, capitale della Catalogna in Spagna",
    "inv": "RM.164617",
    "rights": "Domini públic. En enllaços, reproduccions o altres usos d’aquest recurs us agraïm si citeu la font \"Institut Cartogràfic i Geològic de Catalunya (ICGC)\".",
    "credit": "Salmon, T. ; Albrizzi, Giambattista",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1599/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1599"
  },
  "C10234": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177523559",
    "title": "Barcelona [in Spanien]",
    "inv": "18489",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Hereus de Johann Peter Wolff (editors)",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177523559/177552737/11204_C0402_18489%20%28MHCB%20731%29.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177523559/177552737",
    "pdf": false
  },
  "C10235": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347440",
    "title": "LA FLOTTE ESPAGNOLE A BARCELLONE. [inscripció invertida]",
    "inv": "19295",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Leizel, Balthasar Frederic",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347440/160350844/11230_5D76_19295.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347440/160350844",
    "pdf": false
  },
  "C10235bis": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/916",
    "title": "Barcelona taken by the Confederate fleet & army october 20, 1705 ...",
    "inv": "RM.73699",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Rayner, William",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:916/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/916"
  },
  "C10236": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/187269750",
    "title": "ACCION DE LA REAL COMP.ª DE COMERCIO ESTABLECIDA EN BARCELONA.",
    "inv": "18628",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Tramulles Roig, Manuel · Valls, Ignasi",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/187269750/187300009/11230_5D76_18628.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/187269750/187300009",
    "pdf": false
  },
  "C10238": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177517403",
    "title": "[Vista del port i la Barceloneta des de la Muralla de Mar]",
    "inv": "18493",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Baxeras, Joan (? - ?). Dibuixant i gravador",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177517403/197175030/11204_C0402_18493%20%28MHCB%20784%29.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177517403/197175030",
    "pdf": false
  },
  "C10239": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177524053",
    "title": "BARCELLONA",
    "inv": "17771",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Ambrosi, Francesco · Remondini, Giovanni",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177524053/177554760/11204_C0402_17771.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177524053/177554760",
    "pdf": false
  },
  "C10240": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177526041",
    "title": "[Model de Patent de Sanitat. Vista de la façana marítima de Barcelona i els sants protectors de la ciutat]",
    "inv": "18469",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Muntanya Placeta, Pere-Pau (Barcelona 1749 - 1803). Pintor i dibuixant; · Moles Corones, Pasqual-Pere (València 1741 - Barcelona 1797). Gravador",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177526041/177569666/11204_C0402_18469.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177526041/177569666",
    "pdf": true
  },
  "C10244": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160346563",
    "title": "VISTA DE BARCELONA",
    "inv": "19133",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Pons, Antoni",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160346563/160355509/11230_5D76_19133.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160346563/160355509",
    "pdf": false
  },
  "C10245": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177525449",
    "title": "BARCELONA",
    "inv": "17764",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Swinburne, H. · Watts",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177525449/177565809/11204_C0402_17764.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177525449/177565809",
    "pdf": false
  },
  "C10248": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1419",
    "title": "Plan du Port de Barcelone",
    "inv": "RM.184572",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Ayrouard, Jaques",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1419/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1419"
  },
  "C10289": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/187266658",
    "title": "RETRATO DE LA PRODIGIOSISSIMA IMAGEN DE N. S. DE LA MERCED PATRONA DE BARCELONA / Venerada en su Camara Angelical de su Rl y primer Convento de Reds. de dha Ciud. Están concedidos 360 dias de Indulgª a los que rezaren una Ave María.",
    "inv": "18480",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Casanovas, Antonio · Sellent Torrents, Agustí",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/187266658/187278135/11230_5D76_18480.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/187266658/187278135",
    "pdf": false
  },
  "C10294": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1531",
    "title": "Santa Madrona : virgen y martir, hija y patrona de Barcelona / F.Raffaele da Roma cap.delin. ; Francesco Cecchini incise",
    "inv": "RM.220319",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Raffaele da Roma, F. ; Cecchini, Francesco",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1531/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1531"
  },
  "C10312": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349587",
    "title": "Nª. Sª. DE LA AYUDA / Patrona de la Pia Union del SSmo. Rosario que diariamente se reza en su Yglesia de la calle mas Baja de Sn. Pedro / DE BARCELONA.",
    "inv": "18645",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Alabern Casas, Pau · Lorenzale Sugrañes, Claudi",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349587/197366649/11230_5D76_18645.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349587/197366649",
    "pdf": false
  },
  "C10313": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160351369",
    "title": "[Barcelona. Aparició de la Mare de Déu de la Mercè]",
    "inv": "19047",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Roca Sallent, Antoni · Furnó Abad, Joaquim · Lorenzale Sugrañes, Claudi",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160351369/160361511/11230_5D76_19047.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160351369/160361511",
    "pdf": false
  },
  "C10319": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347565",
    "title": "[Vista de Santa Eulàlia en primer terme de cintura cap amunt. En un segon pla a la dreta, la pròpia Santa Eulàlia és cremada per soldats. Al fons es distingeix la ciutat de Barcelona]",
    "inv": "19048",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347565/160352415/11230_5D76_19048.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347565/160352415",
    "pdf": false
  },
  "C10341": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349585",
    "title": "[Comitiva dels reis Ferran VII i Josefa Amalia. Els monarques van sobre carrossa ornamentada tirada per servents]",
    "inv": "19138",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Monfort Miquel, Antoni · Ferran Vallès, Adrià",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349585/160357426/11230_5D76_19138.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349585/160357426",
    "pdf": false
  },
  "C10343": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160348268",
    "title": "EMBARCO DEL REY NUESTRO SEÑOR EN EL MUELLE DE Barçelona ; PARA / passar à Ytalia en la esquadra de Vajeles que mandava el Conde de Estrées, el día ocho del mes de Abril de este año de MDDCCII [1702]",
    "inv": "18646",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Pallotta, Filippo · Berterham, Jan Baptist",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160348268/160364930/11230_5D76_18646.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160348268/160364930",
    "pdf": false
  },
  "C10349": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160345533",
    "title": "Vista general de la ciudad y del puerto de BARCELONA tomada del pie de Montjouy / Vue générale de la VILLE et du PORT de BARCELONE / View of the TOWN and HARBOUR of BARCELONA",
    "inv": "18649",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Dequevauviller, François Jacques · Moulinier, Jacques",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160345533/197340817/11230_5D76_18649.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160345533/197340817",
    "pdf": false
  },
  "C10350": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1604",
    "title": "Barcelona: vista desde Montjuïc / Radirt van A. Lucas",
    "inv": "RM.215315",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Lucas, A. ; Schäfer, H. ; Eberhard, W.H. ; Heyer, J.W.",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1604/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1604"
  },
  "C10351": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347889",
    "title": "Ansicht der Stadt und des Hafens von Barcellona.",
    "inv": "18651",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Hammer",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347889/160351463/11230_5D76_18651.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347889/160351463",
    "pdf": false
  },
  "C10354": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/atles/id/1473",
    "title": "Vista de Barcelona tomada en Sarria en el jardin de los Capuchinos / Vista de una parte del puerto de Barcelona tomada de Barceloneta / Vista de la Lonja, del Palacio del Cap. Gen. De la Aduana y de la puerta de mar de Barcelonahins",
    "inv": "RL.1482_lam3/5",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Laborde, Alexandre de",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/atles:1473/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/atles/id/1473"
  },
  "C10358": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/atles/id/1473",
    "title": "Vista de Barcelona tomada en Sarria en el jardin de los Capuchinos / Vista de una parte del puerto de Barcelona tomada de Barceloneta / Vista de la Lonja, del Palacio del Cap. Gen. De la Aduana y de la puerta de mar de Barcelonahins",
    "inv": "RL.1482_lam3/5",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Laborde, Alexandre de",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/atles:1473/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/atles/id/1473"
  },
  "C10364": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/atles/id/1473",
    "title": "Vista de Barcelona tomada en Sarria en el jardin de los Capuchinos / Vista de una parte del puerto de Barcelona tomada de Barceloneta / Vista de la Lonja, del Palacio del Cap. Gen. De la Aduana y de la puerta de mar de Barcelonahins",
    "inv": "RL.1482_lam3/5",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Laborde, Alexandre de",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/atles:1473/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/atles/id/1473"
  },
  "C10366": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1602",
    "title": "Vista del Paseo Nuevo de Barcelona = Vue de la promenade Nouvelle a Barcelone = View of the New Mall at Barcelona / Dutailly del.; Godefroy fils aquafortí; Godefroy pere sculp.",
    "inv": "RM.215313",
    "rights": "Domini públic. En enllaços, reproduccions o altres usos d’aquest recurs us agraïm si citeu la font \"Institut Cartogràfic i Geològic de Catalunya (ICGC)\".",
    "credit": "Laborde, Alexandre de ; Dutailly; Godefroy, père et fils",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1602/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1602"
  },
  "C10372": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1603",
    "title": "Vista de la Plaza Nueva y de una de las puertas antiguas de Barcelona / Moulinier del.; Reville et Couché fils sculp.",
    "inv": "RM.215314",
    "rights": "Domini públic. En enllaços, reproduccions o altres usos d’aquest recurs us agraïm si citeu la font \"Institut Cartogràfic i Geològic de Catalunya (ICGC)\".",
    "credit": "Laborde, Alexandre de ; Moulinier ; Couché fils",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1603/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1603"
  },
  "C10375": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1791",
    "title": "Las casas y los muros son los que estan cautivos, no los corazones que a cada momento exhalan su lealtad, lealtad a toda prueba. Vista de la ciudad de Barcelona ocupada por los franceses y boqueada por mar por el Almirante ingles Hollowell.....",
    "inv": "RM.192772",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Corominas, José",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1791/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1791"
  },
  "C10376": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/atles/id/1472",
    "title": "Plano de la ciudad y del puerto de Barcelona = Plan de la ville et du port de Barcelone = Plan of the city and port of Barcelona",
    "inv": "RL.1482_lam2",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Laborde, Alexandre de",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/atles:1472/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/atles/id/1472"
  },
  "C10379": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161113548",
    "title": "Plano topográfico de Barcelona dedicado al Excmo. Señor Duque del Infantado por D. Juan Lopez, de varias Academias y Sociedades. Año de 1807.",
    "inv": "12554",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "López, Juan (geògraf)",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161113548/161150217/11202_C0202_12554.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161113548/161150217",
    "pdf": false
  },
  "C10380": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160351084",
    "title": "Plano de la Ciudad / Puerto y Rada / DE BARCELONA / situado el...",
    "inv": "18666",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Bauzà, F.",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160351084/160363434/11230_5D76_18666.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160351084/160363434",
    "pdf": false
  },
  "C10383": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349672",
    "title": "[Barcelona. Quarters i barris. 1818]",
    "inv": "19049",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Monfort Miquel, Antoni",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349672/197332992/11230_5D76_19049.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349672/197332992",
    "pdf": true
  },
  "C10385": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350254",
    "title": "CARTA / DEI CONTORNI DI BARCELONA / coll' indicazione delle varie posizioni occupate / nel blocco del 1808. / per servire alla Storia Militare / degli Italiani in Catalogna / del Cav. VACANI MAGGIORE nell' J. R. Corpo del Genio",
    "inv": "18960",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Vacani · Antonini, Leone",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350254/160354514/11230_5D76_18960.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350254/160354514",
    "pdf": false
  },
  "C10386": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161113645",
    "title": "Carte des environs de Barcelone; pour servir aux operations militaires de 1823",
    "inv": "2588",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Chazal",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161113645/161155374/11202_C0202_02588.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161113645/161155374",
    "pdf": false
  },
  "C10387": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161114061",
    "title": "Plan de Barcelona en 1823",
    "inv": "2564",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Redulfort",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161114061/161151739/11202_C0202_02564.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161114061/161151739",
    "pdf": false
  },
  "C10388": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349865",
    "title": "PLAN DES ENVIRONS DE BARCELONE.",
    "inv": "18851",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Hacq. · Baclesse",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349865/160359026/11230_5D76_18851.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349865/160359026",
    "pdf": false
  },
  "C10389": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349452",
    "title": "[Barcelona. Plànol urbà general i de carrers]",
    "inv": "18852",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Tardieu, Ambroise",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349452/160353733/11202_C0202_18852.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349452/160353733",
    "pdf": true
  },
  "C10390": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1605",
    "title": "Vue de Barcelone prise du pied du Mont-Joui / gravé par Ambroise Tardieu",
    "inv": "RM.215328",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Tardieu, Ambroise",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1605/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1605"
  },
  "C10407": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1887",
    "title": "Vue de Barcelonne depuis la route de Mont-joui",
    "inv": "CTCRL6671_085",
    "rights": "Domini públic. En enllaços, reproduccions o altres usos d’aquest recurs us agraïm si citeu la font \"Institut Cartogràfic i Geològic de Catalunya (ICGC)\".",
    "credit": "Bacler d'Albe, Albert-Louis",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1887/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1887"
  },
  "C10410": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177520645",
    "title": "VUE DE BARCELONNE ; VIEW OF BARCELONA",
    "inv": "17792",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Smith, William Raymond · Taylor, Isidore-Severin-Justin",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177520645/177541728/11204_C0402_17792.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177520645/177541728",
    "pdf": false
  },
  "C10414": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177515091",
    "title": "VEDUTA DE LA CITTÀ DI BARCELLONA presa dal convento de' Cappuccini sopra Sarria",
    "inv": "11544",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Falco · Fergola, Salvatore · Scalese, Vincenzo",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177515091/177540061/11204_C0402_11544.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177515091/177540061",
    "pdf": false
  },
  "C10415": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177520582",
    "title": "VEDUTA DEL FORTE DI MONT-JOUY presa dalla strada di Sarrià presso Barcellona.",
    "inv": "17795",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Fergola, Salvatore",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177520582/177557316/11204_C0402_17795.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177520582/177557316",
    "pdf": false
  },
  "C10419": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/626",
    "title": "Barcelone / Buttura del.",
    "inv": "RM.19401",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Buttura",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:626/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/626"
  },
  "C10421": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177522640",
    "title": "Vue de la ville et du port de Barcelone",
    "inv": "4985",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177522640/177557898/11204_C0402_04985.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177522640/177557898",
    "pdf": false
  },
  "C10427": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177524653",
    "title": "BARCELONA",
    "inv": "6984",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Miranda, Fernando · Ricord, Manuel",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177524653/177566419/11204_C0402_06984.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177524653/177566419",
    "pdf": false
  },
  "C10428": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/628",
    "title": "Vue de Barcelonne et du Mont Jouich",
    "inv": "RM.19403",
    "rights": "Domini públic. En enllaços, reproduccions o altres usos d’aquest recurs us agraïm si citeu la font \"Institut Cartogràfic i Geològic de Catalunya (ICGC)\".",
    "credit": "",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:628/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/628"
  },
  "C10438": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177518135",
    "title": "Vista de Barcelona des del mar",
    "inv": "6962",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Torner Germà, Miquel",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177518135/177544581/11204_C0402_06962.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177518135/177544581",
    "pdf": false
  },
  "C10446": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177528032",
    "title": "Barcelona",
    "inv": "4977",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177528032/197145651/11204_C0402_04977.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177528032/197145651",
    "pdf": false
  },
  "C10449": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349481",
    "title": "BARCELONA DESDE EL PUENTE DE LAS VIGAS. / (Camino de Horta. )",
    "inv": "18516",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Parcerisa Boada, Francesc Xavier",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349481/160365257/11230_5D76_18516.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349481/160365257",
    "pdf": false
  },
  "C10450": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177528058",
    "title": "VISTA GENERAL DE BARCELONA (desde el Puente de las Vigas camino de Horta)",
    "inv": "6966",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Álvarez, F. · Parcerisa Boada, Francesc Xavier",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177528058/177567051/11204_C0402_06966.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177528058/177567051",
    "pdf": false
  },
  "C10451": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/577",
    "title": "Vista general de Barcelona desde el puente de las Vigas camino de Horta / dibujado del natural y lit. por F.X. Parcerisa",
    "inv": "RM.94",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Parcerisa, Francesc Xavier",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:577/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/577"
  },
  "C10453": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177518191",
    "title": "LLIBRE PRIMER DE AMORS",
    "inv": "4987",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Puiggarí Llobet, Josep · Torner, Joan",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177518191/197145679/11204_C0402_04987.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177518191/197145679",
    "pdf": false
  },
  "C10455": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161112435",
    "title": "Barcelona. The Soundings by G.B. Hoffmeister, master R.N. / Spain East Coast",
    "inv": "18929",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Hoffmesiter, G.B. (cartògraf) · Walker, J. & C. (gravadors)",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161112435/161138584/11202_C0202_18929.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161112435/161138584",
    "pdf": false
  },
  "C10458": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161110037",
    "title": "Plano geométrico de la ciudad de Barcelona, levantado por el Arquitecto Mayor de la misma Dn. José Mas y Vila quien lo dedica a su Esc[elentísi]mo Ayuntamiento Const[ituciona]l",
    "inv": "18279",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Mas Vila, Josep (? - Barcelona 1855). Arquitecte ; Alabern Casas, Ramon · (1810 circa - 1868 circa). Gravador",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161110037/161147623/11202_C0202_18279.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161110037/161147623",
    "pdf": false
  },
  "C10461": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160348646",
    "title": "PLANO / de la Ciudad / DE / Barcelona",
    "inv": "18688",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Mabon",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160348646/160356081/11230_5D76_18688.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160348646/160356081",
    "pdf": false
  },
  "C10462": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/4765",
    "title": "Plano de la ciudad de Barcelona",
    "inv": "RM.301307",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Mabon, E.",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:4765/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/4765"
  },
  "C10463": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161113534",
    "title": "Plano de la ciudad de Barcelona. Manuel Saurí y José Matas. Editores. 1849",
    "inv": "2685",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161113534/161138200/11202_C0202_02685.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161113534/161138200",
    "pdf": false
  },
  "C10464": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/4651",
    "title": "Plano de la ciudad de Barcelona",
    "inv": "RM.301163",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Sauri, Manuel; Matas, Josep",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:4651/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/4651"
  },
  "C10471": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1640",
    "title": "Plano de Barcelona",
    "inv": "RM.49231",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Ramon Alabern",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1640/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1640"
  },
  "C10472": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177522249",
    "title": "Escenas de la revolución y bombardeo de Barcelona · AHCB 18931",
    "inv": "18931",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Alabern Casas, Pau · Alabern Casas, Ramon · Puiggarí Llobet, Josep",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177522249/177552719/11204_C0403_18931.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177522249/177552719",
    "pdf": true
  },
  "C10473": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177522249",
    "title": "Escenas de la revolución y bombardeo de Barcelona · AHCB 18932",
    "inv": "18932",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Alabern Casas, Pau · Alabern Casas, Ramon · Puiggarí Llobet, Josep",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177522249/177551136/11204_C0403_18932.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177522249/177551136",
    "pdf": true
  },
  "C10474": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177522249",
    "title": "Escenas de la revolución y bombardeo de Barcelona · AHCB 18933",
    "inv": "18933",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Alabern Casas, Pau · Alabern Casas, Ramon · Puiggarí Llobet, Josep",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177522249/177554041/11204_C0403_18933.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177522249/177554041",
    "pdf": true
  },
  "C10475": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177522249",
    "title": "Escenas de la revolución y bombardeo de Barcelona · AHCB 18934",
    "inv": "18934",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Alabern Casas, Pau · Alabern Casas, Ramon · Puiggarí Llobet, Josep",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177522249/177548988/11204_C0403_18934.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177522249/177548988",
    "pdf": true
  },
  "C10476": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177522249",
    "title": "Escenas de la revolución y bombardeo de Barcelona · AHCB 18935",
    "inv": "18935",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Alabern Casas, Pau · Alabern Casas, Ramon · Puiggarí Llobet, Josep",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177522249/177551021/11204_C0403_18935.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177522249/177551021",
    "pdf": true
  },
  "C10477": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177522249",
    "title": "Escenas de la revolución y bombardeo de Barcelona · AHCB 18937",
    "inv": "18937",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Alabern Casas, Pau · Alabern Casas, Ramon · Puiggarí Llobet, Josep",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177522249/177552326/11204_C0403_18937.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177522249/177552326",
    "pdf": true
  },
  "C10478": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177522249",
    "title": "Escenas de la revolución y bombardeo de Barcelona · AHCB 18936",
    "inv": "18936",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Alabern Casas, Pau · Alabern Casas, Ramon · Puiggarí Llobet, Josep",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177522249/177553740/11204_C0403_18936.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177522249/177553740",
    "pdf": true
  },
  "C10479": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177522249",
    "title": "Escenas de la revolución y bombardeo de Barcelona · AHCB 18938",
    "inv": "18938",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Alabern Casas, Pau · Alabern Casas, Ramon · Puiggarí Llobet, Josep",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177522249/177551859/11204_C0403_18938.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177522249/177551859",
    "pdf": true
  },
  "C10480": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177522898",
    "title": "VISTA MERIDIONAL DE LA CIUDAD DE BARCELONA",
    "inv": "12491",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Estruch Jordan, Domènec",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177522898/197152948/11204_C0402_12491.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177522898/197152948",
    "pdf": false
  },
  "C10481": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177520764",
    "title": "VISTA DE BARCELONA BOMBARDEADA EN 1842",
    "inv": "17775 bis",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Estruch Jordan, Domènec · Gorchs Casadevall, Tomàs",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177520764/281307259/11204_C0402_17775bis.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177520764/281307259",
    "pdf": true
  },
  "C10482": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347363",
    "title": "Vista de Barcelona bombardeada por el castillo de Montjuich, en la tarde del 3. de Diciembre de 1842.",
    "inv": "19393",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347363/160352053/11230_5D76_19393.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347363/160352053",
    "pdf": false
  },
  "C10489": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349474",
    "title": "[Barcelona. Vista de la ciutat en flames, representant els incendis de 1835]",
    "inv": "18742",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349474/160364926/11230_5D76_18742.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349474/160364926",
    "pdf": false
  },
  "C10494": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177522662",
    "title": "CATALUÑA = VISTA DE LA CIUDAD Y PUERTO DE BARCELONA",
    "inv": "6968",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Roca Sallent, Antoni",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177522662/177557928/11204_C0402_06968.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177522662/177557928",
    "pdf": false
  },
  "C10495": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177529157",
    "title": "VISTA DE LA CIUDAD DE BARCELONA",
    "inv": "17785",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Pérez, Francisco",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177529157/177567673/11204_C0402_17785.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177529157/177567673",
    "pdf": false
  },
  "C10496": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177524310",
    "title": "Vista de la ciudad y puerto de Barcelona",
    "inv": "12505",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Furnó Abad, Joaquim",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177524310/177557919/11204_C0402_12505.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177524310/177557919",
    "pdf": false
  },
  "C10497": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177522463",
    "title": "Vista de Barcelona por la parte de tierra",
    "inv": "12209",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177522463/177553777/11204_C0402_12209.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177522463/177553777",
    "pdf": false
  },
  "C10502": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177515907",
    "title": "VISTA DE BARCELONA",
    "inv": "6967",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Rodríguez, B.",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177515907/197146407/11204_C0402_06967.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177515907/197146407",
    "pdf": false
  },
  "C10503": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177528658",
    "title": "Barcelonne",
    "inv": "6982",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177528658/177567676/11204_C0402_06982.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177528658/177567676",
    "pdf": false
  },
  "C10506": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177525816",
    "title": "BARCELONA",
    "inv": "4972",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Reiss, C.",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177525816/177565186/11204_C0402_04972.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177525816/177565186",
    "pdf": false
  },
  "C10507": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177525603",
    "title": "799. Barcelona",
    "inv": "6973",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177525603/177556766/11204_C0402_06973.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177525603/177556766",
    "pdf": false
  },
  "C10511": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177519796",
    "title": "Barcelone. Barcelona",
    "inv": "12509",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Rouargue, Émile",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177519796/197153906/11204_C0402_12509.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177519796/197153906",
    "pdf": false
  },
  "C10512": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350552",
    "title": "BARCELONE. / BARCELONA.",
    "inv": "18755",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Rouarge",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350552/197364043/11230_5D76_18755.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350552/197364043",
    "pdf": false
  },
  "C10515": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1606",
    "title": "Barcelone: des de Montjuïc / Rouargue sc.",
    "inv": "RM.215342",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Rouargue Fréres",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1606/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1606"
  },
  "C10517": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177520978",
    "title": "Barcelona. Barcelona. Barcelone",
    "inv": "5000",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177520978/177553897/11204_C0402_05000.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177520978/177553897",
    "pdf": false
  },
  "C10519": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177525599",
    "title": "BARCELONE. VILLES ET CAPITALES D'EUROPE",
    "inv": "17807",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Walter, H. · Rigo frères",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177525599/177555437/11204_C0402_17807.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177525599/177555437",
    "pdf": false
  },
  "C10520": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1173",
    "title": "Barcelone",
    "inv": "RM.129488",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Rouarge del.; Ed. Williams sc",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1173/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1173"
  },
  "C10521": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/2163",
    "title": "Barcelonne : vue prise du môle",
    "inv": "RM.301310",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Rouargue, Émile (1795?-1865)",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:2163/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/2163"
  },
  "C10523": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160346346",
    "title": "VUE DE BARCELONNE.",
    "inv": "18668",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Garneray, Ambroise-Louis · Hymety",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160346346/160354645/11230_5D76_18668.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160346346/160354645",
    "pdf": false
  },
  "C10524": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349880",
    "title": "BARCELONNE / Vue prise de l'Hotel de Belle Vue. BARCELONA / Tomada de la Funda [sic] de Vista-alegre.",
    "inv": "18956",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Chapuy, Nicolas · Monthelier, Jules-Alexandre",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349880/197365154/11230_5D76_18956.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349880/197365154",
    "pdf": false
  },
  "C10525": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177521520",
    "title": "BARCELONNE; Vue prise de Barcelonnette = BARCELONA; Tomada de Barceloneta",
    "inv": "17798",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Bayot, Adolphe · Chapuy, Nicolas · Cuvillier",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177521520/177547253/11204_C0402_17798.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177521520/177547253",
    "pdf": false
  },
  "C10526": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350359",
    "title": "BARCELONNE / Place du Palais Royal. BARCELONA / Plaza del Palacio Real.",
    "inv": "18763",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Arnout, Jean Baptiste · Chapuy, Nicolas",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350359/197336626/11230_5D76_18763.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350359/197336626",
    "pdf": false
  },
  "C10527": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349849",
    "title": "BARCELONNE / Rue et Vue de la Douane. BARCELONA / Calle y Vista de la Aduana.",
    "inv": "18957",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Adam, Victor · Bichebois · Chapuy, Nicolas · Dumouza",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349849/160355956/11230_5D76_18957.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349849/160355956",
    "pdf": false
  },
  "C10528": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350679",
    "title": "BARCELONNE / Prise de la promenade publique et du grand Théatre. BARCELONA / Tomada de la Rambla y del gran Teatro.",
    "inv": "18764",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Bayot, Adolphe · Bichebois · Chapuy, Nicolas",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350679/160362014/11230_5D76_18764.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350679/160362014",
    "pdf": false
  },
  "C10533": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177525362",
    "title": "BARCELONNE = BARCELONA",
    "inv": "11943",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Bulla",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177525362/177568961/11204_C0402_11943.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177525362/177568961",
    "pdf": false
  },
  "C10534": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177521636",
    "title": "BARCELONNE; Vue prise de Barcelonnette = BARCELONA; Vista tomada de Barceloneta",
    "inv": "12470",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Turgis · Alsamora, Onofre",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177521636/197152511/11204_C0402_12470.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177521636/197152511",
    "pdf": false
  },
  "C10535": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160348760",
    "title": "BARCELONE / Pris du Quai de Barcelonette.",
    "inv": "18767",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Le Breton, Louis",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160348760/160354192/11230_5D76_18767.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160348760/160354192",
    "pdf": false
  },
  "C10540": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1183",
    "title": "Barcelona á vista de pájaro / A. Roca",
    "inv": "RM.143291",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Roca, A.",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1183/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1183"
  },
  "C10541": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177520583",
    "title": "BARCELONE; VUE PRISE AU-DESSUS DES GARES DE MATARO ET DU NORD = BARCELONA; VISTA TOMADA DESDE ENCIMA DEL RECODO DE MATARÓ Y DEL NORTE.",
    "inv": "17762",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Guesdon, Alfred",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177520583/177554119/11204_C0402_17762.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177520583/177554119",
    "pdf": false
  },
  "C10542": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177525995",
    "title": "[Barcelona. Vista aèria. En primer terme el port, més enllà la ciutat amb la muralla de mar. La Ciutadella apareix encara sencera, al fons]",
    "inv": "18474",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Guesdon, Alfred.  (Nantes, 1808-1876). Dibuix i litografia",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177525995/177556851/11204_C0402_18474%20%28MHCB%2002699%29.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177525995/177556851",
    "pdf": false
  },
  "C10543": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177528065",
    "title": "[Barcelona a vol d'ocell. La Ciutat Vella en el moment de l'enderroc de les muralles]",
    "inv": "18248",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Alsamora Peracaula, Onofre (Barcelona c. 1810 - 1880). Pintor",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177528065/254533671/11202_C0402_18248.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177528065/254533671",
    "pdf": false
  },
  "C10544": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/2164",
    "title": "Vue Générale de Barcelone : Prise du fort Montjouy = Vista General de Barcelona : tomada del Fuerte de Monjuich",
    "inv": "RM.301446",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Lebreton, Louis (1818-1866)",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:2164/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/2164"
  },
  "C10547": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177514997",
    "title": "Vista de Barcelona",
    "inv": "4986",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177514997/177542755/11204_C0402_04986.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177514997/177542755",
    "pdf": false
  },
  "C10549": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177520304",
    "title": "Barcelona. Vista general tomada del lado de la montaña",
    "inv": "11543",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Deroy, Isidore Laurent",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177520304/197148184/11204_C0402_11543.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177520304/197148184",
    "pdf": false
  },
  "C10551": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1417",
    "title": "Barcelona : muralla del mar / lithograf. par Deroy ; Becquet impresor ; E. Dardoize editor",
    "inv": "RM.171651",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Deroy ; Becquet",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1417/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1417"
  },
  "C10552": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1534",
    "title": "Barcelona : vista de la Rambla y del Teatro del Liceo / Lithograf. par Deroy ; Becquet impresor ; E. Dardoize editor",
    "inv": "RM.242431",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Deroy ; Becquet",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1534/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1534"
  },
  "C10553": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1418",
    "title": "Barcelona : Plaza Real / Lithograf. par Deroy ; Becquet impresor ; E. Dardoize editor",
    "inv": "RM.171652",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Deroy ; Becquet",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1418/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1418"
  },
  "C10554": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177524437",
    "title": "Barcelona; Plaza del Palacio",
    "inv": "13587",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Becquet frères · Deroy, Isidore Laurent",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177524437/177566217/11204_C0402_13587.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177524437/177566217",
    "pdf": false
  },
  "C10555": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177524355",
    "title": "Barcelona; Plaza del Palacio (Nº 2)",
    "inv": "13585",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Becquet frères · Deroy, Isidore Laurent",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177524355/177555491/11204_C0402_13585%20%282%29.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177524355/177555491",
    "pdf": false
  },
  "C10556": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177523282",
    "title": "Barcelona; Vista de la Aduana. 8.",
    "inv": "12402",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Becquet frères · Deroy, Isidore Laurent",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177523282/197152029/11204_C0402_12402.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177523282/197152029",
    "pdf": false
  },
  "C10562": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177529149",
    "title": "Panorama que es domina des del parterre de l'entrada principal [Manicomi de Nova Betlem].",
    "inv": "5873",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Monserdà Vidal, Enric · Sadurní Deop, Celestí",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177529149/254550386/11204_C0402_05873.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177529149/254550386",
    "pdf": false
  },
  "C10563": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177530278",
    "title": "Sense títol. [Barcelona]",
    "inv": "17813",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Verdú, J. J.",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177530278/177570825/11204_C0402_17813.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177530278/177570825",
    "pdf": false
  },
  "C10564": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177525408",
    "title": "VISTA GENERAL DE BARCELONA",
    "inv": "12487",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177525408/197152528/11204_C0402_12487.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177525408/197152528",
    "pdf": false
  },
  "C10568": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/2050",
    "title": "Vista general de la ciudad de Barcelona y de las escuadras fondeadas en su puerto, con ocasión del viaje de SS. MM. para inaugurar la Exposición Universal",
    "inv": "RM.300707",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:2050/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/2050"
  },
  "C10569": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350250",
    "title": "VISTA PANORÁMICA DE BARCELONA / Y DE LAS ESCUADRAS REUNIDAS, TOMADA CON MOTIVO DE LA EXPOSICION UNIVERSAL DE 1888.",
    "inv": "19051",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Caula, Antoni de · Mateu, José Ma. · Ramírez Torrecilla, Miguel",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350250/160353885/11230_5D76_19051.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350250/160353885",
    "pdf": false
  },
  "C10570": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349890",
    "title": "[Barcelona]",
    "inv": "19052",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Castelucho Vendrell, Antoni",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349890/160362558/11230_5D76_19052.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349890/160362558",
    "pdf": false
  },
  "C10571": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177520643",
    "title": "VISTA PANORÁMICA DE BARCELONA = Tomada de la montaña de Montjuich",
    "inv": "11534",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Gimeno, L. · Nadal, A.",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177520643/197147740/11204_C0402_11534.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177520643/197147740",
    "pdf": false
  },
  "C10572": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350471",
    "title": "[Barcelona. Vista general d'un conjunt de catorze vistes parcials de zones i monuments de la ciutat]",
    "inv": "19054",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350471/160363331/11230_5D76_19054.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350471/160363331",
    "pdf": false
  },
  "C10579": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177528008",
    "title": "VISTA GENERAL DE BARCELONA",
    "inv": "4981",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177528008/177573846/11204_C0402_04981.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177528008/177573846",
    "pdf": false
  },
  "C10593": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161111146",
    "title": "Plano topográfico de Barcelona; inclusa una parte de cada pueblo de los más inmediatos. Levantado en 1830, reformado y litografiado en 1855. Por D. Ignacio Mayans y Ferrer, Geómetra y Agrimensor Real",
    "inv": "2930",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Mayans Ferrer, Ignasi",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161111146/161136947/11202_C0202_02930.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161111146/161136947",
    "pdf": false
  },
  "C10594": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161109020",
    "title": "Plano para el ensanche de la ciudad de Barcelona aprobado por el Excmo. Ayuntamiento de dicha ciudad en sesion del 6 de abril de 1858.",
    "inv": "2589",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Garriga Roca, Miquel",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161109020/161146910/11202_C0202_02589.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161109020/161146910",
    "pdf": false
  },
  "C10595": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1805",
    "title": "Plano de Barcelona y sus alrededores: a S.M. la Reyna / I. Cerdà ; grab. por Leopoldo Rovira y D. ; Lit. Vazquez",
    "inv": "RM.267961",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Cerdà, Ildefons ; Rovira, Leopoldo",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1805/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1805"
  },
  "C10596": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161111166",
    "title": "Proyecto de Ensanche de la Ciudad de Barcelona y su puerto aprobado por el Gobierno de S. M. la Reyna. Plano de Barcelona y sus alrededores. / A S.M. la Reyna",
    "inv": "2947",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Cerdà Sunyé, Ildefons · Rovira Deloupy, Leopold",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161111166/254477577/11202_C0202_02947.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161111166/254477577",
    "pdf": false
  },
  "C10597": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1803",
    "title": "Plano de los alrededores de la ciudad de Barcelona / Ildefons Cerdà",
    "inv": "RM.267959",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Cerdà, Ildefons",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1803/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1803"
  },
  "C10598": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1804",
    "title": "Plano de los alrededores de la ciudad de Barcelona y proyecto de su reforma y ensanche / el ingeniero de caminos, canales y puertos Ildefonso Cerdà ; Pedro Roca fecit (abril de 1861)",
    "inv": "RM.267960",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Cerdà, Ildefons ; Roca, Pere",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1804/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1804"
  },
  "C10600": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160346451",
    "title": "BARCELONE",
    "inv": "18856",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Dufour, Adolphe Hippolyte · Langevin · Lefévre, F.",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160346451/160349824/11230_5D76_18856.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160346451/160349824",
    "pdf": false
  },
  "C10606": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347567",
    "title": "LAS CALLES DE BARCELONA / POR / D. VICTOR BALAGUER / PLANO / DE / BARCELONA / y de su proyectado / ENSANCHE.",
    "inv": "19056",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Tarragó, Ramon",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347567/281017194/11230_5D76_19056.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347567/281017194",
    "pdf": false
  },
  "C10607": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347873",
    "title": "BARCELONA",
    "inv": "19150",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Murray, John · Weller, Edward",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347873/160350431/11230_5D76-19150.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347873/160350431",
    "pdf": false
  },
  "C10611": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/4009",
    "title": "Plano general de Barcelona, de su ensanche y pueblos contiguos en 1877",
    "inv": "RM.281391",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Puig, Eudald",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:4009/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/4009"
  },
  "C10612": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350470",
    "title": "PLANO ANUNCIADOR / DE / BARCELONA",
    "inv": "19153",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350470/160360415/11230_5D76_19153%20001.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350470/160361317/11230_5D76_19153%20002.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350470/197409206/11230_5D76_19153%20003.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350470/160360415",
    "pdf": false
  },
  "C10613": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160348791",
    "title": "PLANO DE BARCELONA Y SU ENSANCHE.",
    "inv": "18781",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160348791/160362744/11230_5D76_18781.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160348791/160362744",
    "pdf": false
  },
  "C10614": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1600",
    "title": "Plano de Barcelona dividido en distritos y barrios aprovado en sesión de 31 de octubre de 1878",
    "inv": "RM.2291",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Jorda, José Maria",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1600/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1600"
  },
  "C10615": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/3966",
    "title": "[Plànol de Barcelona 1:40 000]  El Ensanche Ilustrado: prospecto para 1878",
    "inv": "RM.281393",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "[Castelucho]",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:3966/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/3966"
  },
  "C10617": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161112961",
    "title": "Plano de Barcelona y su ensanche 1881.",
    "inv": "2678",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Buqueras, P. (mestre d",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161112961/161150443/11202_C0202_02678.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161112961/161150443",
    "pdf": false
  },
  "C10619": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161111144",
    "title": "Plano de Barcelona y su ensanche. 1891",
    "inv": "25011",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Buqueras, P. (mestre d",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161111144/161137967/11202_C0202_25011.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161111144/161137967",
    "pdf": false
  },
  "C10621": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160346353",
    "title": "BARCELONE",
    "inv": "18857",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Erhard · Thuillier, L.",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160346353/254687550/11230_5D76_18857.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160346353/254687550",
    "pdf": false
  },
  "C10623": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349173",
    "title": "PLANO GENERAL DE BARCELONA Y SU ENSANCHE.",
    "inv": "18859",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Sala, Salvador",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349173/160361539/11230_5D76_18859.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349173/160361539",
    "pdf": false
  },
  "C10627": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347783",
    "title": "INDICATEUR DES RUES DE BARCELONE (La Ville ancienne)",
    "inv": "18783",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Sala, Salvador",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347783/160359711/11230_5D76_18783.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347783/160359711",
    "pdf": false
  },
  "C10631": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161113036",
    "title": "Barcelona 27 Enero 1885",
    "inv": "7346",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Garcia Fària, Pere",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161113036/196984269/11202_C0202_07346.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161113036/196984269",
    "pdf": false
  },
  "C10633": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347942",
    "title": "PLANO DE BARCELONA CON LA PARTE PRINCIPAL DE SU ENSANCHE.",
    "inv": "18785",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347942/160354073/11230_5D76_18785%20recte.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347942/160353546/11230_5D76_18785%20vers.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347942/160354073",
    "pdf": false
  },
  "C10634": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349471",
    "title": "Plano de Barcelona con la parte principal de su ensanche. Gran Sastreria El Cid.",
    "inv": "18786",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349471/197406898/11230_5D76_18786_recte.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349471/197404290/11230_5D76_18786_vers.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349471/197335912/11230_5D76_18786.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349471/197406898",
    "pdf": false
  },
  "C10635": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349168",
    "title": "PLANO / INDUSTRIAL Y COMERCIAL / de / BARCELONA.",
    "inv": "19394",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Calvet Boix, Joan",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349168/160365144/11230_5D76_19394.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349168/160364348/11230_5D76_19394a.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349168/160359710/11230_5D76_19394b.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349168/160365144",
    "pdf": false
  },
  "C10639": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160348656",
    "title": "PLAN / DE / BARCELONE / en 1888.",
    "inv": "18862",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160348656/197364060/11230_5D76_18862.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160348656/197364060",
    "pdf": false
  },
  "C10640": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1633",
    "title": "Plano general de Barcelona y sus alrededores",
    "inv": "RM.2480",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Leopoldo Rovira y Deloupy",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1633/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1633"
  },
  "C10644": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161109521",
    "title": "Plano de Barcelona 1888",
    "inv": "25005",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Hausermann, Rémy",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161109521/161139135/11202_C0202_25005.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161109521/161139135",
    "pdf": false
  },
  "C10645": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160351374",
    "title": "PLANO DE BARCELONA / Y SU / ENSANCHE",
    "inv": "19159",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160351374/160365052/11202_C0202_19159.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160351374/160365052",
    "pdf": false
  },
  "C10647": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349049",
    "title": "PLANO GENERAL DE BARCELONA Y SU ENSANCHE",
    "inv": "18789",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349049/197404080/11230_5D76_18789_recte.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349049/197407805/11230_5D76_18789_vers.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349049/197404080",
    "pdf": false
  },
  "C10653": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160345638",
    "title": "S. Martin de Provensals",
    "inv": "19161 (1-2)",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Falqués Urpí, Pere · Solá",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160345638/160355769/11230_5D76_19161_01.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/160345638/160354186/11230_5D76_19161_02.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160345638/160355769",
    "pdf": false
  },
  "C10655": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/2347",
    "title": "Plano de Barcelona y sus alrededores en 1890: aprobado por el Excmo. Ayuntamiento en sesión dels dia 13 de enero de 1891. Apéndice nº1 (a) / trazado por D. J. M. Serra",
    "inv": "RM.84491",
    "rights": "http://creativecommons.org/licenses/by/4.0/",
    "credit": "Serra i Pujalt, Josep Maria",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:2347/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/2347"
  },
  "C10656": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/2352",
    "title": "Plano del termino municipal de Barcelona [Apéndice nº1 (b) / [trazado por D. J.M. Serra]",
    "inv": "RM.160343",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Serra i Pujalt, Josep Maria",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:2352/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/2352"
  },
  "C10657": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/2346",
    "title": "Plano de la reforma interior de la ciudad de Barcelona: aprobada por Reales Decretos de 12 de Abril de 1887 y 14 de Julio de 1889 [Apéndice nº1 (c) / [trazado por D. J.M. Serra]",
    "inv": "RM.84488",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Serra i Pujalt, Josep Maria",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:2346/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/2346"
  },
  "C10658": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349666",
    "title": "MAPA GEOLÓGICO Y TOPOGRÁFICO DE LA PROVINCIA DE BARCELONA / SUBVENCIONADO POR LA EXCMA. DIPUTACION PROVINCIAL.",
    "inv": "19395",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Almera, Jaume · Brossa, Eduard",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349666/160363448/11230_5D76_19395.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349666/160363448",
    "pdf": false
  },
  "C10662": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161114971",
    "title": "PLANO DE CONJUNTO DEL PROYECTO DE ALCANTARILLADO",
    "inv": "20432 / 3",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Garcia Fària, Pere",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161114971/161155244/11202_02_20432%20%28Lamina_03%29.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161114971/161155244",
    "pdf": false
  },
  "C10663": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161114971",
    "title": "PLANO DETALLADO DE LA URBANIZACIÓN DE BARCELONA Y DE SU ALCANTARILLADO",
    "inv": "20432 / 4",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Garcia Fària, Pere",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161114971/161158258/11202_02_20432%20%28Lamina_04%29.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/161114971/161158251/11202_02_20432%20%28Lamina_04a%29.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/161114971/161158240/11202_02_20432%20%28Lamina_04b%29.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/161114971/161156960/11202_02_20432%20%28Lamina_04c%29.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161114971/161158258",
    "pdf": false
  },
  "C10665": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161112968",
    "title": "Plano del ensanche de Barcelona acomodado a la Guia numérica por D. José Vieta. Patente de invención por 20 años. Guia y plano necesarios a cuantos tengan asuntos, negocios o relaciones en el ensanche.",
    "inv": "2669",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Vieta, Josep",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161112968/161157040/11202_C0202_02669.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161112968/161157040",
    "pdf": false
  },
  "C10668": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/4862",
    "title": "Plano general de Barcelona, su ensanche y pueblos del llano en 1896",
    "inv": "RM.301513",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Puig, Francesc",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:4862/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/4862"
  },
  "C10674": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161111357",
    "title": "Proyecto de unificación y reforma de los pueblos del llano a la ciudad de Barcelona",
    "inv": "16421",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Alsina Amils, Ricard",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161111357/161153013/11202_C0202_16421.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161111357/161153013",
    "pdf": false
  },
  "C10675": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/161114173",
    "title": "Barcelona. Distribució de la ciutat en vint districtes (1899)",
    "inv": "12765",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Alsina Amils, Ricard",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/161114173/161159848/11202_C0202_12765.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/161114173/161159848",
    "pdf": false
  },
  "C10678": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347448",
    "title": "PLANO GENERAL / DE / BARCELONA / DE / SU ENSANCHE Y PUEBLOS DEL LLANO / EN / 1900",
    "inv": "19166",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347448/160357279/11230_5D76_19166.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347448/160357279",
    "pdf": false
  },
  "C10701": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177524733",
    "title": "Ocupación de la Ciudadela de Barcelona y Castillo de Monjui [sic] por los franceses en 29 de febrero de 1808 (...)",
    "inv": "4757",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Coromina Feralt, Josep · Fabri, Luis · Rodriguez, Antonio",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177524733/177564570/11204_C0403_04757_02.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177524733/177564570",
    "pdf": false
  },
  "C10702": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160348263",
    "title": "Destruccion de la Ynquisicion en Barcelona.",
    "inv": "18958",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Engelmann, Gottfried · Lecomte, Hippolyte",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160348263/160357629/11230_5D76_18958.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160348263/160357629",
    "pdf": false
  },
  "C10710": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/vistes/id/1810",
    "title": "Salida del Emperador Carlos V del puerto de Barcelona con poderosa Armada, para la conquista de Tunez, uno de los hechos mas gloriosos de su reinado (año 1535)",
    "inv": "RM.192760",
    "rights": "http://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Urrabieta, Vicente",
    "review": false,
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/vistes:1810/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/vistes/id/1810"
  },
  "C10711": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/177518530",
    "title": "Combat Naval de Barcelonne. 29 Septembre 1655",
    "inv": "4695",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Gudin, Jean Antoine Théodore · Chavane",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/177518530/197144568/11204_C0402_04695.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/177518530/197144568",
    "pdf": false
  },
  "C10725": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350351",
    "title": "CAREL de III Coning van Spanje... CAROLI III Hispaniarum Regis adventus Mediolanum...",
    "inv": "18840",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350351/160354766/11230_5D76_18840.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350351/160354766",
    "pdf": false
  },
  "C10729": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160349662",
    "title": "[Santa Maria del Mar. Façana principal. En primer terme hi ha gent passejant davant l'església]",
    "inv": "18841",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Bachelier, Charles-Claude · Chapuy, Nicolas",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160349662/160361720/11230_5D76_18841.pdf"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160349662/160361720",
    "pdf": true
  },
  "C10730": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160350073",
    "title": "VISTA DEL PASEO NUEVO DE LA EXPLANADA EN Barcelona ; NUEVAMENTE VARIADO Y ADORNADO DE CASCADAS Y SURTIDORES, CON 4 FIGURAS QUE REPRESENTAN LO SIGUIENTE; LA LETRA A...",
    "inv": "18842",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Desconegut",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350073/160362964/11230_5D76_18842.JPG",
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350073/160363274/11230_5D76_18842%20a.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350073/160362055/11230_5D76_18842%20b.jpg",
      "https://catalegarxiumunicipal.bcn.cat/file/download/160350073/197338504/11230_5D76_18842%20c.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160350073/160362964",
    "pdf": false
  },
  "C10734": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160348284",
    "title": "BARCELONE. LA RAMBLA",
    "inv": "18844",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Rouarge frères",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160348284/160364161/11230_5D76_18844.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160348284/160364161",
    "pdf": false
  },
  "C10736": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347677",
    "title": "CATALANS / Sur la Rambla de Barcelone.",
    "inv": "18846",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Bry, Auguste · Raffet, Auguste",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347677/160361029/11230_5D76_18846.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347677/160361029",
    "pdf": false
  },
  "C10737": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160345634",
    "title": "LA ILUSTRACION ESPAÑOLA Y AMERICANA. / SUPLEMENTO AL NÚM. XXXIX. / BARCELONA. - LA RAMBLA DE LAS FLORES. - (Dibujo del natural, por Pellicer. )",
    "inv": "18847",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Pellicer Fenyé, Josep Lluís · Rico, Bernardo",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160345634/160354043/11230_5D76_18847.JPG"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160345634/160354043",
    "pdf": false
  },
  "C10738": {
    "provider": "AHCB",
    "source": "https://catalegarxiumunicipal.bcn.cat/detail/160347957",
    "title": "BARCELONA (PASEO DE COLÓN)",
    "inv": "18848",
    "rights": "HOLD — reproduction and publication rights not assessed",
    "credit": "Kurz, Carlos",
    "review": true,
    "files": [
      "https://catalegarxiumunicipal.bcn.cat/file/download/160347957/160357634/11230_5D76_18848.jpg"
    ],
    "small": "https://catalegarxiumunicipal.bcn.cat/file/detailthumb/160347957/160357634",
    "pdf": false
  },
  "C0012": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/817/",
    "inv": "RM.3221",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:817/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/817",
    "fullWidth": 7302
  },
  "C0013": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/814/",
    "inv": "RM.3216",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:814/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/814",
    "fullWidth": 7299
  },
  "C0014": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/1150/",
    "inv": "RM.30684",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:1150/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/1150",
    "fullWidth": 7105
  },
  "C0015": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/819/",
    "inv": "RM.3223",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:819/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/819",
    "fullWidth": 7258
  },
  "C0016": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/816/",
    "inv": "RM.3220",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:816/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/816",
    "fullWidth": 7828
  },
  "C0017": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/815/",
    "inv": "RM.3218",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:815/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/815",
    "fullWidth": 7886
  },
  "C0018": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/2057/",
    "inv": "RM.30681",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:2057/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/2057",
    "fullWidth": 6410
  },
  "C0019": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/1548/",
    "inv": "RM.215336",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:1548/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/1548",
    "fullWidth": 4493
  },
  "C0020": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/818/",
    "inv": "RM.3222",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:818/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/818",
    "fullWidth": 6949
  },
  "C0021": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/2051/",
    "inv": "RM.3219",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:2051/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/2051",
    "fullWidth": 6500
  },
  "C0022": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/europa/id/2854/",
    "inv": "RL.28186-113R",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/europa:2854/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/europa/id/2854",
    "fullWidth": 6730
  },
  "C0023": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/europa/id/2857/",
    "inv": "RL.28186-163R",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/europa:2857/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/europa/id/2857",
    "fullWidth": 6720
  },
  "C0024": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/europa/id/2841/",
    "inv": "RL.28186-167R",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/europa:2841/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/europa/id/2841",
    "fullWidth": 6560
  },
  "C0025": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/1176/",
    "inv": "RM.36808",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:1176/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/1176",
    "fullWidth": 4726
  },
  "C0026": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/822/",
    "inv": "RM.3536",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:822/full/full/0/default.jpg"
    ],
    "size": 600,
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/822",
    "fullWidth": 4970
  },
  "C0027": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/823/",
    "inv": "RM.3537",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:823/full/full/0/default.jpg"
    ],
    "size": 600,
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/823",
    "fullWidth": 5230
  },
  "C0028": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/824/",
    "inv": "RM.3538",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:824/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/824",
    "fullWidth": 4856
  },
  "C0029": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/europa/id/867/",
    "inv": "RM.2854",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/europa:867/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/europa/id/867",
    "fullWidth": 5170
  },
  "C0030": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/2082/",
    "inv": "RM.249814",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:2082/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/2082",
    "fullWidth": 3475
  },
  "C0031": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/europa/id/913/",
    "inv": "RM.15378",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/europa:913/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/europa/id/913",
    "fullWidth": 6926
  },
  "C0032": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/europa/id/1035/",
    "inv": "RM.56471",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/europa:1035/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/europa/id/1035",
    "fullWidth": 7048
  },
  "C0033": {
    "provider": "LOC",
    "source": "https://www.loc.gov/resource/g3200m.gct00126/?sp=20",
    "inv": "G1006 .T5 1570 · Image 20",
    "rights": "See Library of Congress rights advisory",
    "files": [
      "https://tile.loc.gov/image-services/iiif/service:gmd:gmd3m:g3200m:g3200m:gct00126:ca000020/full/full/0/default.jpg"
    ],
    "small": "https://tile.loc.gov/image-services/iiif/service:gmd:gmd3m:g3200m:g3200m:gct00126:ca000020/full/pct:12.5/0/default.jpg",
    "medium": "https://tile.loc.gov/image-services/iiif/service:gmd:gmd3m:g3200m:g3200m:gct00126:ca000020/full/pct:25/0/default.jpg",
    "fullWidth": 7451
  },
  "C0034": {
    "provider": "LOC",
    "source": "https://www.loc.gov/resource/g3200m.gct00126/?sp=24",
    "inv": "G1006 .T5 1570 · Image 24",
    "rights": "See Library of Congress rights advisory",
    "files": [
      "https://tile.loc.gov/image-services/iiif/service:gmd:gmd3m:g3200m:g3200m:gct00126:ca000024/full/full/0/default.jpg"
    ],
    "small": "https://tile.loc.gov/image-services/iiif/service:gmd:gmd3m:g3200m:g3200m:gct00126:ca000024/full/pct:12.5/0/default.jpg",
    "medium": "https://tile.loc.gov/image-services/iiif/service:gmd:gmd3m:g3200m:g3200m:gct00126:ca000024/full/pct:12.5/0/default.jpg",
    "fullWidth": 8077
  },
  "C0035": {
    "provider": "LOC",
    "source": "https://www.loc.gov/resource/g3200m.gct00003/?sp=26",
    "inv": "G1006 .T5 1570b · Image 26",
    "rights": "See Library of Congress rights advisory",
    "files": [
      "https://tile.loc.gov/image-services/iiif/service:gmd:gmd3m:g3200m:g3200m:gct00003:or00025m/full/full/0/default.jpg"
    ],
    "small": "https://tile.loc.gov/image-services/iiif/service:gmd:gmd3m:g3200m:g3200m:gct00003:or00025m/full/pct:12.5/0/default.jpg",
    "medium": "https://tile.loc.gov/image-services/iiif/service:gmd:gmd3m:g3200m:g3200m:gct00003:or00025m/full/pct:25/0/default.jpg",
    "fullWidth": 6768
  },
  "C0036": {
    "provider": "LOC",
    "source": "https://www.loc.gov/resource/g3200m.gct00003/?sp=30",
    "inv": "G1006 .T5 1570b · Image 30",
    "rights": "See Library of Congress rights advisory",
    "files": [
      "https://tile.loc.gov/image-services/iiif/service:gmd:gmd3m:g3200m:g3200m:gct00003:or00029m/full/full/0/default.jpg"
    ],
    "small": "https://tile.loc.gov/image-services/iiif/service:gmd:gmd3m:g3200m:g3200m:gct00003:or00029m/full/pct:12.5/0/default.jpg",
    "medium": "https://tile.loc.gov/image-services/iiif/service:gmd:gmd3m:g3200m:g3200m:gct00003:or00029m/full/pct:25/0/default.jpg",
    "fullWidth": 6778
  },
  "C0037": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/1149/",
    "inv": "RM.30683",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:1149/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/1149",
    "fullWidth": 6310
  },
  "C0038": {
    "provider": "LOC",
    "source": "https://www.loc.gov/resource/gdcwdl.wdl_08978/?sp=16",
    "inv": "WDL 8978 · Image 16",
    "rights": "See Library of Congress rights advisory",
    "files": [
      "https://tile.loc.gov/image-services/iiif/service:gdc:gdcwdl:wd:l_:08:97:8:wdl_08978:img016/full/full/0/default.jpg"
    ],
    "small": "https://tile.loc.gov/image-services/iiif/service:gdc:gdcwdl:wd:l_:08:97:8:wdl_08978:img016/full/pct:3.125/0/default.jpg",
    "medium": "https://tile.loc.gov/image-services/iiif/service:gdc:gdcwdl:wd:l_:08:97:8:wdl_08978:img016/full/pct:12.5/0/default.jpg",
    "fullWidth": 9246
  },
  "C0039": {
    "provider": "LOC",
    "source": "https://www.loc.gov/resource/gdcwdl.wdl_08978/?sp=40",
    "inv": "WDL 8978 · Image 40",
    "rights": "See Library of Congress rights advisory",
    "files": [
      "https://tile.loc.gov/image-services/iiif/service:gdc:gdcwdl:wd:l_:08:97:8:wdl_08978:img040/full/full/0/default.jpg"
    ],
    "small": "https://tile.loc.gov/image-services/iiif/service:gdc:gdcwdl:wd:l_:08:97:8:wdl_08978:img040/full/pct:3.125/0/default.jpg",
    "medium": "https://tile.loc.gov/image-services/iiif/service:gdc:gdcwdl:wd:l_:08:97:8:wdl_08978:img040/full/pct:12.5/0/default.jpg",
    "fullWidth": 9440
  },
  "C0040": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/2083/",
    "inv": "RM.249815",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:2083/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/2083",
    "fullWidth": 4276
  },
  "C0042": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/801/",
    "inv": "RM.2584",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:801/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/801",
    "fullWidth": 5290
  },
  "C0043": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/2081/",
    "inv": "RM.249813",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:2081/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/2081",
    "fullWidth": 2404
  },
  "C0044": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/811/",
    "inv": "RM.3212",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:811/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/811",
    "fullWidth": 4184
  },
  "C0045": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/812/",
    "inv": "RM.3213",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:812/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/812",
    "fullWidth": 4216
  },
  "C0046": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/863/",
    "inv": "RM.4044",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:863/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/863",
    "fullWidth": 2368
  },
  "C0047": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/espanya/id/2059/",
    "inv": "RM.222301",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/espanya:2059/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/espanya/id/2059",
    "fullWidth": 3905
  },
  "C0048": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/3892/",
    "inv": "RM.297113",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:3890/full/full/0/default.jpg",
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:3891/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/3890",
    "fullWidth": 4373
  },
  "C0049": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1456/",
    "inv": "RM.215340",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1456/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1456",
    "fullWidth": 2507
  },
  "C0050": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1185/",
    "inv": "RM.4557",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1185/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1185",
    "fullWidth": 6926
  },
  "C0051": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1871/",
    "inv": "RM.182452",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1871/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1871",
    "fullWidth": 6885
  },
  "C0052": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/2974/",
    "inv": "RM.4560",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:2974/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/2974",
    "fullWidth": 7057
  },
  "C0053": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/2922/",
    "inv": "RM.282441",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:2922/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/2922",
    "fullWidth": 2667
  },
  "C0054": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1154/",
    "inv": "RM.3539",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1154/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1154",
    "fullWidth": 7121
  },
  "C0055": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1860/",
    "inv": "RM.3540",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1860/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1860",
    "fullWidth": 6858
  },
  "C0056": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1190/",
    "inv": "RM.4567",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1190/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1190",
    "fullWidth": 7435
  },
  "C0057": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1460/",
    "inv": "RM.215349",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1460/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1460",
    "fullWidth": 7292
  },
  "C0058": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1995/",
    "inv": "RM.27325",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1995/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1995",
    "fullWidth": 3162
  },
  "C0059": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1457/",
    "inv": "RM.215341",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1457/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1457",
    "fullWidth": 3216
  },
  "C0060": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1461/",
    "inv": "RM.215350",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1461/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1461",
    "fullWidth": 3296
  },
  "C0061": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1452/",
    "inv": "RM.215331",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1452/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1452",
    "fullWidth": 3210
  },
  "C0062": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1889/",
    "inv": "RM.222302",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1889/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1889",
    "fullWidth": 7121
  },
  "C0063": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1869/",
    "inv": "RM.30682",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1869/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1869",
    "fullWidth": 7867
  },
  "C0064": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1795/",
    "inv": "RM.195813",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1795/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1795",
    "fullWidth": 7457
  },
  "C0065": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1462/",
    "inv": "RM.215351",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1462/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1462",
    "fullWidth": 7422
  },
  "C0066": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1451/",
    "inv": "RM.215329",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1451/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1451",
    "fullWidth": 4548
  },
  "C0067": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1465/",
    "inv": "RM.215355",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1465/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1465",
    "fullWidth": 7328
  },
  "C0068": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1192/",
    "inv": "RM.4570",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1192/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1192",
    "fullWidth": 6945
  },
  "C0069": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1878/",
    "inv": "RM.215357",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1878/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1878",
    "fullWidth": 7997
  },
  "C0070": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1769/",
    "inv": "RM.4550",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1769/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1769",
    "fullWidth": 6840
  },
  "C0071": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1886/",
    "inv": "RM.248376",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1886/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1886",
    "fullWidth": 7642
  },
  "C0072": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1191/",
    "inv": "RM.4569",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1191/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1191",
    "fullWidth": 7874
  },
  "C0073": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1205/",
    "inv": "RM.6102",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1205/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1205",
    "fullWidth": 7338
  },
  "C0074": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1468/",
    "inv": "RM.215362",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1468/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1468",
    "fullWidth": 9300
  },
  "C0075": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1890/",
    "inv": "RM.8581",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1890/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1890",
    "fullWidth": 7457
  },
  "C0076": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1198/",
    "inv": "RM.4827",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1198/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1198",
    "fullWidth": 7727
  },
  "C0077": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1880/",
    "inv": "RM.215360",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1880/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1880",
    "fullWidth": 8031
  },
  "C0078": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1453/",
    "inv": "RM.215332",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1453/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1453",
    "title": "Barcelonne, ville et port fameux d’Espagne",
    "fullWidth": 4198
  },
  "C0079": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1862/",
    "inv": "RM.4161",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1862/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1862",
    "fullWidth": 8263
  },
  "C0080": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1431/",
    "inv": "RM.215223",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1431/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1431",
    "fullWidth": 7603
  },
  "C0081": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1162/",
    "inv": "RM.3984",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1162/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1162",
    "title": "Plan du siège de Barcelone · Coastal sheet",
    "fullWidth": 9300
  },
  "C0082": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1479/",
    "inv": "RM.215776",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1479/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1479",
    "title": "Plan du siège de Barcelone · City and coast",
    "fullWidth": 4344
  },
  "C0083": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1825/",
    "inv": "RM.4128",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1825/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1825",
    "fullWidth": 3074
  },
  "C0084": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1183/",
    "inv": "RM.4554",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1183/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1183",
    "fullWidth": 7738
  },
  "C0085": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1169/",
    "inv": "RM.4134",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1169/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1169",
    "fullWidth": 9300
  },
  "C0086": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1473/",
    "inv": "RM.215368",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1473/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1473",
    "fullWidth": 7773
  },
  "C0087": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/2139/",
    "inv": "RM.215369",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:2139/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/2139",
    "fullWidth": 4416
  },
  "C0088": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1189/",
    "inv": "RM.4566",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1189/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1189",
    "fullWidth": 9151
  },
  "C0089": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1200/",
    "inv": "RM.4867",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1200/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1200",
    "fullWidth": 7949
  },
  "C0090": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1173/",
    "inv": "RM.4157",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1173/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1173",
    "fullWidth": 6750
  },
  "C0091": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1799/",
    "inv": "RM.215374",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1799/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1799",
    "fullWidth": 5763
  },
  "C0092": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1998/",
    "inv": "RM.236059",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1998/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1998",
    "fullWidth": 3453
  },
  "C0093": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/2943/",
    "inv": "RM.282342",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:2943/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/2943",
    "fullWidth": 7699
  },
  "C0094": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/3081/",
    "inv": "RM.292394",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:3081/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/3081",
    "fullWidth": 8153
  },
  "C0095": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1443/",
    "inv": "RM.215317",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1443/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1443",
    "fullWidth": 3557
  },
  "C0096": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1186/",
    "inv": "RM.4558",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1186/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1186",
    "fullWidth": 7934
  },
  "C0097": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1455/",
    "inv": "RM.215339",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1455/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1455",
    "fullWidth": 4201
  },
  "C0098": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1163/",
    "inv": "RM.3987",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1163/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1163",
    "fullWidth": 1977
  },
  "C0099": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1775/",
    "inv": "RM.4539",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1775/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1775",
    "fullWidth": 8260
  },
  "C0100": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1767/",
    "inv": "RM.4545",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1767/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1767",
    "fullWidth": 5555
  },
  "C0101": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1428/",
    "inv": "RM.215217",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1428/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1428",
    "fullWidth": 6741
  },
  "C0102": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1420/",
    "inv": "RM.184969",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1420/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1420",
    "fullWidth": 5279
  },
  "C0103": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1782/",
    "inv": "RM.30678",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1782/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1782",
    "fullWidth": 6363
  },
  "C0104": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/3455/",
    "inv": "RM.293539",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:3455/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/3455",
    "fullWidth": 11799
  },
  "C0105": {
    "provider": "ICGC",
    "source": "https://cartotecadigital.icgc.cat/digital/collection/catalunya/id/1863/",
    "inv": "RM.4553",
    "rights": "Public Domain Mark 1.0",
    "files": [
      "https://cartotecadigital.icgc.cat/iiif/2/catalunya:1863/full/full/0/default.jpg"
    ],
    "small": "https://cartotecadigital.icgc.cat/utils/getthumbnail/collection/catalunya/id/1863",
    "fullWidth": 7908
  },
  "C0041": {
    "provider": "e-rara",
    "source": "https://doi.org/10.3931/e-rara-107907",
    "inv": "UB Bern · 107907",
    "files": [
      "https://www.e-rara.ch/i3f/v20/28779789/full/full/0/default.jpg"
    ],
    "small": "https://www.e-rara.ch/download/webcache/1000/28779789",
    "rights": "Public Domain Mark 1.0",
    "fullWidth": 8411
  }
};
