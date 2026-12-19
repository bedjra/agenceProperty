// Fichier complet : à enregistrer sous js/galerie.js
// et à charger APRÈS agence.js : <script src="js/galerie.js"></script>
// (dans index.html ET dans appartements.html)

// =====================================================
//  GALERIE : tri alphabétique des appartements
// =====================================================
(function () {
  var grid = document.querySelector('.apt-grid');
  if (!grid) return;

  var tiles = Array.prototype.slice.call(grid.querySelectorAll('.apt-tile'));

  function key(tile) {
    // utilise data-sort si présent, sinon le nom du lieu affiché
    var txt = tile.dataset.sort ||
      tile.querySelector('.apt-over-loc').textContent;
    return txt
      .trim()
      .replace(/^(à côté de|a cote de|près de)\s+/i, ''); // "À côté de CERFER" -> "CERFER"
  }

  tiles.sort(function (a, b) {
    return key(a).localeCompare(key(b), 'fr', { sensitivity: 'base' });
  });

  tiles.forEach(function (t) { grid.appendChild(t); });
})();

// =====================================================
//  GALERIE : traductions FR + EN
// =====================================================
Object.assign(I18N.fr, {
  'nav.gallery': 'Galerie',
  'gal.title': 'Galerie',
  'gal.intro': 'Nos appartements meublés et un aperçu de nos prestations.',
  'gal.more': 'Voir +',

  // --- Textes communs ---
  'gal.night': '/ nuitée',
  'gal.day': '/ jour',
  'gal.month': '/ mois',
  'gal.monthAll': '/ mois, tous frais inclus',
  'gal.deposit': "Caution d'entrée",
  'gal.book': 'Réserver sur WhatsApp',
  'gal.contact': 'Contacter sur WhatsApp',
  'gal.quote': 'Demander un devis',
  'gal.included': 'Services inclus dans le tarif de location :',
  'gal.inc.title': 'Inclus :',
  'wa.quote': "Bonjour L'AGENCE, je souhaite un devis pour l'ameublement.",

  // --- Appartement 1 : Agoè Minamadou ---
  'gal.a1.tag': 'Haut standing',
  'gal.a1.title': 'Appartement meublé, 1 chambre salon',
  'gal.a1.loc': 'Agoè Minamadou, en bordure de la voie goudronnée, à côté du supermarché Le Champion',
  'gal.inc1': 'Agent de sécurité',
  'gal.inc2': "Agent d'entretien",

  // --- Appartement 2 : Avédji ---
  'gal.a2.tag': 'Meublé',
  'gal.a2.title': "Chambre salon meublé, rez-de-chaussée d'une villa basse",
  'gal.a2.loc': 'Avédji, en bordure de goudron, près du restaurant Opéra',

  // --- Appartement 3 : Studio, Avédji Léo 2000 ---
  'gal.a3.title': 'Studio meublé à Avédji Léo 2000',

  // --- Appartement 4 : Studio, Adidogomé Madiba ---
  'gal.a4.title': 'Deux chambres salon meublé à Adidogomé Madiba',

  // --- Appartement 5 : Djagblé ---
  'gal.a5.tag': 'Nouvelle construction',
  'gal.a5.title': 'Nouvelle construction à Djagblé',
  'gal.a5.loc': 'Djagblé, non loin du lycée, à 200 m du goudron',
  'gal.a5.desc': 'Nouvelle construction : pièces, WC, douche et cuisine internes. Finition en cours.',
  'gal.a5.i1': 'Avance et caution : 8 mois',
  'gal.a5.i2': 'Visite : Gratuite',
  'gal.a5.i3': "Frais d'agence : 1 mois",

  // --- Appartement 6 : 2 chambres salon, Avédji ---
  'gal.a6.tag': '2 chambres salon',
  'gal.a6.locShort': 'Avédji, von face à la pharmacie Apollon',
  'gal.a6.title': 'Appartement de 2 chambres salon à Avédji',
  'gal.a6.loc': 'Avédji, dans le von face à la pharmacie Apollon',
  'gal.a6.inc1': 'Gardien de nuit',
  'gal.a6.inc2': 'Garage pour voiture et moto',
  'gal.a6.inc3': 'Forage',
  'gal.a6.i1': 'Caution : 4 mois',
  'gal.a6.i2': 'Avance : 2 mois',
  'gal.a6.i3': 'Commission : 1 mois',

  // --- Appartements 7 à 12 ---
  'gal.a7.tag': 'Disponible',
  'gal.a7.loc': 'À côté de CERFER',
  'gal.a7.title': 'Appartement disponible à côté de CERFER',
  'gal.a8.title': 'Chambre salon, même immeuble à côté de CERFER',
  'gal.a9.title': 'Logement disponible à Sito Aéroport',
  'gal.a10.title': 'Logement disponible à Avédji',
  'gal.a10.locShort': 'Avédji, pas loin de la pharmacie Apollon',
  'gal.a11.title': 'Chambre salon à la journée',
  'gal.a12.title': '2 chambres salon à la journée',

  // --- Appartement 13 : Avédji (nuitée, non affiché pour le moment) ---
  'gal.a13.title': 'Logement disponible à Lomé, Avédji',
  'gal.a13.locShort': 'Lomé, Avédji',

  // --- Appartement 14 : Avénou, station T-oil ---
  'gal.a14.title': 'Chambre salon meublé à Avénou',
  'gal.a14.loc': 'Avénou, à la station-service T-oil',
  'gal.a14.locShort': 'Avénou, station T-oil',

  // --- Appartement 15 : Agoè Assiyéyé ---
  'gal.a15.title': "Studio meublé à l'étage à Agoè Assiyéyé",

  // --- Appartement 16 : Adidoadin ---
  'gal.a16.title': '2 chambres salon meublé à Adidoadin',

  // --- Appartement 17 : Studio, Adidoadin ---
  'gal.a17.tag': 'Studio',
  'gal.a17.title': 'Studio meublé à Adidoadin',

  // --- Appartement 18 : Adidogomé Avénou ---
  'gal.a18.tag': 'Haut standing',
  'gal.a18.title': "Luxueux appartement meublé à l'étage, 3 à 4 chambres salon",
  'gal.a18.loc': "Adidogomé Avénou, à l'étage",
  'gal.a18.desc': 'Appartement meublé haut standing, tout neuf, de 3 à 4 chambres salon. Disponible, en direct.',
  'gal.a18.rent3': '/ mois, 3 chambres',
  'gal.a18.rent4': '/ mois, 4 chambres',
  'gal.a18.i1': 'Caution : 100 000 F',
  'gal.a18.i2': 'Visite : 5 000 F',
  'gal.a18.i3': 'Honoraires : 25 % (court séjour)',
  'gal.a18.i4': 'Honoraires : 1 mois (long séjour)',

  // --- Appartement 19 : Résidence 5 chambres, Adidogomé Sagbado ---
  'gal.a19.tag': '5 chambres',
  'gal.a19.title': 'Résidence meublée avec grand espace, 5 chambres climatisées',
  'gal.a19.loc': 'Adidogomé Sagbado, après la station Yatt & Co, à 5 minutes du goudron',
  'gal.a19.desc': "Résidence meublée composée de 5 chambres climatisées, chacune avec sa salle d'eau. Salon avec salle à manger, coin buanderie avec machine à laver. Garage disponible pour plusieurs voitures.",
  'gal.a19.week': '/ semaine',
  'gal.a19.p1': '/ 1 semaine',
  'gal.a19.p2': '/ 2 semaines',
  'gal.a19.p3': '/ 3 semaines',
  'gal.a19.p4': '/ 1 mois',
  'gal.a19.i1': 'Caution : 100 000 F remboursable',
  'gal.a19.i3': 'Honoraires : 25 % (court séjour)',
  'gal.a19.i4': 'Honoraires : 1 mois (long séjour)',

  // --- Appartement 20 : Villa 2 chambres salon, Avedji Cito ---
  'gal.a20.tag': 'Villa meublée',
  'gal.a20.month': '/ mois',
  'gal.a20.title': 'Villa meublée à cour unique, 2 chambres salon',
  'gal.a20.loc': 'Avedji Cito, à 150 mètres du goudron',
  'gal.a20.desc': 'Villa meublée à cour unique de 2 chambres salon, avec WC douche, cuisine et machine à laver. Garage et espace jardin.',
  'gal.a20.rent': '/ mois',
  'gal.a20.i1': 'Caution : 50 000 F',
  'gal.a20.i2': 'Visite : payante',
  'gal.a20.i3': 'Honoraires : 25 % (court séjour)',
  'gal.a20.i4': 'Honoraires : 1 mois (long séjour)',

  // --- Appartement 21 : Agoè Logopé ---
  'gal.a21.title': "Chambre salon meublé à l'étage à Agoè Logopé",
  'gal.a21.loc': 'Agoè Logopé, non loin de la pharmacie BOAD-LOI',
  'gal.a21.rent': '/ mois',

    // --- Appartement 22 : Agoè Logopé, rez-de-chaussée ---
  'gal.a22.title': '2 chambres salon meublé au rez-de-chaussée à Agoè Logopé',
  'gal.a22.loc': 'Agoè Logopé, non loin de la pharmacie BOAD-LOI',
  'gal.a22.rent': '/ mois',

  // --- Appartement 23 : Avédji Coconut ---
  'gal.a23.title': 'Appartement haut standing, 2 chambres salon avec grande terrasse à Avédji',
  'gal.a23.loc': 'Avédji Coconut, École Roitelet, à 300 m du goudron',
  'gal.a23.desc': 'Salon très spacieux, douche interne, cuisine bien équipée, machine à laver et grande terrasse pour vos moments de détente.',
  'gal.a23.deposit': 'Caution : 100 000 F remboursable',
  'gal.a23.visit': 'Visite : 5 000 F',
  'gal.a23.fees': "Frais d'agence : 25 % (court séjour), 1 mois (long séjour)",

  
    // --- Appartement 24 : Cacavéli ---
  'gal.a24.title': 'Appartement disponible à Cacavéli',
  'gal.a24.loc': 'Cacavéli',
  'gal.a24.desc': 'Appartement disponible à Cacavéli. Contactez-nous pour plus de détails.',
  

    // --- Appartement 25 : Agoè Cacavéli, bon standing ---
  'gal.a25.tag': 'Bon standing',
  'gal.a25.title': 'Appartement meublé bon standing, 2 chambres salon à Agoè Cacavéli',
  'gal.a25.loc': 'Agoè Cacavéli, à 40 m du goudron',
  'gal.a25.desc': 'Appartement meublé bon standing au rez-de-chaussée : 2 chambres salon, WC douche, cuisine et chauffe-eau. Garage disponible.',
  'gal.a25.i1': 'Caution : 50 000 F, remboursable',
  'gal.a25.i2': 'Visite : 5 000 F',
  'gal.a25.i3': "Frais d'agence : 25 % (court séjour)",
  'gal.a25.i4': "Frais d'agence : 1 mois (long séjour)",


    // --- Appartement 26 : Adidogomé Wognomé, luxueux ---
  'gal.a26.tag': 'Luxueux',
  'gal.a26.title': 'Luxueux appartement meublé, chambre salon à Adidogomé Wognomé',
  'gal.a26.loc': 'Adidogomé Wognomé, à 200 m du goudron',
  'gal.a26.desc': 'Luxueux appartement meublé : chambre salon, chauffe-eau dans la douche et télévision dans la chambre. Disponible directement.',
  'gal.a26.i1': 'Caution : 50 000 F, remboursable',
  'gal.a26.i2': 'Visite : 5 000 F',
  'gal.a26.i3': "Frais d'agence : 25 % (court séjour)",
  'gal.a26.i4': "Frais d'agence : 1 mois (long séjour)",

  
  // --- Appartement 27 : Adidogomé Mokpokpo, villa avec jacuzzi --- (FR)
  'gal.a27.tag': 'Villa',
  'gal.a27.title': 'Spacieuse villa meublée avec jacuzzi, 3 chambres à Adidogomé',
  'gal.a27.loc': 'Adidogomé, à côté de la cité Mokpokpo, à une minute du goudron',
  'gal.a27.desc': 'Spacieuse villa meublée avec jacuzzi : trois chambres, un grand salon muni d\'un mini bar, un grand espace jardin et une superbe terrasse.',
  'gal.a27.i1': 'Caution : 100 000 F, remboursable',
  'gal.a27.i2': 'Visite : 5 000 F',
  'gal.a27.i3': 'Frais d\'agence : 25 % (court séjour)',
  'gal.a27.i4': 'Frais d\'agence : 1 mois (long séjour)',


  // --- Appartement 28 : Togo 2000, appartement meublé chic --- (FR)
  'gal.a28.tag': 'Chic',
  'gal.a28.title': 'Appartement meublé chic, chambre salon à l\'étage d\'une villa à Togo 2000',
  'gal.a28.loc': 'Togo 2000, derrière la foire, non loin de l\'aéroport',
  'gal.a28.desc': 'Nouvel appartement fraîchement meublé, bien chic : chambre salon à l\'étage d\'une villa, salle d\'eau interne et cuisine équipée. Générateur de secours disponible, électricité Cashpower et service d\'entretien.',
  'gal.a28.i1': 'Caution : 30 000 F, récupérable',
  'gal.a28.i2': 'Frais d\'agence : 25 %',


  // --- Vidéos ---
  'gal.v.title': 'Nos vidéos',

  'gal.v3.title': "Appartement meublé à l'étage, chambre salon tout interne",
  'gal.v3.f1': 'Terrasse',
  'gal.v3.f2': 'Machine à laver',
  'gal.v3.f3': 'Rooftop',
  'gal.v3.loc': 'Agbalepedo, Cours Lumière, au bord du goudron',
  'gal.v3.dep': 'Caution : 50 000 F, remboursable',
  'gal.v3.fee1': 'Honoraires : 25 % (court séjour)',
  'gal.v3.fee2': 'Honoraires : 1 mois (long séjour)',

  'gal.v6.title': "Appartement neuf à l'étage, bien staffé, dans une belle maison",
  'gal.v6.f1': 'Pièces',
  'gal.v6.f2': 'WC et douche internes',
  'gal.v6.f3': 'Cuisine interne',
  'gal.v6.f4': 'Cash power personnel',
  'gal.v6.loc': 'Amoutiévé, non loin de la pharmacie Akofa',
  'gal.v6.t1': 'Avance et caution : 10 mois',
  'gal.v6.t2': 'Visite : 5 000 F',
  'gal.v6.t3': 'Commission : 1 mois',

  'gal.v7.title': "À louer : nouvelle construction à l'étage",
  'gal.v7.loc': "Derrière l'école primaire publique Kitidjan, non loin de la maison du ministre Bawara et de la clôture de l'état-major",
  'gal.v7.t1': 'Avance et caution : 12 mois, négociable',
  'gal.v7.t2': 'Produits en direct',

  'gal.v8.title': 'Appartement meublé 3 chambres – salon, idéal pour vos séjours à Lomé',
  'gal.v8.f1': '3 chambres et salon',
  'gal.v8.f2': 'Entièrement meublé',
  'gal.v8.f3': 'Séjour en famille, entre amis ou professionnel',
  'gal.v8.loc': "Ablogamé, Lomé, non loin de l'hôtel Sarakawa, derrière Ecobank",
  'gal.v8.t1': '1 semaine : 350 000 F',
  'gal.v8.t2': '2 semaines : 500 000 F',
  'gal.v8.t3': '1 mois : 750 000 F',
  'gal.v8.t4': 'Caution : 50 000 F',
  'gal.v8.t5': 'Commission : 25 %',

  'gal.v9.title': 'Appartement scindé 3 chambres, équipé, avec garage personnel',
  'gal.v9.f1': '3 chambres avec sanitaire chacune (baignoire dans la principale)',
  'gal.v9.f2': 'Salon, salle à manger, cuisine américaine',
  'gal.v9.f3': 'Chauffe-eau, salle de linge avec machine à laver',
  'gal.v9.f4': 'Balcon, wifi gratuit, Canal+',
  'gal.v9.f5': 'Garage personnel et agent de sécurité',
  'gal.v9.loc': "Avepozo, Akerebourou",
  'gal.v9.t1': 'Caution : 50 000 F (remboursable)',
  'gal.v9.t2': 'Commission : 25 %',

  'gal.v10.title': 'Villa 2 chambres salon avec petit groupe électrogène',
  'gal.v10.f1': '2 chambres et salon',
  'gal.v10.f2': 'Petit groupe électrogène',
  'gal.v10.f3': 'Wi-Fi, YouTube et Netflix inclus',
  'gal.v10.f4': 'Ménage inclus, 2 fois par semaine',
  'gal.v10.loc': 'Baguida Châtelet, entre Le Champion et Ebeauty',
  'gal.v10.t1': 'Minimum de réservation : 2 nuitées',
  'gal.v10.t2': "Caution (moins d'un mois) : 50 000 F, remboursable à la sortie après état des lieux",
  'gal.v10.t3': 'Commission : 25 %',
  'gal.v10.t4': 'Électricité non incluse, à la charge du client',
  'gal.v10.t5': 'Vaisselle non incluse dans le ménage',
  'gal.v10.t6': 'Gaz : dès 1 mois de réservation, rechargement à la charge du client',

  'gal.v11.title': 'Villa meublée neuve, propre, à quelques pas du goudron',
  'gal.v11.f1': '2 chambres, chacune avec sanitaire privé',
  'gal.v11.f2': 'Salon et chambres climatisés, chauffage disponible',
  'gal.v11.f3': 'Cuisine entièrement équipée, machine à laver',
  'gal.v11.f4': 'Balcon et rooftop avec belle vue',
  'gal.v11.f5': 'Wi-Fi et garage',
  'gal.v11.loc': 'Baguida Bateauvi, Lomé',
  'gal.v11.t1': '1 mois : 700 000 F',
  'gal.v11.t2': 'Caution : 100 000 F, remboursable',
  'gal.v11.t3': 'Commission : 25 %',
  'gal.v11.t4': 'Séjour minimum : 72 heures',
  'gal.sale': 'Prix de vente',

  'gal.v12.title': 'Maison à vendre à Agbavi, sur 1/2 lot',
  'gal.v12.f1': '2 chambres salon simples',
  'gal.v12.f2': '2 pièces internes',
  'gal.v12.f3': '1 magasin',
  'gal.v12.loc': 'Agbavi, à un pas du goudron',
  'gal.v12.t1': 'Document : Tampon OTR',
  'gal.v12.t2': 'Prix légèrement négociable',

  'gal.v13.title': 'Villa moderne récente à vendre, sur 2a 23ca',
  'gal.v13.f1': 'Rez-de-chaussée : 2 chambres autonomes, salon, cuisine',
  'gal.v13.f2': 'Terrasse, garage, arrière-cour, WC visiteur',
  'gal.v13.f3': 'R+1 : grande chambre principale, très grande salle de douche',
  'gal.v13.f4': 'R+1 : salon, grand balcon',
  'gal.v13.f5': 'Rooftop avec sanitaire',
  'gal.v13.loc': 'Kpessi',
  'gal.v13.t1': 'Document : Tampon OTR',

  'gal.v14.title': 'Villa meublée à louer, 3 chambres climatisées',
  'gal.v14.f1': '3 grandes chambres avec lits confortables',
  'gal.v14.f2': 'Climatisation dans toutes les pièces',
  'gal.v14.f3': 'Wi-Fi haut débit (télétravail, streaming)',
  'gal.v14.f4': 'Cuisine équipée : frigo, four, micro-ondes, vaisselle complète, Nespresso',
  'gal.v14.f5': 'Grand salon lumineux avec TV écran plat',
  'gal.v14.f6': 'Parking privé sécurisé',
  'gal.v14.f7': 'Groupe électrogène en cas de délestage',
  'gal.v14.f8': 'Quartier calme et sécurisé, idéal pour familles et longs séjours',
  'gal.v14.loc': 'Avepozo, à un pas du goudron',
  'gal.v14.t1': '2 semaines : 400 000 F',
  'gal.v14.t2': '3 semaines : 500 000 F',
  'gal.v14.t3': '1 mois : 650 000 F',
  'gal.v14.t4': 'Commission : 25 %',
  'gal.v14.ideal': "Parfait pour les familles en quête d'espace et de sécurité, ou pour des groupes d'amis et collègues en voyage d'affaires.",

  'gal.v15.title': 'Appartement meublé à louer, 3 chambres - salon',
  'gal.v15.f1': '3 chambres et un salon, entièrement meublé',
  'gal.v15.f2': 'Cadre confortable et agréable à Lomé',
  'gal.v15.f3': 'Idéal pour séjours en famille, entre amis ou professionnels',
  'gal.v15.loc': "Ablogamé, Lomé : non loin de l'hôtel Sarakawa, derrière Ecobank",
  'gal.v15.t1': '1 nuitée : 70 000 F',
  'gal.v15.t2': '1 semaine : 350 000 F',
  'gal.v15.t3': '2 semaines : 500 000 F',
  'gal.v15.t4': '1 mois : 800 000 F',
  'gal.v15.t5': 'Caution : 50 000 F',
  'gal.v15.ideal': "Parfait pour les familles, les groupes d'amis ou les séjours professionnels à Lomé.",

  'gal.v16.title': 'Appartement meublé à louer, 1 chambre - salon',
  'gal.v16.f1': '1 chambre et un salon, entièrement meublé',
  'gal.v16.f2': 'Cadre agréable pour vos séjours à Lomé',
  'gal.v16.f3': 'Pour quelques jours ou plusieurs semaines',
  'gal.v16.loc': "Ablogamé, Lomé : non loin de l'hôtel Sarakawa, derrière Ecobank",
  'gal.v16.t1': '1 nuitée : 35 000 F',
  'gal.v16.t2': '1 semaine : 200 000 F',
  'gal.v16.t3': '2 semaines : 375 000 F',
  'gal.v16.t4': '1 mois : 500 000 F',
  'gal.v16.t5': 'Caution : 50 000 F',
  'gal.v16.ideal': 'Idéal pour une personne seule ou un couple, en séjour court ou long à Lomé.',

  'gal.v17.title': 'Appartement meublé à louer, 2 chambres salon',
  'gal.v17.f1': '2 chambres et un salon, entièrement meublé',
  'gal.v17.f2': '2 douches',
  'gal.v17.f3': 'Cuisine équipée',
  'gal.v17.f4': 'Balcon',
  'gal.v17.f5': 'Wi-Fi et Netflix gratuits',
  'gal.v17.f6': 'Toutes les commodités nécessaires',
  'gal.v17.loc': 'Attiégou, derrière le CETEF',
  'gal.v17.t1': 'Caution : 50 000 F, remboursable',
  'gal.v17.t2': 'Commission : 25 %',

  // --- Terrains ---
  'gal.t.title': 'Terrains à vendre',
  'gal.t.intro': 'Des parcelles disponibles pour votre projet de construction.',
  'gal.t1.tag': 'Terrain',
  'gal.t1.name': 'Vodougbé (Aného), parcelle n° 730',
  'gal.t1.title': 'Terrain à vendre à Vodougbé, via Aného (parcelle n° 730)',
  'gal.t1.loc': "Vodougbé, via Aného, juste après le péage d'Aného, à quelques pas de la route Lomé–Aného",
  'gal.t1.desc': 'Zone calme, accessible et stratégique.',
  'gal.t1.neg': 'à débattre',
  'gal.t1.i0': 'Parcelle n° 730',
  'gal.t1.i1': 'Superficie : ancien 1 lot',
  'gal.t1.i2': 'Document : titre foncier disponible',
  'gal.t1.i3': 'Visite : sur rendez-vous',

  // --- Terrain 3 : Djagblé, quartier Lowé ---
  'gal.t3.tag': 'Terrain',
  'gal.t3.name': 'Terrain à Djagblé, quartier Lowé',
  'gal.t3.title': 'Terrain à vendre à Djagblé, quartier Lowé',
  'gal.t3.loc': 'Djagblé, quartier Lowé',
  'gal.t3.desc': 'Terrain à vendre à Djagblé, dans le quartier Lowé.',
  'gal.t3.neg': 'à débattre',
  'gal.t3.i0': 'Localité : Djagblé',
  'gal.t3.i1': 'Quartier : Lowé',
  'gal.t3.i2': 'Superficie : ½ lot',
  'gal.t3.i3': 'Visite : sur rendez-vous',

  // --- Ameublements ---
  'gal.f.title': 'Nos ameublements',
  'gal.f.intro': 'Meubles et décoration pour un logement prêt à vivre.',
  'gal.f1.tag': 'Salon',
  'gal.f1.name': 'Ameublement salon',
  'gal.f1.title': 'Ameublement de salon',
  'gal.f1.desc': 'Canapés, tables et décoration pour un salon accueillant.',
  'gal.f2.tag': 'Ameublement',
  'gal.f2.name': 'Ameublement complet',
  'gal.f2.title': 'Ameublement complet',
  'gal.f2.desc': 'Meubles et décoration pour un logement prêt à vivre.',

  // --- Prestations ---
  'gal.p.title': "Nos prestations de nettoyage et d'entretien",
  'gal.p.intro': 'Quelques images de nos prestations.',

  // Page appartements.html
  'app.meta.title': "Nos appartements | L'AGENCE",
  'app.back': "← Retour à l'accueil",
  'app.title': 'Nos appartements meublés',
  'app.intro': 'Découvrez tous nos logements disponibles à Lomé, avec photos, tarifs et services inclus.',
  'app.ask': 'Un autre besoin ? Contactez-nous'
});

