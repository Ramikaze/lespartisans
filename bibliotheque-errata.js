// Observations relues dans les éditions de Bostani. Chaque ligne indique le texte source,
// la correction proposée et, pour les PDF, la page physique de la première occurrence.
const BIBLIOTHEQUE_ERRATA = {
  "2": [
    ["quelques uns", "quelques-uns", null],
    ["soit-disant", "soi-disant", null],
    ["elles-même", "elles-mêmes", null]
  ],
  "3": [
    ["quelque soient la puissance", "quelles que soient la puissance", null],
    ["quelque soit l'issue", "quelle que soit l’issue", null],
    ["entre autre", "entre autres", null],
    ["du mouvement de de Â'ichah", "du mouvement d’Â'ichah", null]
  ],
  "5": [
    ["venter les mérites", "vanter les mérites", null]
  ],
  "6": [
    ["humainté", "humanité", null],
    ["Sourtae", "Sourate", null],
    ["lorsuqe", "lorsque", null],
    ["cellle", "celle", null],
    ["Prophhète", "Prophète", null],
    ["ttémoin", "témoin", null],
    ["meprise", "méprise", null],
    ["porpos", "propos", null],
    ["pas de de contester", "pas de contester", null],
    ["(qadhâ') et et le", "(qadhâ') et le", null]
  ],
  "7": [
    ["apppliquent", "appliquent", null],
    ["attteste", "atteste", null]
  ],
  "9": [
    ["sufrace", "surface", 29],
    ["orgeuilleux", "orgueilleux", 57],
    ["jusqu'a ce", "jusqu’à ce", 14]
  ],
  "10": [
    ["apppliquent", "appliquent", null],
    ["terrre", "terre", null],
    ["attteste", "atteste", null],
    ["exempels", "exemples", null],
    ["recoommandée", "recommandée", null]
  ],
  "11": [
    ["quelques uns", "quelques-uns", null],
    ["quatres", "quatre", null]
  ],
  "12": [
    ["quelques uns", "quelques-uns", null]
  ],
  "13": [
    ["quelque soit leur véracité", "quelle que soit leur véracité", null]
  ],
  "16": [
    ["dilemne", "dilemme", null]
  ],
  "17": [
    ["Juirsconsultes", "Jurisconsultes", null],
    ["ssocial", "social", null]
  ],
  "18": [
    ["autorisnat", "autorisant", null]
  ],
  "19": [
    ["quelque soit le type", "quel que soit le type", null],
    ["peut importe", "peu importe", null],
    ["quelque soit l'obligation", "quelle que soit l’obligation", null]
  ],
  "21": [
    ["premeir", "premier", null],
    ["quelque soit l'époque", "quelle que soit l’époque", null],
    ["quelque soit le service", "quel que soit le service", null],
    ["quelque soit leur bord", "quel que soit leur bord", null],
    ["entre autre", "entre autres", null]
  ],
  "22": [
    ["quelque soit son testament", "quel que soit son testament", null],
    ["vivaient dans dans un", "vivaient dans un", null],
    ["déportarion", "déportation", null]
  ],
  "27": [
    ["had to to be", "had to be", null]
  ],
  "30": [
    ["occassions", "occasions", null],
    ["jusqu'a ce", "jusqu’à ce", null]
  ],
  "31": [
    ["entre autre", "entre autres", null]
  ],
  "33": [
    ["entre autre", "entre autres", null]
  ],
  "34": [
    ["surrérogatoires", "surérogatoires", null]
  ],
  "36": [
    ["reocmmandé", "recommandé", null],
    ["factuer", "facteur", null]
  ],
  "37": [
    ["Ddemande", "Demande", null],
    ["eux-même", "eux-mêmes", null],
    ["quarte vingt-treize", "quatre-vingt-treize", null]
  ],
  "39": [
    ["quelque soit son degré", "quel que soit son degré", null],
    ["quelque soit la diversité", "quelle que soit la diversité", null]
  ],
  "40": [
    ["tremes", "termes", null],
    ["transprot", "transport", null],
    ["derneir", "dernier", null]
  ],
  "43": [
    ["naît pour pour le", "naît pour le", null]
  ],
  "44": [
    ["voilent le cur", "voilent le cœur", null]
  ],
  "47": [
    ["Miséricordiuex", "Miséricordieux", null],
    ["accrodant", "accordant", null],
    ["reviver", "revivre", null],
    ["contart", "contrat", null],
    ["renofrce", "renforce", null],
    ["conisdérer", "considérer", null],
    ["appellant", "appelant", null],
    ["assiste-le dans dans la", "assiste-le dans la", null],
    ["système de de l’époque", "système de l’époque", null]
  ],
  "48": [
    ["guérisson", "guérison", null],
    ["bienfiat", "bienfait", null],
    ["que le le renoncement", "que le renoncement", null],
    ["lors de de la", "lors de la", null],
    ["maladies, et et demandez-lui", "maladies, et demandez-lui", null]
  ],
  "49": [
    ["rappporta", "rapporta", null]
  ],
  "52": [
    ["leur pères", "leurs pères", null],
    ["donnez leur", "donnez-leur", null],
    ["repartir les biens", "répartir les biens", null],
    ["a moins qu’elles", "à moins qu’elles", null],
    ["viennent a commettre", "viennent à commettre", null],
    ["periode de veuvage appele", "période de veuvage appelée", null],
    ["allusion a une", "allusion à une", null],
    ["sauf a leur", "sauf à leur", null],
    ["convenables.Et", "convenables. Et", null],
    ["qu’a l’expiration", "qu’à l’expiration", null],
    ["garde a lui", "garde à lui", null],
    ["en enceinte", "enceinte", null],
    ["charge complète a la femme", "charge complète à la femme", null],
    ["a propos de la période", "à propos de la période", null],
    ["mois.De même", "mois. De même", null],
    ["quant a celles", "quant à celles", null],
    ["celles qui sont enceinte", "celles qui sont enceintes", null],
    ["tous ce qui", "tout ce qui", null],
    ["le désire de la voir", "le désir de la voir", null],
    ["pouvoir a ses besoins", "pourvoir à ses besoins", null],
    ["a défaut au plus proche", "à défaut au plus proche", null],
    ["religion patriacat", "religion patriarcale", null],
    ["l’age", "l’âge", null],
    ["Philosophie du patriacat", "Philosophie du patriarcat", null],
    ["Etant donne que", "Étant donné que", null],
    ["cette tache reviennent a la femme", "cette tâche revienne à la femme", null],
    ["au cas décès", "en cas de décès", null],
    ["tel est sans souhait", "tel est son souhait", null],
    ["grand- père", "grand-père", null],
    ["priorité est accordé", "priorité est accordée", null],
    ["retirée a toute personne", "retirée à toute personne", null],
    ["personne a qui", "personne à qui", null],
    ["la garde est mineur", "la garde est mineure", null],
    ["il est recommande", "il est recommandé", null],
    ["Lorsque l’on sens", "Lorsque l’on sent", null],
    ["que peut de temps a vivre", "que peu de temps à vivre", null],
    ["ont toujours priorités", "ont toujours priorité", null],
    ["dans la mesure ou il", "dans la mesure où il", null],
    ["deux premiers prélèvement", "deux premiers prélèvements", null],
    ["est exclus de l’héritage", "est exclu de l’héritage", null],
    ["le tribunal a décide", "le tribunal a décidé", null],
    ["il était déjà constitue", "il était déjà constitué", null],
    ["il est exclut", "il est exclu", null],
    ["Ascendants males", "Ascendants mâles", null],
    ["Descendants males", "Descendants mâles", null],
    ["l’arrière grand-père", "l’arrière-grand-père", null],
    ["l’arrière petit fils", "l’arrière-petit-fils", null],
    ["arrière petit-fils", "arrière-petit-fils", null],
    ["Collatéraux éloignes", "Collatéraux éloignés", null],
    ["n’a pas laisse", "n’a pas laissé", null],
    ["Il te demandent", "Ils te demandent", null],
    ["a été decrete.Dis", "a été décrété. Dis", null],
    ["la moitie", "la moitié", null],
    ["égale a celle", "égale à celle", null],
    ["sœurs.Allah", "sœurs. Allah", null],
    ["les parents éloignent héritent", "les parents éloignés héritent", null],
    ["des parents éloignes", "des parents éloignés", null],
    ["(1/2) est tire", "(1/2) est tirée", null],
    ["(1/3) est tire", "(1/3) est tiré", null],
    ["(1/4) est tire", "(1/4) est tiré", null],
    ["(1/6) est tire", "(1/6) est tiré", null],
    ["L a fille à une part", "La fille a une part", null],
    ["une part équivalent a celle", "une part équivalant à celle", null],
    ["L e garçon", "Le garçon", null],
    ["une de ses part", "une de ses parts", null],
    ["ou a la femme", "ou à la femme", null],
    ["Au cas ou il y a", "Au cas où il y a", null],
    ["sera partage entre elles", "sera partagé entre elles", null],
    ["d’enfant male", "d’enfant mâle", null],
    ["un enfant male", "un enfant mâle", null],
    ["n’ayany pas", "n’ayant pas", null],
    ["ni fere", "ni frère", null],
    ["se trouve liquidee", "se trouve liquidée", null],
    ["rien a hériter", "rien à hériter", null],
    ["sans préjudice a quiconque", "sans préjudice à quiconque", null],
    ["offrez leur", "offrez-leur", null],
    ["parlez leur", "parlez-leur", null]
  ],
  "56": [
    ["rappeller", "rappeler", null],
    ["accopmlir", "accomplir", null],
    ["Seignuer", "Seigneur", null],
    ["reocmmandé", "recommandé", null],
    ["factuer", "facteur", null],
    ["appyuant", "appuyant", null],
    ["ennemmis", "ennemis", null],
    ["Muhammad et et envoies-en", "Muhammad et envoies-en", null],
    ["que le le mois", "que le mois", null],
    ["qui est est révélé", "qui est révélé", null],
    ["besoins et et y", "besoins et y", null],
    ["Toi Qui qui subviens", "Toi Qui subviens", null],
    ["l’écho de de cet", "l’écho de cet", null],
    ["de l’effecteur", "de l’effectuer", null]
  ],
  "58": [
    ["Intorduction", "Introduction", null]
  ],
  "59": [
    ["Qautre", "Quatre", 5],
    ["succcesseur", "successeur", 59],
    ["direcetment", "directement", 139],
    ["Ccelui", "Celui", 220],
    ["complié", "compilé", 280],
    ["Si il", "S’il", 194],
    ["nomination des des Quatre", "nomination des Quatre", 8],
    ["aussi que que les", "aussi que les", 175],
    ["sens. Les les gens", "sens. Les gens", 213],
    ["Qui que que Tu", "Qui que Tu", 221],
    ["ennemis de de l'archange", "ennemis de l'archange", 230],
    ["fier et et Ibn", "fier et Ibn", 248]
  ],
  "60": [
    ["Ccelui", "Celui", 53],
    ["conviancre", "convaincre", 126],
    ["appyuer", "appuyer", 136],
    ["erronnée", "erronée", 151],
    ["siants", "saints", 159],
    ["quelques uns", "quelques-uns", 59],
    ["est-il de de ‘Alî", "est-il de ‘Alî", 17],
    ["Musulmans, dans dans l'ensemble,", "Musulmans, dans l'ensemble,", 59],
    ["Allah et et successeur", "Allah et successeur", 79],
    ["pas la la communauté", "pas la communauté", 87],
    ["256 et et al-ltqân,", "256 et al-ltqân,", 123],
    ["preuve de de sa", "preuve de sa", 139],
    ["Coran et et déchiffrer", "Coran et déchiffrer", 153],
    ["(AS) de de la", "(AS) de la", 171]
  ],
  "61": [
    ["Qautre", "Quatre", 5],
    ["nautre", "nature", 5],
    ["proclammer", "proclamer", 21],
    ["cosntitue", "constitue", 59],
    ["repsectivement", "respectivement", 65],
    ["clairvoynace", "clairvoyance", 85],
    ["parmis", "parmi", 56],
    ["quelques uns", "quelques-uns", 71],
    ["quatres", "quatre", 105],
    ["qui est est étrange,", "qui est étrange,", 18],
    ["dans le le mariage", "dans le mariage", 59],
    ["sortir et et donna", "sortir et donna", 64],
    ["Coran et et du", "Coran et du", 100],
    ["pas que que le", "pas que le", 118],
    ["amr\" et et on", "amr\" et on", 150]
  ],
  "63": [
    ["transforamtion", "transformation", 57],
    ["soicété", "société", 59],
    ["adpetes", "adeptes", 63],
    ["appellant", "appelant", 70],
    ["donnnées", "données", 79],
    ["polythésites", "polythéistes", 83],
    ["oppositiion", "opposition", 84],
    ["chauqe", "chaque", 85],
    ["comabt", "combat", 86],
    ["appyuant", "appuyant", 90],
    ["puisuqe", "puisque", 90],
    ["sloidité", "solidité", 93],
    ["combiniason", "combinaison", 107],
    ["importancce", "importance", 107],
    ["développemment", "développement", 109],
    ["peut importe", "peu importe", 142],
    ["linguistique de de Fatima", "linguistique de Fatima", 10],
    ["que les les vocables", "que les vocables", 66],
    ["soutien de de son", "soutien de son", 78],
    ["l’envoi de de \"son", "l’envoi de \"son", 78],
    ["lien que que la", "lien que la", 85],
    ["chose que que nous", "chose que nous", 87]
  ],
  "64": [
    ["au lieu d avoir", "au lieu d’avoir", 9]
  ]
};