Object.assign(I18N.en, {
  'nav.gallery': 'Gallery',
  'gal.title': 'Gallery',
  'gal.intro': 'Our furnished apartments and a glimpse of our services.',
  'gal.more': 'See more',

  // --- Common texts ---
  'gal.night': '/ night',
  'gal.day': '/ day',
  'gal.month': '/ month',
  'gal.monthAll': '/ month, all fees included',
  'gal.deposit': 'Entry deposit',
  'gal.book': 'Book on WhatsApp',
  'gal.contact': 'Contact on WhatsApp',
  'gal.quote': 'Request a quote',
  'gal.included': 'Services included in the rental price:',
  'gal.inc.title': 'Included:',
  'wa.quote': "Hello L'AGENCE, I would like a quote for furnishing.",

  // --- Apartment 1: Agoè Minamadou ---
  'gal.a1.tag': 'High standard',
  'gal.a1.title': 'Furnished apartment, 1 bedroom + living room',
  'gal.a1.loc': 'Agoè Minamadou, along the paved road, next to the Le Champion supermarket',
  'gal.inc1': 'Security guard',
  'gal.inc2': 'Cleaning staff',

  // --- Apartment 2: Avédji ---
  'gal.a2.tag': 'Furnished',
  'gal.a2.title': 'Furnished 1 bedroom + living room, ground floor of a low villa',
  'gal.a2.loc': 'Avédji, along the paved road, near the Opéra restaurant',

  // --- Apartment 3: Studio, Avédji Léo 2000 ---
  'gal.a3.title': 'Furnished studio in Avédji Léo 2000',

  // --- Apartment 4: 2 bedrooms + living room, Adidogomé Madiba ---
  'gal.a4.title': 'Furnished two bedrooms + living room in Adidogomé Madiba',
  
  // --- Apartment 5: Djagblé ---
  'gal.a5.tag': 'New building',
  'gal.a5.title': 'New building in Djagblé',
  'gal.a5.loc': 'Djagblé, not far from the high school, 200 m from the paved road',
  'gal.a5.desc': 'New building: rooms, toilet, shower and kitchen inside. Finishing work in progress.',
  'gal.a5.i1': 'Advance and deposit: 8 months',
  'gal.a5.i2': 'Viewing: Free',
  'gal.a5.i3': 'Agency fee: 1 month',

  // --- Apartment 6: 2 bedrooms + living room, Avédji ---
  'gal.a6.tag': '2 bedrooms + living room',
  'gal.a6.locShort': 'Avédji, street opposite the Apollon pharmacy',
  'gal.a6.title': '2 bedrooms + living room apartment in Avédji',
  'gal.a6.loc': 'Avédji, on the street opposite the Apollon pharmacy',
  'gal.a6.inc1': 'Night guard',
  'gal.a6.inc2': 'Garage for car and motorbike',
  'gal.a6.inc3': 'Borehole (well water)',
  'gal.a6.i1': 'Deposit: 4 months',
  'gal.a6.i2': 'Advance: 2 months',
  'gal.a6.i3': 'Commission: 1 month',

  // --- Apartments 7 to 12 ---
  'gal.a7.tag': 'Available',
  'gal.a7.loc': 'Next to CERFER',
  'gal.a7.title': 'Apartment available next to CERFER',
  'gal.a8.title': '1 bedroom + living room, same building next to CERFER',
  'gal.a9.title': 'Property available in Sito Aéroport',
  'gal.a10.title': 'Property available in Avédji',
  'gal.a10.locShort': 'Avédji, not far from the Apollon pharmacy',
  'gal.a11.title': '1 bedroom + living room, daily rental',
  'gal.a12.title': '2 bedrooms + living room, daily rental',

  // --- Apartment 13: Avédji (nightly, not displayed for now) ---
  'gal.a13.title': 'Property available in Lomé, Avédji',
  'gal.a13.locShort': 'Lomé, Avédji',

  // --- Apartment 14: Avénou, T-oil station ---
  'gal.a14.title': 'Furnished 1 bedroom + living room in Avénou',
  'gal.a14.loc': 'Avénou, at the T-oil service station',
  'gal.a14.locShort': 'Avénou, T-oil station',

  // --- Apartment 15: Agoè Assiyéyé ---
  'gal.a15.title': 'Furnished studio on the upper floor in Agoè Assiyéyé',

  // --- Apartment 16: Adidoadin ---
  'gal.a16.title': 'Furnished 2 bedrooms + living room in Adidoadin',

  // --- Apartment 17: Studio, Adidoadin ---
  'gal.a17.tag': 'Studio',
  'gal.a17.title': 'Furnished studio in Adidoadin',

  // --- Apartment 18: Adidogomé Avénou ---
  'gal.a18.tag': 'High standard',
  'gal.a18.title': 'Luxury furnished upper-floor apartment, 3 to 4 bedrooms + living room',
  'gal.a18.loc': 'Adidogomé Avénou, upper floor',
  'gal.a18.desc': 'Brand-new high-standard furnished apartment with 3 to 4 bedrooms and a living room. Available, direct from owner.',
  'gal.a18.rent3': '/ month, 3 bedrooms',
  'gal.a18.rent4': '/ month, 4 bedrooms',
  'gal.a18.i1': 'Deposit: 100,000 F',
  'gal.a18.i2': 'Viewing: 5,000 F',
  'gal.a18.i3': 'Fees: 25% (short stay)',
  'gal.a18.i4': 'Fees: 1 month (long stay)',

  // --- Apartment 19: 5-bedroom residence, Adidogomé Sagbado ---
  'gal.a19.tag': '5 bedrooms',
  'gal.a19.title': 'Furnished residence with large space, 5 air-conditioned bedrooms',
  'gal.a19.loc': 'Adidogomé Sagbado, past the Yatt & Co station, 5 minutes from the paved road',
  'gal.a19.desc': 'Furnished residence with 5 air-conditioned bedrooms, each with its own bathroom. Living room with dining area, laundry corner with washing machine. Garage space for several cars.',
  'gal.a19.week': '/ week',
  'gal.a19.p1': '/ 1 week',
  'gal.a19.p2': '/ 2 weeks',
  'gal.a19.p3': '/ 3 weeks',
  'gal.a19.p4': '/ 1 month',
  'gal.a19.i1': 'Deposit: 100,000 F, refundable',
  'gal.a19.i3': 'Fees: 25% (short stay)',
  'gal.a19.i4': 'Fees: 1 month (long stay)',

  // --- Apartment 20: 2 bedrooms + living room villa, Avedji Cito ---
  'gal.a20.tag': 'Furnished villa',
  'gal.a20.month': '/ month',
  'gal.a20.title': 'Furnished single-courtyard villa, 2 bedrooms + living room',
  'gal.a20.loc': 'Avedji Cito, 150 meters from the paved road',
  'gal.a20.desc': 'Furnished single-courtyard villa with 2 bedrooms and a living room, with toilet and shower, kitchen and washing machine. Garage and garden space.',
  'gal.a20.rent': '/ month',
  'gal.a20.i1': 'Deposit: 50,000 F',
  'gal.a20.i2': 'Viewing: paid',
  'gal.a20.i3': 'Fees: 25% (short stay)',
  'gal.a20.i4': 'Fees: 1 month (long stay)',

  // --- Apartment 21: Agoè Logopé ---
  'gal.a21.title': 'Furnished upper-floor 1 bedroom + living room in Agoè Logopé',
  'gal.a21.loc': 'Agoè Logopé, not far from the BOAD-LOI pharmacy',
  'gal.a21.rent': '/ month',

  // --- Apartment 22: Agoè Logopé, ground floor ---
  'gal.a22.title': 'Furnished ground-floor 2 bedrooms + living room in Agoè Logopé',
  'gal.a22.loc': 'Agoè Logopé, not far from the BOAD-LOI pharmacy',
  'gal.a22.rent': '/ month',

  // --- Apartment 23: Avédji Coconut ---
  'gal.a23.title': 'High-standard apartment, 2 bedrooms + living room with large terrace in Avédji',
  'gal.a23.loc': 'Avédji Coconut, Roitelet School, 300 m from the paved road',
  'gal.a23.desc': 'Very spacious living room, indoor shower, well-equipped kitchen, washing machine and a large terrace to relax on.',
  'gal.a23.deposit': 'Deposit: 100,000 F, refundable',
  'gal.a23.visit': 'Viewing: 5,000 F',
  'gal.a23.fees': 'Agency fees: 25% (short stay), 1 month (long stay)',


    // --- Apartment 24: Cacavéli ---
  'gal.a24.title': 'Apartment available in Cacavéli',
  'gal.a24.loc': 'Cacavéli',
  'gal.a24.desc': 'Apartment available in Cacavéli. Contact us for more details.',


    // --- Apartment 25: Agoè Cacavéli, good standard ---
  'gal.a25.tag': 'Good standard',
  'gal.a25.title': 'Furnished good-standard apartment, 2 bedrooms + living room in Agoè Cacavéli',
  'gal.a25.loc': 'Agoè Cacavéli, 40 m from the paved road',
  'gal.a25.desc': 'Furnished good-standard ground-floor apartment: 2 bedrooms + living room, toilet and shower, kitchen and water heater. Garage available.',
  'gal.a25.i1': 'Deposit: 50,000 F, refundable',
  'gal.a25.i2': 'Viewing: 5,000 F',
  'gal.a25.i3': 'Agency fees: 25% (short stay)',
  'gal.a25.i4': 'Agency fees: 1 month (long stay)',


    // --- Apartment 26: Adidogomé Wognomé, luxury ---
  'gal.a26.tag': 'Luxury',
  'gal.a26.title': 'Luxury furnished apartment, 1 bedroom and living room in Adidogomé Wognomé',
  'gal.a26.loc': 'Adidogomé Wognomé, 200 m from the paved road',
  'gal.a26.desc': 'Luxury furnished apartment: bedroom and living room, water heater in the shower and TV in the bedroom. Available immediately.',
  'gal.a26.i1': 'Deposit: 50,000 F, refundable',
  'gal.a26.i2': 'Viewing: 5,000 F',
  'gal.a26.i3': 'Agency fee: 25% (short stay)',
  'gal.a26.i4': 'Agency fee: 1 month (long stay)',

  // --- Apartment 27: Adidogomé Mokpokpo, villa with jacuzzi --- (EN)
  'gal.a27.tag': 'Villa',
  'gal.a27.title': 'Spacious furnished villa with jacuzzi, 3 bedrooms in Adidogomé',
  'gal.a27.loc': 'Adidogomé, next to Cité Mokpokpo, one minute from the paved road',
  'gal.a27.desc': 'Spacious furnished villa with jacuzzi: three bedrooms, a large living room with a mini bar, a big garden area and a superb terrace.',
  'gal.a27.i1': 'Deposit: 100,000 F, refundable',
  'gal.a27.i2': 'Viewing: 5,000 F',
  'gal.a27.i3': 'Agency fee: 25% (short stay)',
  'gal.a27.i4': 'Agency fee: 1 month (long stay)',

// --- Apartment 28: Togo 2000, chic furnished apartment --- (EN)
  'gal.a28.tag': 'Chic',
  'gal.a28.title': 'Chic furnished apartment, 1 bedroom and living room upstairs in a villa in Togo 2000',
  'gal.a28.loc': 'Togo 2000, behind the fair grounds, close to the airport',
  'gal.a28.desc': 'Brand-new, freshly furnished and stylish apartment: bedroom and living room on the upper floor of a villa, private bathroom and fully equipped kitchen. Backup generator available, prepaid (Cashpower) electricity and cleaning service.',
  'gal.a28.i1': 'Deposit: 30,000 F, refundable',
  'gal.a28.i2': 'Agency fee: 25%',

  
  // --- Videos ---
  'gal.v.title': 'Our videos',


  'gal.v3.title': 'Furnished upper-floor apartment, 1 bedroom + living room, all indoor',
  'gal.v3.f1': 'Terrace',
  'gal.v3.f2': 'Washing machine',
  'gal.v3.f3': 'Rooftop',
  'gal.v3.loc': 'Agbalepedo, Cours Lumière, along the paved road',
  'gal.v3.dep': 'Deposit: 50,000 F, refundable',
  'gal.v3.fee1': 'Fees: 25% (short stay)',
  'gal.v3.fee2': 'Fees: 1 month (long stay)',

  'gal.v6.title': 'New upper-floor apartment, nicely finished, in a beautiful house',
  'gal.v6.f1': 'Rooms',
  'gal.v6.f2': 'Indoor toilet and shower',
  'gal.v6.f3': 'Indoor kitchen',
  'gal.v6.f4': 'Personal prepaid electricity meter',
  'gal.v6.loc': 'Amoutiévé, not far from the Akofa pharmacy',
  'gal.v6.t1': 'Advance and deposit: 10 months',
  'gal.v6.t2': 'Viewing: 5,000 F',
  'gal.v6.t3': 'Commission: 1 month',

  'gal.v7.title': 'For rent: new upper-floor building',
  'gal.v7.loc': "Behind Kitidjan public primary school, not far from minister Bawara's house and the General Staff fence",
  'gal.v7.t1': 'Advance and deposit: 12 months, negotiable',
  'gal.v7.t2': 'Direct utilities',

  'gal.v8.title': 'Furnished 3 bedrooms + living room apartment, ideal for your stays in Lomé',
  'gal.v8.f1': '3 bedrooms and living room',
  'gal.v8.f2': 'Fully furnished',
  'gal.v8.f3': 'Family, friends or business stays',
  'gal.v8.loc': 'Ablogamé, Lomé, not far from Sarakawa hotel, behind Ecobank',
  'gal.v8.t1': '1 week: 350,000 F',
  'gal.v8.t2': '2 weeks: 500,000 F',
  'gal.v8.t3': '1 month: 750,000 F',
  'gal.v8.t4': 'Deposit: 50,000 F',
  'gal.v8.t5': 'Commission: 25%',

  'gal.v9.title': 'Split 3-bedroom apartment, fully equipped, with private garage',
  'gal.v9.f1': '3 bedrooms, each with its own bathroom (bathtub in the main one)',
  'gal.v9.f2': 'Living room, dining room, open-plan kitchen',
  'gal.v9.f3': 'Water heater, laundry room with washing machine',
  'gal.v9.f4': 'Balcony, free wifi, Canal+',
  'gal.v9.f5': 'Private garage and security guard',
  'gal.v9.loc': 'Avepozo, Akerebourou',
  'gal.v9.t1': 'Deposit: 50,000 F (refundable)',
  'gal.v9.t2': 'Commission: 25%',

  'gal.v10.title': 'Villa with 2 bedrooms + living room and a small generator',
  'gal.v10.f1': '2 bedrooms and living room',
  'gal.v10.f2': 'Small generator',
  'gal.v10.f3': 'Wi-Fi, YouTube and Netflix included',
  'gal.v10.f4': 'Cleaning included, twice a week',
  'gal.v10.loc': 'Baguida Châtelet, between Le Champion and Ebeauty',
  'gal.v10.t1': 'Minimum booking: 2 nights',
  'gal.v10.t2': 'Deposit (stays under 1 month): 50,000 F, refundable at check-out after inspection',
  'gal.v10.t3': 'Commission: 25%',
  'gal.v10.t4': 'Electricity not included, paid by the guest',
  'gal.v10.t5': 'Dishwashing not included in the cleaning service',
  'gal.v10.t6': 'Gas: for bookings of 1 month or more, refills are paid by the guest',

  'gal.v11.title': 'New, clean furnished villa, a few steps from the paved road',
  'gal.v11.f1': '2 bedrooms, each with a private bathroom',
  'gal.v11.f2': 'Air-conditioned living room and bedrooms, heating available',
  'gal.v11.f3': 'Fully equipped kitchen, washing machine',
  'gal.v11.f4': 'Balcony and rooftop with a nice view',
  'gal.v11.f5': 'Wi-Fi and garage',
  'gal.v11.loc': 'Baguida Bateauvi, Lomé',
  'gal.v11.t1': '1 month: 700,000 F',
  'gal.v11.t2': 'Deposit: 100,000 F, refundable',
  'gal.v11.t3': 'Commission: 25%',
  'gal.v11.t4': 'Minimum stay: 72 hours',
  'gal.sale': 'Sale price',

  'gal.v12.title': 'House for sale in Agbavi, on a half plot',
  'gal.v12.f1': '2 simple bedroom + living room units',
  'gal.v12.f2': '2 indoor rooms',
  'gal.v12.f3': '1 storeroom / shop',
  'gal.v12.loc': 'Agbavi, a step from the paved road',
  'gal.v12.t1': 'Document: OTR stamp',
  'gal.v12.t2': 'Price slightly negotiable',

  'gal.v13.title': 'Recently built modern villa for sale, on 2a 23ca',
  'gal.v13.f1': 'Ground floor: 2 self-contained bedrooms, living room, kitchen',
  'gal.v13.f2': 'Terrace, garage, backyard, guest toilet',
  'gal.v13.f3': 'First floor: large main bedroom, very large shower room',
  'gal.v13.f4': 'First floor: living room, large balcony',
  'gal.v13.f5': 'Rooftop with bathroom',
  'gal.v13.loc': 'Kpessi',
  'gal.v13.t1': 'Document: OTR stamp',
  'gal.v14.title': 'Furnished villa for rent, 3 air-conditioned bedrooms',
  'gal.v14.f1': '3 large bedrooms with comfortable beds',
  'gal.v14.f2': 'Air conditioning in every room',
  'gal.v14.f3': 'High-speed Wi-Fi (remote work, streaming)',
  'gal.v14.f4': 'Equipped kitchen: fridge, oven, microwave, full set of dishes, Nespresso',
  'gal.v14.f5': 'Large, bright living room with flat-screen TV',
  'gal.v14.f6': 'Secure private parking',
  'gal.v14.f7': 'Generator in case of power cuts',
  'gal.v14.f8': 'Quiet and secure neighborhood, ideal for families and long stays',
  'gal.v14.loc': 'Avepozo, a step from the paved road',
  'gal.v14.t1': '2 weeks: 400,000 F',
  'gal.v14.t2': '3 weeks: 500,000 F',
  'gal.v14.t3': '1 month: 650,000 F',
  'gal.v14.t4': 'Commission: 25%',
  'gal.v14.ideal': 'Perfect for families looking for space and security, or for groups of friends and colleagues on a business trip.',

  'gal.v15.title': 'Furnished apartment for rent, 3 bedrooms + living room',
  'gal.v15.f1': '3 bedrooms and a living room, fully furnished',
  'gal.v15.f2': 'Comfortable and pleasant setting in Lomé',
  'gal.v15.f3': 'Ideal for family, friends or business stays',
  'gal.v15.loc': 'Ablogamé, Lomé: not far from Sarakawa hotel, behind Ecobank',
  'gal.v15.t1': '1 night: 70,000 F',
  'gal.v15.t2': '1 week: 350,000 F',
  'gal.v15.t3': '2 weeks: 500,000 F',
  'gal.v15.t4': '1 month: 800,000 F',
  'gal.v15.t5': 'Deposit: 50,000 F',
  'gal.v15.ideal': 'Perfect for families, groups of friends or business stays in Lomé.',

  'gal.v16.title': 'Furnished apartment for rent, 1 bedroom + living room',
  'gal.v16.f1': '1 bedroom and a living room, fully furnished',
  'gal.v16.f2': 'Pleasant setting for your stays in Lomé',
  'gal.v16.f3': 'For a few days or several weeks',
  'gal.v16.loc': 'Ablogamé, Lomé: not far from Sarakawa hotel, behind Ecobank',
  'gal.v16.t1': '1 night: 35,000 F',
  'gal.v16.t2': '1 week: 200,000 F',
  'gal.v16.t3': '2 weeks: 375,000 F',
  'gal.v16.t4': '1 month: 500,000 F',
  'gal.v16.t5': 'Deposit: 50,000 F',
  'gal.v16.ideal': 'Ideal for a single person or a couple, on a short or long stay in Lomé.',

  'gal.v17.title': 'Furnished apartment for rent, 2 bedrooms + living room',
  'gal.v17.f1': '2 bedrooms and a living room, fully furnished',
  'gal.v17.f2': '2 showers',
  'gal.v17.f3': 'Equipped kitchen',
  'gal.v17.f4': 'Balcony',
  'gal.v17.f5': 'Free Wi-Fi and Netflix',
  'gal.v17.f6': 'All necessary amenities',
  'gal.v17.loc': 'Attiégou, behind CETEF',
  'gal.v17.t1': 'Deposit: 50,000 F, refundable',
  'gal.v17.t2': 'Commission: 25%',

  // --- Land ---
  'gal.t.title': 'Land for sale',
  'gal.t.intro': 'Plots available for your building project.',
  'gal.t1.tag': 'Land',
  'gal.t1.name': 'Vodougbé (Aného), plot no. 730',
  'gal.t1.title': 'Land for sale in Vodougbé, via Aného (plot no. 730)',
  'gal.t1.loc': 'Vodougbé, via Aného, just past the Aného toll gate, a few steps from the Lomé–Aného road',
  'gal.t1.desc': 'Quiet, accessible and strategic area.',
  'gal.t1.neg': 'negotiable',
  'gal.t1.i0': 'Plot no. 730',
  'gal.t1.i1': 'Size: former 1 plot',
  'gal.t1.i2': 'Document: land title available',
  'gal.t1.i3': 'Viewing: by appointment',

  // --- Land 3: Djagblé, Lowé district ---
  'gal.t3.tag': 'Land',
  'gal.t3.name': 'Djagblé, Lowé district',
  'gal.t3.title': 'Land for sale in Djagblé, Lowé district',
  'gal.t3.loc': 'Djagblé, Lowé district',
  'gal.t3.desc': 'Land for sale in Djagblé, in the Lowé district.',
  'gal.t3.neg': 'negotiable',
  'gal.t3.i0': 'Locality: Djagblé',
  'gal.t3.i1': 'District: Lowé',
  'gal.t3.i2': 'Size: ½ plot',
  'gal.t3.i3': 'Viewing: by appointment',

  // --- Furnishing ---
  'gal.f.title': 'Our furnishing',
  'gal.f.intro': 'Furniture and decoration for a home ready to live in.',
  'gal.f1.tag': 'Living room',
  'gal.f1.name': 'Living room furnishing',
  'gal.f1.title': 'Living room furnishing',
  'gal.f1.desc': 'Sofas, tables and decoration for a welcoming living room.',
  'gal.f2.tag': 'Furnishing',
  'gal.f2.name': 'Complete furnishing',
  'gal.f2.title': 'Complete furnishing',
  'gal.f2.desc': 'Furniture and decoration for a home ready to live in.',

  // --- Services ---
  'gal.p.title': 'Our cleaning and upkeep services',
  'gal.p.intro': 'A few pictures of our work.',

  // appartements.html page
  'app.meta.title': "Our apartments | L'AGENCE",
  'app.back': '← Back to home',
  'app.title': 'Our furnished apartments',
  'app.intro': 'Discover all our available homes in Lomé, with photos, prices and included services.',
  'app.ask': 'Need something else? Contact us'
});

// Sur la page appartements.html, garde le bon titre d'onglet quand on change de langue.
// Met aussi à jour le message WhatsApp des boutons "Demander un devis" (classe wa-quote).
(function () {
  const baseSetLang = setLang;
  setLang = function (lang) {
    baseSetLang(lang);

    const key = document.body.dataset.title;
    if (key && I18N[lang] && I18N[lang][key]) document.title = I18N[lang][key];

    const msg = I18N[lang] && I18N[lang]['wa.quote'];
    if (msg) {
      document.querySelectorAll('.wa-quote').forEach((a) => {
        a.href = 'https://wa.me/22890458096?text=' + encodeURIComponent(msg);
      });
    }
  };
})();

// Réapplique la langue pour traduire les nouveaux textes
setLang(document.documentElement.lang === 'en' ? 'en' : 'fr');

// =====================================================
//  GALERIE : agrandissement des photos (lightbox)
// =====================================================
(function () {
  const box = document.getElementById('lightbox');
  if (!box) return;

  const img = document.getElementById('lbImg');
  const items = Array.from(document.querySelectorAll('.g-item[data-full]'));
  let groupItems = items;
  let index = 0;

  function show(i) {
    index = (i + groupItems.length) % groupItems.length;
    const el = groupItems[index];
    img.src = el.dataset.full;
    img.alt = el.querySelector('img') ? el.querySelector('img').alt : '';
  }

  function open(el) {
    // Navigation limitée aux photos du même bloc (même appartement / même grille)
    const group = el.closest('.apt-photos, .presta-grid');
    groupItems = group ? Array.from(group.querySelectorAll('.g-item[data-full]')) : items;
    show(groupItems.indexOf(el));
    box.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function close() {
    box.hidden = true;
    img.src = '';
    document.body.style.overflow = '';
  }

  items.forEach((el) => el.addEventListener('click', () => open(el)));
  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', () => show(index - 1));
  document.getElementById('lbNext').addEventListener('click', () => show(index + 1));
  box.addEventListener('click', (e) => { if (e.target === box) close(); });

  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
})();