/* ---- Achensee Reiseführer – Destination Database ---- */
window.DESTINATIONS = [

  /* ========== AM SEE ========== */
  {
    id: 'pertisau',
    name: 'Pertisau',
    subtitle: 'Das Herz des Achensees',
    category: 'see',
    driveMin: 0,
    driveKm: 0,
    photos: [
      'https://images.unsplash.com/photo-1567412268518-ecc8cd1f4483?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1660572278215-0bec8ea7b016?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Das charmante Hauptdorf am Westufer – Strandbad, Bootsverleih und atemberaubender Bergblick',
    description: 'Pertisau ist die größte Ortschaft unmittelbar am Achensee und das touristische Zentrum der Region. Das Dorf liegt am Westufer auf 930 m Seehöhe und bietet einen einzigartigen Blick auf die Karwendelkette und das Rofangebirge. Mit seiner Kombination aus türkisblauem Seewasser und alpiner Bergkulisse gilt Pertisau als eine der schönsten Feriendestinationen Tirols.\n\nVom Ortszentrum aus gibt es direkten Zugang zum Seestrand. Im Sommer ideal für Schwimmen, Stand-Up-Paddling und Segeln. Der flache Uferweg führt in beide Richtungen am See entlang und ist perfekt für Familien. Seeschifffahrten ab Pertisau zeigen die gesamte Seelandschaft aus dem Wasser.',
    highlights: [
      { text: 'Strandbad Pertisau',
        detail: 'Kostenloser Eintritt. Gepflegte Liegewiesen, Kinderbadestelle und Bootsanlegesteg direkt am Ortszentrum. Trinkwasserqualität – kein Geld für Eintritt nötig.',
        url: 'https://www.pertisau.at' },
      { text: 'Bootsverleih & Stand-Up-Paddling',
        detail: 'Ruderboote, Tretboote, Stand-Up-Paddleboards und Kajaks direkt am Steg buchbar. Keine Vorkenntnisse nötig, geeignet ab 8 Jahren.' },
      { text: 'Seeschifffahrt ab Pertisau',
        detail: 'Liniendienst und Rundfahrten Mai–Oktober. Haltestellen: Pertisau, Gaisalm, Achenkirch, Scholastika, Maurach. Erwachsene ab ca. € 8 (Einzelfahrt).',
        url: 'https://www.achenseeschifffahrt.at' },
      { text: 'Uferpromenade mit Karwendel-Blick',
        detail: 'Flacher Uferweg ca. 2 km, barrierefrei und kinderwagentauglich. Beste Fotomotive am frühen Morgen, wenn der See spiegelglatt ist.' },
      { text: 'Ausgangspunkt Falzthurn-Tal',
        detail: '6 km leichter Wanderweg ins Karwendel-Naturschutzgebiet. Höhenunterschied ~200 m, Gehzeit ca. 2 Std. Almhütte mit Jause am Weg.' }
    ],
    tipp: 'Am frühen Morgen ist der See ein spiegelglatter Spiegel – perfekt für Fotos vor dem Touristenstrom.',
    anreise: 'Von der A12 Inntal-Autobahn Ausfahrt Jenbach, dann Achenseestraße bergauf (~20 Min.). Im Sommer Parkplätze am Ortsrand belegt – früh ankommen.',
    parkplatz: 'Großparkplatz Ortseingang Pertisau (€ 5/Tag Sommer)'
  },

  {
    id: 'maurach',
    name: 'Maurach & Rofanbahn',
    subtitle: 'Seilbahn ins Rofangebirge',
    category: 'aktivitaet',
    driveMin: 5,
    driveKm: 3,
    photos: [
      'https://images.unsplash.com/photo-1635711517978-3b0ff0a53550?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1552935414-6b0ee8dcfd7e?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Mit der Gondel auf 1834 m – Panorama über See, Karwendel und Inntal in einer Fahrt',
    description: 'Maurach liegt am Südufer des Achensees und ist das Tor ins Rofangebirge. Die Rofanseilbahn bringt Besucher in wenigen Minuten auf die Erfurter Hütte auf 1834 m. Von dort öffnet sich ein atemberaubendes Panorama: der türkisblaue Achensee zu Füßen, das Karwendel im Westen und das Inntal im Süden.\n\nOben beginnt ein weitverzweigtes Wandernetz – vom gemütlichen Panoramaweg bis zur Sonnwendjochspitze (2224 m). Die Erfurter Hütte ist eine rustikale Berghütte mit ausgezeichneter Küche und großer Terrasse. Im Winter ist das Rofan ein kleines, familienfreundliches Skigebiet.',
    highlights: [
      { text: 'Rofanseilbahn (tägl. 8:30–17:00, Mai–Okt)',
        detail: 'Gondeln alle 20 Minuten. Erwachsene: € 26 Hin & Rück, Kinder (6–14 J.): € 15. Bergstation auf 1834 m. Online-Buchung spart Wartezeit.',
        url: 'https://www.rofan.at' },
      { text: 'Panoramaweg Rofan (2–3 Std., mittel)',
        detail: 'Rundweg ab Erfurter Hütte, Schwierigkeitsgrad T2 (mittel). Traumblick auf den Achensee und ins Inntal. Festes Schuhwerk empfohlen.' },
      { text: 'Erfurter Hütte (Mittagessen, Terrasse)',
        detail: 'DAV-Hütte auf 1834 m. Mittagsküche tägl. geöffnet, große Sonnenterrasse mit Seepanorama. Übernachtung möglich (Vorausbuchung).',
        url: 'https://www.erfurterhuette.at' },
      { text: 'Klettersteig Zacken (schwierig)',
        detail: 'Schwierigkeit C/D. Klettersteigset und Helm Pflicht. Dauer ca. 3 Stunden. Nur für geübte Klettersteiggeher mit Alpinerfahrung.' },
      { text: 'Skigebiet Rofan (Winter)',
        detail: 'Kleines, familienfreundliches Skigebiet mit 9 Pisten und 4 Liften. Schneesicher durch Nordhanglage. Perfekt für Einsteiger und Kinder.',
        url: 'https://www.rofan.at' }
    ],
    tipp: 'Seilbahn-Ticket online vorbuchen – in der Hochsaison (Juli/August) entstehen Wartezeiten von bis zu 45 Min.',
    anreise: 'Von Pertisau 5 Min. südlich an der Seestraße. Parkplatz direkt an der Seilbahntalstation.',
    parkplatz: 'Kostenloser Großparkplatz an der Talstation Maurach'
  },

  {
    id: 'achenkirch',
    name: 'Achenkirch',
    subtitle: 'Das ruhige Nordufer',
    category: 'see',
    driveMin: 15,
    driveKm: 10,
    photos: [
      'https://images.unsplash.com/photo-1623695134861-fe5b1d1d1825?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1646076302983-84069a5537a5?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Ruhigeres Nordende des Achensees – Naturpark, 15 km Radweg entlang des Ufers',
    description: 'Am Nordende des Achensees liegt Achenkirch – beschaulicher und weniger touristisch als Pertisau. Hier mündet die Isar (als Quellfluss der Achen) in den See. Die Landschaft ist weiter und offener, der Blick auf den gesamten See von Norden besonders eindrucksvoll.\n\nEin gut ausgebauter Radweg führt von Maurach über Pertisau bis nach Achenkirch – insgesamt rund 15 km flach am Westufer entlang. Das Dorf ist auch Ausgangspunkt für Wanderungen ins Achental und Richtung Karwendel. Die alte Pfarrkirche im Ortskern hat historischen Charme.',
    highlights: [
      { text: 'Seeradweg & Uferweg (15 km, flach)',
        detail: 'Durchgehender Asphalt-Radweg von Maurach bis Achenkirch. Kaum Steigungen, ideal für Familien und E-Bikes. E-Bike-Verleih in Pertisau und Maurach verfügbar.' },
      { text: 'Badeplatz am Nordufer',
        detail: 'Kostenloser öffentlicher Badeplatz mit Kiesstrand. Deutlich ruhiger als Pertisau. Sehr klares Wasser, Sichttiefe im Sommer bis 10 m.' },
      { text: 'Naturschutzgebiet Achenmündung',
        detail: 'Feuchtbiotop wo die Achen in den See mündet. Vogelbeobachtung möglich (Wasservögel, Eisvogel). Betretungsverbot abseits der Wege.' },
      { text: 'Pfarrkirche Achenkirch',
        detail: 'Romanische Ursprünge aus dem 12. Jahrhundert, barocke Ausgestaltung im 17. Jh. Historischer Friedhof mit alten Tiroler Grabsteinen.' },
      { text: 'Wanderweg ins Achental',
        detail: 'Leichter Talwanderweg nördlich von Achenkirch Richtung Bayern. Flach, ca. 10 km, ideal für entspannte Spaziergänge in unberührter Natur.' }
    ],
    tipp: 'Mit dem E-Bike von Pertisau nach Achenkirch und zurück: ca. 2 Stunden, keine nennenswerten Steigungen, die schönsten Seeblicke der Region.',
    anreise: 'Von Pertisau 15 Min. nördlich auf der Seestraße. Kostenlose Parkplätze im Dorfzentrum.',
    parkplatz: 'Kostenlose Parkplätze Ortsmitte Achenkirch (begrenzt)'
  },

  /* ========== NATUR ========== */
  {
    id: 'karwendel',
    name: 'Karwendelgebirge',
    subtitle: 'Das Dach über dem See',
    category: 'natur',
    driveMin: 25,
    driveKm: 18,
    photos: [
      'https://images.unsplash.com/photo-1591806336026-f825d72071a2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1636849745607-523f15c5ae05?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Größter Naturpark Österreichs – wilde Felsen, Lärchenwälder und seltene Tierwelt direkt vor der Haustür',
    description: 'Das Karwendelgebirge erstreckt sich westlich des Achensees und ist mit 727 km² der größte Naturpark Österreichs. Einsame Täler, kristallklare Bäche und Gipfel bis 2749 m prägen diese unberührte Wildnis. Das Falzthurn-Tal ist ab Pertisau zu Fuß oder per Rad direkt erreichbar – ohne Anreise.\n\nIm Sommer grasen Kühe auf saftigen Almwiesen, im Herbst leuchten die Lärchenwälder golden. Wildbachschluchten und der Isarursprung bei Hinterriss sind Highlights für Naturliebhaber. Wer mehr Abenteuer sucht: Der Karwendelmarsch ist eine der bekanntesten Wanderungen der Alpen.',
    highlights: [
      { text: 'Falzthurn-Tal ab Pertisau (Familientour)',
        detail: 'Einfacher Schotterweg 6 km ins Tal, Höhenunterschied 200 m, ca. 2 Std. Gehzeit. Almhütte mit Tiroler Jause am Weg. Auch mit Kinderwagen möglich.' },
      { text: 'Isarursprung bei Hinterriss',
        detail: 'Die Isar entspringt bei Hinterriss im Rißtal. Schöner Wanderweg ca. 5 km, leicht (T1). Anfahrt: 25 Min. ab Achensee über Achenkirch.',
        url: 'https://www.naturparkkarwendel.at' },
      { text: 'Karwendelmarsch (2 Tage, anspruchsvoll)',
        detail: '52 km Volksmarsch von Scharnitz nach Pertisau, jährlich im September. Höhendifferenz +2.800 m. Anmeldung nötig, Übernachtung auf Alm.',
        url: 'https://www.karwendelmarsch.at' },
      { text: 'Gerntal bei Achenkirch',
        detail: 'Ruhiges Seitental bei Achenkirch. Wanderung zur Plumsjochhütte (1630 m), ca. 3 Std. mittelschwer (T2). Herrliche Aussicht auf den Achensee.' },
      { text: 'Wildtiere: Hirsch, Steinadler, Gämsen',
        detail: 'Gämsen auf den Felsen über Pertisau fast täglich sichtbar. Rotwild am frühen Morgen und Abend im Falzthurn-Tal. Steinadler kreist regelmäßig über dem See.' }
    ],
    tipp: 'Das Falzthurn-Tal lässt sich mit einem Miet-E-Bike bequem erkunden – keine eigene Anreise nötig. Hinterriss (Isarursprung) ist ~25 Min. ab Achensee.',
    anreise: 'Falzthurn: Ab Pertisau zu Fuß. Hinterriss/Isarursprung: über Achenkirch nordwärts, dann links ins Rißtal.',
    parkplatz: 'Parkplatz Falzthurn-Tal am Taleingang (kostenpflichtig Sommer)'
  },

  {
    id: 'zillertal',
    name: 'Zillertal',
    subtitle: 'Das berühmteste Tal Tirols',
    category: 'aktivitaet',
    driveMin: 35,
    driveKm: 30,
    photos: [
      'https://images.unsplash.com/photo-1699446270947-a9f24dfc5dc2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1579500613208-abca8dab15f0?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Musikalisches Herztal Tirols – Höhenstraße, Seilbahnen und das lebhafte Mayrhofen',
    description: 'Das Zillertal liegt nur 35 Minuten vom Achensee entfernt und ist eines der bekanntesten Alpentäler weltweit. Geprägt von Volksmusiktradition, herzlicher Bevölkerung und beeindruckender Bergkulisse zieht es jährlich Millionen an. Das Tal erstreckt sich von Jenbach bis nach Mayrhofen am Talschluss.\n\nBesonders schön: Die Zillertaler Höhenstraße (ab Zell am Ziller) ist eine der spektakulärsten Panoramastraßen Tirols und eine Traumfahrt für Autofahrer. Mayrhofen bietet mehrere Seilbahnen, das Erlebnisbad Mayrhofen und lebendige Dorfgastronomie. Die historische Zillertalbahn verbindet Jenbach mit Mayrhofen.',
    highlights: [
      { text: 'Zillertaler Höhenstraße (Panoramafahrt)',
        detail: 'Ca. 50 km Panoramastraße von Zell am Ziller Richtung Hochkrimml. Mautstraße (ca. € 12 PKW). Mehrere Aussichtspunkte mit Blick ins Zillertal. Mai–Oktober geöffnet.' },
      { text: 'Penkenbahn Mayrhofen (Bergpanorama)',
        detail: 'Gondelbahn von Mayrhofen auf 1785 m. Panoramarestaurant, Wanderwege. Ganzjährig geöffnet. Erw. ca. € 30 Hin & Rück.',
        url: 'https://www.mayrhofenbahnen.at' },
      { text: 'Zillertalbahn (Schmalspurbahn)',
        detail: 'Nostalgische Schmalspurbahn Jenbach–Mayrhofen, 32 km, stündlich. Tageskarte ca. € 23. Kombination mit Achenseebahn zu einem historischen Bahntag möglich.',
        url: 'https://www.zillertalbahn.at' },
      { text: 'Erlebnisbad Mayrhofen',
        detail: 'Freibad und Hallenbad, Rutschen, Sauna und Wellnessbereich. Eintritt Erw. ca. € 16, Kinder ca. € 10. Tägl. 10–21 Uhr geöffnet.',
        url: 'https://www.erlebnisbad-mayrhofen.at' },
      { text: 'Gauder Fest Zell am Ziller (Anfang Mai)',
        detail: 'Traditionelles Volksfest, eines der ältesten Tirols. Tracht, Volksmusik, Bier und Zillertaler Spezialitäten. Über das Maifest-Wochenende.',
        url: 'https://www.gauderfest.at' }
    ],
    tipp: 'Die Zillertalbahn ab Jenbach ist ein Erlebnis – Kombination mit der Achenseebahn zu einem historischen Bahntag möglich.',
    anreise: 'Von Achensee über Jenbach, A12/B169 ins Zillertal. Ca. 35 Min. nach Zell am Ziller, 45 Min. nach Mayrhofen.',
    parkplatz: 'Kostenpflichtige Parkplätze in Zell am Ziller und Mayrhofen'
  },

  /* ========== KULTUR ========== */
  {
    id: 'jenbach',
    name: 'Jenbach & Achenseebahn',
    subtitle: 'Historische Dampfbahn zum See',
    category: 'kultur',
    driveMin: 20,
    driveKm: 16,
    photos: [
      'https://images.unsplash.com/photo-1589800859107-75c00118cba5?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1712915834348-465676979779?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Ausgangspunkt am Inntal – die älteste Zahnradbahn Österreichs dampft seit 1889 den Berg hinauf',
    description: 'Jenbach liegt im Inntal auf 530 m und ist der wichtigste Einfallspunkt für den Achensee. Hier kreuzen sich drei historische Schmalspurbahnen – ein Unikum in Österreich. Das Highlight: Die Achenseebahn ist die älteste und steilste Zahnradbahn des Landes noch im Originalbetrieb. Seit 1889 fährt sie von Jenbach auf 530 m hoch zur Seepromenade auf 930 m.\n\nDie 50-minütige Fahrt mit der Dampflokomotive überwindet 400 Höhenmeter – ein unvergessliches Erlebnis für die ganze Familie. Wer mit dem PKW am Achensee ist, kann einen Ausflug nach Jenbach für einen halben Tag einplanen: Bahn fahren, Inntal erkunden, einkaufen.',
    highlights: [
      { text: 'Achenseebahn (Dampfzug, Mai–Oktober)',
        detail: 'Tägl. Abfahrt Jenbach ca. 10:05 & 14:05 Uhr. Fahrdauer 50 Min., 400 Höhenmeter. Erw. ca. € 24 Hin & Rück. Unbedingt vorab buchen – oft ausgebucht!',
        url: 'https://www.achenseebahn.at' },
      { text: 'Dreischienenkreuz Jenbach',
        detail: 'Am Bahnhof Jenbach treffen die Achenseebahn, die Zillertalbahn und die ÖBB-Hauptlinie aufeinander – das einzige Dreischienenkreuz Österreichs. Fotomotiv für Eisenbahnfans.' },
      { text: 'Zillertalbahn ab Jenbach',
        detail: 'Schmalspurbahn ins Zillertal (32 km bis Mayrhofen). Kombination: Achenseebahn hin + Zillertalbahn = Halbtagsausflug ohne Auto.',
        url: 'https://www.zillertalbahn.at' },
      { text: 'Einkaufen & Nahversorgung',
        detail: 'Supermarkt, Bäckerei und Tankstelle in Jenbach – beste Möglichkeit vor oder nach der Bergfahrt. Geöffnet auch sonntags.' },
      { text: 'Golfplatz Achensee',
        detail: '18-Loch-Platz in Pertisau auf 930 m, direkt am See. Greenfee ab € 55. Wunderschöne Lage zwischen Karwendel und Rofan.',
        url: 'https://www.golf-achensee.com' }
    ],
    tipp: 'Tickets für die Achenseebahn unbedingt vorab online buchen – in der Hauptsaison ist sie restlos ausgebucht.',
    anreise: 'A12 Ausfahrt Jenbach. Von München ~1,5 Std., von Innsbruck ~30 Min., vom Achensee ~20 Min.',
    parkplatz: 'Bahnhofsparkplatz Jenbach (kostenlos)'
  },

  {
    id: 'schwaz',
    name: 'Schwaz',
    subtitle: 'Die Silberstadt Tirols',
    category: 'kultur',
    driveMin: 30,
    driveKm: 24,
    photos: [
      'https://images.unsplash.com/photo-1651015659957-d349aa260bba?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1573044560106-0525667e6bac?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Einst reichste Stadt nördlich der Alpen – Silberbergwerk mit Grubenbahn, gotische Stadtpfarrkirche',
    description: 'Schwaz liegt 30 Min. vom Achensee im Inntal und war im 15./16. Jahrhundert die größte Bergbaustadt nördlich der Alpen. Bis zu 80 % des weltweit geförderten Silbers stammte aus diesem Berg – was Kaiser Karl V. finanzierte und die Fugger reich machte. Das Schwazer Silberbergwerk ist heute ein faszinierendes Museum: Mit der Grubenbahn geht es tief ins Berginnere.\n\nDer historische Stadtkern mit der Stadtpfarrkirche – der größten gotischen Hallenkirche Tirols – und dem mittelalterlichen Marktplatz ist in einem Spaziergang gut zu erkunden. Schwaz ist auch für Familien ideal, da das Bergwerk kindgerecht aufbereitet ist.',
    highlights: [
      { text: 'Schwazer Silberbergwerk',
        detail: 'Tägl. 9–17 Uhr (Sommer). Erw. € 18, Kinder (5–14 J.) € 11. Grubenbahn-Fahrt inklusive. Im Bergwerk ganzjährig 12 °C – Jacke mitbringen! Führung ~75 Min.',
        url: 'https://www.silberbergwerk.at' },
      { text: 'Stadtpfarrkirche (größte Hallenkirche Tirols)',
        detail: 'Erbaut 1460–1502. Bemerkenswerte Doppelkapelle (Bürger- und Ritterkapelle), spätgotische Reliefs und kunstvolles Chorgestühl. Eintritt frei.' },
      { text: 'Historischer Marktplatz',
        detail: 'Franziskanerplatz mit gut erhaltenen Bürgerhäusern aus dem 15./16. Jahrhundert. Wochenmärkte mittwochs und samstags. Schöne Kulisse für einen Kaffeestopp.' },
      { text: 'Burg Freundsberg',
        detail: 'Mittelalterliche Burg (12. Jh.) hoch über der Stadt. Bergfried besteigbar, Rundblick ins Inntal. Eintritt frei, Fußweg ~15 Min. vom Ortszentrum.',
        url: 'https://www.burgfreundsberg.at' },
      { text: 'Stadtmuseum Schwaz',
        detail: 'Geschichte der Silberbergbaustadt, bergbaukundliche Exponate und Stadtgeschichte. Günstig (Erw. ca. € 5). Kurzweilig auch für Nicht-Historiker.' }
    ],
    tipp: 'Im Bergwerk ganzjährig 12 °C – unbedingt eine Jacke mitbringen! Führung dauert ~75 Min., für Kinder ab 4 Jahren geeignet.',
    anreise: 'Von Achensee über Jenbach, A12 westwärts, Ausfahrt Schwaz. Ca. 30 Min.',
    parkplatz: 'Kostenloser Parkplatz am Silberbergwerk; Parkhaus Stadtzentrum'
  },

  /* ========== STÄDTE ========== */
  {
    id: 'hall',
    name: 'Hall in Tirol',
    subtitle: 'Die schönste Altstadt Tirols',
    category: 'stadt',
    driveMin: 45,
    driveKm: 38,
    photos: [
      'https://images.unsplash.com/photo-1651015813126-8786d134a731?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1524640317188-26affc060fe0?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Mittelalterliche Altstadt mit Münzturm, Stiftskirche und lebhaften Gassen – ein oft übersehenes Juwel',
    description: 'Hall in Tirol liegt 45 Min. vom Achensee entfernt und ist eine der am besten erhaltenen mittelalterlichen Städte Österreichs. Die autofreie Altstadt, die im 13. Jahrhundert durch den Salzhandel reich wurde, ist in wenigen Stunden zu Fuß erkunden. Der mächtige Münzturm – Überrest der einstigen Tiroler Münzstätte – dominiert das Stadtbild.\n\nHall ist weniger überlaufen als das benachbarte Innsbruck und bietet trotzdem historischen Charme. Der Obere Stadtplatz mit bunten Häuserfassaden und Cafés lädt zum Verweilen ein. Ideal als Halbtagsausflug, auch kombinierbar mit einem Besuch in Innsbruck (nur 10 Min. entfernt).',
    highlights: [
      { text: 'Münzturm (Stadtturm mit Aussicht)',
        detail: 'Ehemaliger Wachturm der Münzstätte, besteigbar (80 Stufen). Panoramablick über Hall und das Inntal. Eintritt ca. € 4.',
        url: 'https://www.hall-in-tirol.at' },
      { text: 'Stadtpfarrkirche St. Nikolaus',
        detail: 'Gotische Hallenkirche aus dem 14. Jahrhundert. Spätgotische Wandmalereien, kunstvolles Schnitzwerk. Kostenfreier Eintritt.' },
      { text: 'Oberer Stadtplatz (historisch)',
        detail: 'Mittelalterlicher Hauptplatz, umrahmt von bunten Bürgerhäusern. Cafés und Restaurants mit Außenbestuhlung. Wochenmarkt mittwochs und samstags.' },
      { text: 'Burg Hasegg',
        detail: 'Ehem. Münzburg, heute Museum der Tiroler Münzgeschichte. Führungen tägl., Eintritt Erw. ca. € 6. Schöner Blick auf die Altstadt.',
        url: 'https://www.burg-hasegg.at' },
      { text: 'Stiftskirche Hall',
        detail: 'Klosterkirche der Jesuiten aus dem 17. Jh. Barocke Innenausstattung mit eindrucksvollem Deckengemälde. Eintritt frei.' }
    ],
    tipp: 'Hall ist kaum überlaufen und parken ist kostenlos – ein echter Geheimtipp gegenüber dem touristischen Innsbruck.',
    anreise: 'Von Achensee über Jenbach, A12 Richtung Innsbruck, Ausfahrt Hall in Tirol. Ca. 45 Min.',
    parkplatz: 'Kostenlose Stadtrandparkplätze, dann kurzer Fußweg in die autofreie Altstadt'
  },

  {
    id: 'innsbruck',
    name: 'Innsbruck',
    subtitle: 'Alpenmetropole Tirols',
    category: 'stadt',
    driveMin: 50,
    driveKm: 42,
    photos: [
      'https://images.unsplash.com/photo-1553537316-86354ef82879?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1707133105893-1216d1cc4c53?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Zweimal olympisch, einmal Kaiserresidenz – Goldenes Dachl, Nordkettenbahn und lebhafte Altstadt',
    description: 'Innsbruck, Landeshauptstadt Tirols, liegt 50 Min. vom Achensee entfernt und ist eine der schönsten Alpenmetropolen Europas. Die historische Altstadt mit dem Goldenen Dachl (1494), der Kaiserlichen Hofburg und der Triumphpforte ist an einem Tag gut zu erkunden. Das Besondere: Direkt über der Stadtmitte erheben sich die Felswände der Nordkette – per Nordkettenbahn in 25 Min. auf über 2300 m.\n\nInnsbruck hat Universitätsflair, lebendige Gastronomie und ein gutes Einkaufsangebot. Die Bergisel-Skisprungschanze (Zaha-Hadid-Architektur) und das Swarovski Kristallwelten (20 Min.) sind weitere Ausflugsziele. Für einen vollen Tag ist die Innsbruck Card empfehlenswert.',
    highlights: [
      { text: 'Goldenes Dachl (Wahrzeichen)',
        detail: '2657 vergoldete Kupferschindeln, erbaut 1494 von Kaiser Maximilian I. Museum im Erdgeschoss (Erw. € 5). Das Dach selbst ist kostenlos zu besichtigen.',
        url: 'https://www.innsbruck.info' },
      { text: 'Hofburg & Hofkirche (Habsburger)',
        detail: 'Kaiserliche Residenz seit dem 15. Jh. Tägl. 9–17 Uhr. Erw. € 11. Hofkirche enthält das weltberühmte Kenotaph Kaiser Maximilians I. mit 28 Bronzestatuen.',
        url: 'https://www.hofburg-innsbruck.at' },
      { text: 'Nordkettenbahn (bis 2334 m, 25 Min.)',
        detail: 'Hungerburgbahn + 2 Seilbahnen bis Hafelekar auf 2334 m. Erw. Tagesticket ca. € 38. Vom Hafelekar 360°-Panorama über Innsbruck und die Alpen.',
        url: 'https://www.nordkette.com' },
      { text: 'Bergisel Skisprungschanze',
        detail: 'Ikonische Sprungschanze von Zaha Hadid (2001). Sky-Walk & Café auf 830 m Erw. € 10. Tägl. 10–18 Uhr (außer Wettkampftage). Traumblick über Innsbruck.',
        url: 'https://www.bergisel.info' },
      { text: 'Maria-Theresien-Straße (Einkaufen)',
        detail: 'Haupteinkaufsstraße Innsbrucks, fußläufig vom Goldenen Dachl. Triumphpforte am Südende, Annasäule in der Mitte. Viele Cafés und internationale Shops.' }
    ],
    tipp: 'Die Innsbruck Card (24h/48h/72h) beinhaltet alle Museen, Seilbahnen und öffentliche Verkehrsmittel – ab einem vollen Tag lohnt sie sich.',
    anreise: 'Von Achensee über Jenbach, A12 Richtung Innsbruck. Ca. 50 Min. Parken: Tiefgarage Hofburg oder Sillpark.',
    parkplatz: 'Mehrere Parkhäuser Innenstadt (~€ 2/Std.), besser: Parkieren am Stadtrand + Tram'
  },

  {
    id: 'kufstein',
    name: 'Kufstein',
    subtitle: 'Festungsstadt am Inn',
    category: 'stadt',
    driveMin: 40,
    driveKm: 35,
    photos: [
      'https://images.unsplash.com/photo-1659377464931-af98e24fa345?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1715606764932-f6f83ab8ed8a?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Mächtige Festung über dem Inn – Grenzstadt mit Charme, Kaiserorgel und bayerisch-österreichischer Gemütlichkeit',
    description: 'Kufstein liegt 40 Min. nördlich des Achensees, direkt an der österreichisch-bayerischen Grenze am Fluss Inn. Die mächtige Festung Kufstein (13. Jh.) thront auf einem Felsenhügel und bietet grandioisen Blick über Stadt, Inn und ins bayerische Voralpenland. Die Festung beherbergt ein Heimatmuseum und den Saalbau mit der weltberühmten Kaiserorgel.\n\nJeden Mittag um 12:00 Uhr erklingt die Kaiserorgel – die weltgrößte Freiluftorgel mit 4307 Pfeifen – über der ganzen Stadt. Die Fußgängerzone und der Untere Stadtplatz mit Cafés und Boutiquen laden zum Bummeln ein. Nur 15 Min. entfernt liegt der idyllische Hintersteiner See.',
    highlights: [
      { text: 'Festung Kufstein (Museum, Panorama)',
        detail: 'Tägl. 9–18 Uhr (Sommer). Erw. € 12, Kinder (6–14 J.) € 7. Inklusive Heimatmuseum, Festungsrundgang und Fahrt mit dem Festungsaufzug.',
        url: 'https://www.festung.kufstein.at' },
      { text: 'Kaiserorgel tägl. 12:00 Uhr (kostenlos)',
        detail: 'Weltgrößte Freiluftorgel (4307 Pfeifen, Bj. 1931). Täglich um 12:00 Uhr (auch sonntags). Vollständig kostenlos und von überall auf dem Stadtplatz zu hören.' },
      { text: 'Unterer Stadtplatz (Cafés, Bummeln)',
        detail: 'Gemütliche Fußgängerzone mit Cafés und Restaurants. Inn-nahe Terrassen mit Blick auf die Festung. Wochenmarkt samstags mit regionalen Produkten.' },
      { text: 'Hintersteiner See (15 Min.)',
        detail: 'Kleiner, smaragdgrüner Bergsee im Kaisergebirge. Kostenloser Badeplatz, Bootsvermietung, fantastisches Bergpanorama. Im Sommer sehr beliebt – früh kommen.' },
      { text: 'Kaisergebirge (Wandergebiet)',
        detail: 'Wandergebiet direkt bei Kufstein: Hintersteintal, Zahmer Kaiser (leicht) und Wilder Kaiser (anspruchsvoll). Kaiserklamm-Klettersteig (Schwierigkeit B/C).' }
    ],
    tipp: 'Das Orgelkonzert um 12:00 Uhr ist kostenlos und von überall auf dem Stadtplatz zu hören – ein einmaliges Erlebnis, das man nicht verpassen sollte.',
    anreise: 'Von Achensee über Jenbach, A12 ostwärts Richtung Kufstein, Ausfahrt Kufstein Süd. Ca. 40 Min.',
    parkplatz: 'Parkhaus am Inn/Festungsparkplatz (~€ 1,50/Std.)'
  },

  /* ========== SCHLECHTWETTER / INDOOR ========== */
  {
    id: 'kristallwelten',
    name: 'Swarovski Kristallwelten',
    subtitle: 'Weltberühmtes Kristallmuseum',
    category: 'indoor',
    driveMin: 30,
    driveKm: 25,
    photos: [
      'https://images.unsplash.com/photo-1762631970061-36492823c1d7?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1762632473304-7156d24e9056?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Spektakuläre Kristallwelt mit 17 Wunderkammern, Riesenskulptur und Designshop – perfekt für Regentage',
    description: 'Die Swarovski Kristallwelten in Wattens sind eine der meistbesuchten Attraktionen Österreichs und nur 30 Min. vom Achensee entfernt. Hinter dem riesigen, moosbedeckten Riesen-Gesicht (aus dem Wasser speit) öffnet sich eine faszinierende unterirdische Welt aus 17 Wunderkammern – gestaltet von internationalen Künstlern wie Salvador Dalí, Keith Haring und Tiffany.\n\nDie Kristallwelten verbinden Kunst, Natur und Kristall auf einzigartige Weise. Der weitläufige Garten mit begehbaren Installationen, der Designshop und das Restaurant machen daraus einen Halbtagsausflug. Bei Regenwetter eine der besten Optionen der gesamten Region.',
    highlights: [
      { text: '17 Wunderkammern (vollständig Indoor)',
        detail: 'Jede Kammer von einem anderen Weltkünstler gestaltet. Themen: Licht, Spiegelung, Farbe, Natur. Ca. 1,5–2 Stunden Besichtigungszeit einplanen.',
        url: 'https://kristallwelten.swarovski.com' },
      { text: 'Der Kristallriese (Außenskulptur)',
        detail: 'Das Wahrzeichen: Ein mächtiges Gesicht aus Moos, aus dessen Mund ein Wasserfall über Kristallstufen fließt. Der Garten darum herum ist frei zugänglich.' },
      { text: 'Wunderkammer Originalinstallationen',
        detail: 'Unter anderem: Kristalldom (6 Meter hoch, 100.000 Kristalle), Salvador-Dalí-Werk, Brian-Eno-Lichtinstallation und rotierender Spiegelsaal.' },
      { text: 'Design-Shop & Restaurant',
        detail: 'Einer der größten Swarovski-Shops weltweit. Restaurant Daniela mit regionaler Küche und Blick auf den Garten. Auch ohne Museumseintritt zugänglich.' },
      { text: 'Öffnungszeiten & Preise',
        detail: 'Tägl. 9–18 Uhr (letzter Einlass 17 Uhr). Erw. ca. € 25, Kinder (4–18 J.) ca. € 12. Familienticket verfügbar. Online-Buchung empfohlen.',
        url: 'https://kristallwelten.swarovski.com' }
    ],
    tipp: 'Am frühen Nachmittag sind weniger Besucher vor Ort. Das Glitzern der Kristalle in der Dämmerung kurz vor Schließung ist besonders beeindruckend.',
    anreise: 'Von Achensee über Jenbach, A12 Richtung Innsbruck, Ausfahrt Wattens. Ca. 30 Min. Gut ausgeschildert.',
    parkplatz: 'Großer kostenloser Parkplatz direkt am Eingang Kristallwelten'
  },

  {
    id: 'kletterhalle',
    name: 'Klettern & Bouldern Innsbruck',
    subtitle: 'Indoor-Klettern bei jedem Wetter',
    category: 'indoor',
    driveMin: 50,
    driveKm: 42,
    photos: [
      'https://images.unsplash.com/photo-1564769662533-4f00a87b4056?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1696105538782-7815474f28e0?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Eine der größten Kletterhallen Österreichs – für alle Niveaus, Ausrüstungsverleih vor Ort',
    description: 'Bei Regenwetter ist Innsbruck die Kletterhauptstadt Österreichs. Die Kletterhalle Innsbruck (kletterzentrum.at) ist eine der größten Anlagen des Landes mit Routen für alle Schwierigkeitsgrade – von Anfänger bis Profi. Auf mehreren Stockwerken gibt es Toprope-, Vorstieg- und Bouldering-Bereiche.\n\nEinsteigerfreundlich: Ausrüstung (Schuhe, Gurt, Sicherungsgerät) kann vor Ort geliehen werden. Kletterkurse sind buchbar. Alternativ bietet das Boulderbar Innsbruck reines Bouldern ohne Sicherungsseil – ideal für Spontanbesuche ohne Voranmeldung.',
    highlights: [
      { text: 'Kletterzentrum Innsbruck',
        detail: 'Toprope- und Vorstiegsrouten aller Schwierigkeitsgrade (3a–9a). Eintrittskarte Erw. ca. € 14, Ausrüstungsverleih ca. € 8. Keine Voranmeldung nötig.',
        url: 'https://www.kletterzentrum.com' },
      { text: 'Boulderbar Innsbruck',
        detail: 'Reines Bouldern (ohne Seil), modern eingerichtet. Erw. ca. € 12 Tageseintritt. Schuhverleih inklusive. Wöchentlich neue Routen.',
        url: 'https://www.boulderbar.at' },
      { text: 'Anfängerkurse & Familienklettern',
        detail: 'Halbtageskurse für Einsteiger buchbar, auch mit Kindern ab 6 Jahren. Kurs inklusive Material ca. € 45 pro Person.' },
      { text: 'Klettergarten Innsbruck (outdoor)',
        detail: 'Bei gutem Wetter: Naturfelsen direkt in der Stadt (Kletteranlage am Inn, kostenlos). Routen 4a–7c, für Toprope und Vorstieg.' },
      { text: 'Kombinierbar mit Innsbruck-Besuch',
        detail: 'Beide Hallen liegen in der Nähe der Innenstadt – Kombination mit Stadtbesuch, Einkaufen und Café problemlos möglich.' }
    ],
    tipp: 'Für Spontanbesuche empfiehlt sich das Boulderbar – dort ist keine Voranmeldung nötig und Anfänger sind herzlich willkommen.',
    anreise: 'Von Achensee über Jenbach, A12 Richtung Innsbruck. Ca. 50 Min. Beide Hallen mit Google Maps auffindbar.',
    parkplatz: 'Straßenparkplätze in der Nähe oder Tiefgarage Innenstadt Innsbruck'
  },

  {
    id: 'wellness',
    name: 'Spa & Wellness am See',
    subtitle: 'Entspannen bei jedem Wetter',
    category: 'indoor',
    driveMin: 0,
    driveKm: 0,
    photos: [
      'https://images.unsplash.com/photo-1770625467983-8cb4168e4de0?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1764942225260-4bd3400d9eba?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Mehrere Wellnesshotels am Achensee bieten Sauna, Dampfbad und Pool – auch für Tagesgäste',
    description: 'Der Achensee ist kein klassisches Bäderreiseziel – doch mehrere Hotels der Region bieten ausgezeichnete Spa-Bereiche, die auch Tagesgäste gegen Eintritt nutzen können. Besonders bekannt: das Wellnesshotel Das Posthotel in Achenkirch und das Sporthotel Achensee in Maurach, beide mit Panoramasauna mit Seeblick.\n\nAls öffentliche Therme empfiehlt sich die Alpentherme Schwangau (30 Min. über die Grenze nach Bayern) oder die Aqua Dome Tirol Therme in Längenfeld (2 Std.). Für kürzere Wege: Bäder und Hallenbäder in Jenbach und Schwaz nutzen.',
    highlights: [
      { text: 'Posthotel Achenkirch (Tagesgast)',
        detail: 'Wellness-Oase mit Infinity-Pool, Panoramasauna, Dampfbad und Außenpool. Tagesgast-Eintritt auf Anfrage. Empfehlung: unter Woche.',
        url: 'https://www.posthotel.at' },
      { text: 'Sporthotel Achensee Maurach',
        detail: 'Hallenbad, Sauna mit Seeblick, Massage. Direkt am Seeufer. Externe Gäste nach Verfügbarkeit (Reservierung nötig).',
        url: 'https://www.sporthotel-achensee.at' },
      { text: 'Aqua Dome Tirol Therme (2 Std.)',
        detail: 'Eine der bekanntesten Thermen Österreichs im Ötztal. Beeindruckende Architektur, Thermalwasser. Erw. ab ca. € 38/Tag.',
        url: 'https://www.aqua-dome.at' },
      { text: 'Massage & Ayurveda am See',
        detail: 'Mehrere Hotels bieten Einzel-Massagen und Behandlungen als Tagesgast. Buchung direkt beim Hotelkosmetik-Studio, ca. 60 Min. ab € 75.' },
      { text: 'Yoga & Meditation',
        detail: 'Yogakurse am Achensee werden von lokalen Studios und Hotels angeboten. Gelegentlich kostenlose Outdoor-Sessions am Seeufer bei Sonnenaufgang.' }
    ],
    tipp: 'Vor dem Besuch immer anrufen – Tagesgäste werden nur nach freien Kapazitäten aufgenommen. Unter der Woche ist die Chance deutlich besser als am Wochenende.',
    anreise: 'Die genannten Hotels befinden sich direkt am Achensee. Kein Auto nötig.',
    parkplatz: 'Parkplatz beim jeweiligen Hotel (kostenlos für Gäste)'
  },

  /* ========== WEITERE STÄDTE ========== */
  {
    id: 'alpbach',
    name: 'Alpbach',
    subtitle: '„Schönstes Dorf Österreichs"',
    category: 'stadt',
    driveMin: 45,
    driveKm: 38,
    photos: [
      'https://images.unsplash.com/photo-1773754337628-ccc15dc92d30?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1758998076685-d9006a7e7b8b?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Märchendorf im Bergkessel – charakteristische Tiroler Holzhäuser, Gondelbahn und mondänes Alpbachtal',
    description: 'Alpbach liegt 45 Min. vom Achensee entfernt und wurde mehrfach zum schönsten Dorf Österreichs gewählt. Das Dorf auf 973 m ist bekannt für seine einheitlich gestalteten Tiroler Holzhäuser mit bunten Blumenkästen – ein Anblick, der seinesgleichen sucht. Der kleine Ortskern ist autofrei und in einer halben Stunde zu Fuß erkundet.\n\nAlpbach ist auch als Ort des Europäischen Forums Alpbach (jährlich im August) bekannt, wo Politiker, Wissenschaftler und Wirtschaftsführer zusammentreffen. Die Wiedersberger Horn-Gondelbahn (1877 m) erschließt schöne Wanderwege. Im Alpbachtal gibt es zudem gute Restaurants mit Tiroler Küche.',
    highlights: [
      { text: 'Historischer Ortskern (autofreies Dorf)',
        detail: 'Einheitliche Tiroler Holzarchitektur aus dem 17./18. Jh., gepflegte Blumenfenster, Dorfkirche. Spaziergang durch den Ort dauert ca. 30 Min. Eintritt frei.' },
      { text: 'Wiedersberger Horn Gondelbahn',
        detail: 'Aufstieg auf 1877 m mit Panoramablick auf Alpbachtal und Inn. Sommer- und Winterbetrieb. Erw. ca. € 24 Hin & Rück.',
        url: 'https://www.alpbachtal.at' },
      { text: 'Europäisches Forum Alpbach (August)',
        detail: 'Internationales Konferenzforum mit über 700 Veranstaltungen pro Jahr. Manche öffentliche Vorträge kostenlos zugänglich.',
        url: 'https://www.alpbach.org' },
      { text: 'Lokale Tiroler Gastronomie',
        detail: 'Das Böglerhof (Alpbach) und das Jakober (Dorfplatz) gelten als beste Küche im Ort. Reservierung empfohlen.' },
      { text: 'Schatzbergbahn (Nachbarort Auffach)',
        detail: 'Weitere Gondelbahn ins Skigebiet Wildschönau in 10 Min. Fahrzeit. Sommerwandergebiet, Seilpark und Mountainbike-Trails.',
        url: 'https://www.wildschoenau.com' }
    ],
    tipp: 'Alpbach eignet sich gut für einen frühen Morgenspaziergang bevor die Tagestouristen eintreffen – das Dorf ist dann besonders idyllisch.',
    anreise: 'Von Achensee über Jenbach, A12 ostwärts, Ausfahrt Brixlegg, dann nach Alpbach bergauf. Ca. 45 Min.',
    parkplatz: 'Parkplatz am Ortseingang Alpbach (kostenpflichtig Sommer, ca. € 4/Tag)'
  },

  {
    id: 'rattenberg',
    name: 'Rattenberg',
    subtitle: 'Kleinste Stadt Österreichs',
    category: 'stadt',
    driveMin: 35,
    driveKm: 30,
    photos: [
      'https://images.unsplash.com/photo-1701815457704-beeabb3a7d46?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1677806013911-e1b9e081e155?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Nur 500 Einwohner, aber ein mittelalterlicher Charme der besonderen Art – Glaskunst und Burgruine',
    description: 'Rattenberg ist mit nur 500 Einwohnern die kleinste Stadt Österreichs – und eine der am schönsten erhaltenen Kleinstädte des Inntals. Die Altstadt ist komplett unter dem mächtigen Burghügel gelegen und war im Mittelalter ein wichtiger Zollposten am Inn. Die engen Gassen mit bunten Laubengängen und Boutiquen verströmen einen einzigartigen Charme.\n\nRattenberg ist berühmt für seine Glaskunst: Mehrere Glasbläsereien und -shops prägen das Ortsbild. In den kleinen Werkstätten kann man den Handwerkern bei der Arbeit zuschauen. Die Ruine der Burg Rattenberg hoch über der Stadt bietet einen schönen Aussichtspunkt.',
    highlights: [
      { text: 'Historische Altstadt (Laubengänge)',
        detail: 'Mittelalterliche Gassen mit Laubengängen, einzigartig in Tirol. Flanieren, Schauen und Einkaufen ohne Eintritt. Besonders schön nachmittags mit Sonnenlicht.' },
      { text: 'Augustiner Glaskunst Rattenberg',
        detail: 'Traditionsreiche Glashütte mit Schauproduktion – Glasbläser bei der Arbeit zuschauen. Shop mit handgefertigten Glaswaren.',
        url: 'https://www.glaskunst.at' },
      { text: 'Burgruine Rattenberg (Aussicht)',
        detail: 'Aufstieg zur Ruine (15 Min. zu Fuß), Blick über Inntal und Rattenberger Altstadt. Ruine frei zugänglich. Abends romantisch beleuchtet.' },
      { text: 'Stadtpfarrkirche & Augustinermuseum',
        detail: 'Gotische Kirche mit barocker Ausstattung. Augustinermuseum zeigt Tiroler Glasmalerei und Stadtgeschichte. Eintritt ca. € 5.' },
      { text: 'Innufer-Promenade',
        detail: 'Schöner Spazierweg am Inn unterhalb der Burgruine. Blick auf den Fluss und ins Karwendel. Kostenlos zugänglich.' }
    ],
    tipp: 'Rattenberg liegt direkt an der A12 und eignet sich perfekt als kurzer Zwischenstopp auf dem Weg nach oder von Kufstein (15 Min. entfernt).',
    anreise: 'Von Achensee über Jenbach, A12 ostwärts, Ausfahrt Rattenberg/Kramsach. Ca. 35 Min.',
    parkplatz: 'Kostenloser Parkplatz am Innufer (5 Min. Fußweg zur Altstadt)'
  },

  /* ========== NATUR & WANDERN ========== */
  {
    id: 'gaisalm',
    name: 'Gaisalm-Wanderweg',
    subtitle: 'Leichte Wanderung am Ostufer',
    category: 'natur',
    driveMin: 0,
    driveKm: 0,
    photos: [
      'https://images.unsplash.com/photo-1618890940790-be56fbd98ad0?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1643892492756-ffc3d71f8cd1?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Bootsfahrt zur Gaisalm + Wanderung zurück am Ostufer – einer der schönsten Spazierwege am See',
    description: 'Die Gaisalm liegt am östlichen Seeufer des Achensees und ist nur per Boot oder zu Fuß erreichbar – kein Auto kommt hin. Das macht sie zu einem der wildesten und ursprünglichsten Orte am See. Die Bootsfahrt ab Pertisau dauert ca. 15 Minuten und gehört selbst schon zum Erlebnis.\n\nAb der Gaisalm führt ein gut ausgebauter Wanderweg zurück nach Pertisau – ca. 5 km entlang des Ostufers, leicht und kindertauglich. Der Weg verläuft durch Mischwälder direkt am Wasser, mit immer wechselnden Blicken über den See auf das Rofangebirge. Kein Auto erforderlich.',
    highlights: [
      { text: 'Seeschifffahrt zur Gaisalm',
        detail: 'Hinfahrt mit der Linienschifffahrt ab Pertisau (ca. 15 Min., ca. € 8). Ankunft an der ursprünglichen Alm, die nur per Boot erreichbar ist.',
        url: 'https://www.achenseeschifffahrt.at' },
      { text: 'Gaisalm – einfache Almhütte',
        detail: 'Kleine Almhütte mit Tiroler Jause (Brettljause, Tiroler Speck, Bauernbrot). Keine großen Gerichte – einfach und authentisch. Sitzplätze begrenzt.' },
      { text: 'Ostufer-Wanderweg zurück (5 km, T1)',
        detail: 'Leichter Wanderweg entlang des Ostufers zurück nach Pertisau. Höhenunterschied minimal, Dauer ca. 1,5 Std. Kein Kinderwagen (leichte Wurzeln).' },
      { text: 'Keine Straße – kein Autoverkehr',
        detail: 'Das Ostufer ist straßenfrei. Totale Ruhe, nur Vogelgezwitscher und Wellenrauschen. Selbst in der Hochsaison nur wenige Wanderer.' },
      { text: 'Baden unterwegs',
        detail: 'Mehrere kleine unmarkierte Badestellen am Ostufer direkt am Wanderweg. Klares, kühles Wasser – natürlicher Trinkwasserqualität.' }
    ],
    tipp: 'Morgens mit dem ersten Schiff fahren (9 Uhr), gemütlich wandern und mittags wieder in Pertisau ankommen – ideal für Familien mit Kindern ab 5 Jahren.',
    anreise: 'Bootsanlegestelle Pertisau (Schifffahrt direkt im Ort, kein Auto nötig).',
    parkplatz: 'Kein Parkplatz nötig – Wanderung beginnt und endet am Ortszentrum Pertisau'
  },

  {
    id: 'kundler-klamm',
    name: 'Kundler Klamm',
    subtitle: 'Dramatische Wildbach-Schlucht',
    category: 'natur',
    driveMin: 25,
    driveKm: 20,
    photos: [
      'https://images.unsplash.com/photo-1569325231509-ee46737bc6b4?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1757858469558-db30cd1fe135?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Beeindruckende Kalksteinklamm mit Stegen und Brücken – leicht begeh­bar, auch bei leichtem Regen reizvoll',
    description: 'Die Kundler Klamm liegt zwischen Kundl und Breitenbach am Inn, nur 25 Min. vom Achensee entfernt. Der wilde Wildbach „Kundler Ache" hat sich über Jahrtausende tief in den Kalkstein eingeschnitten und eine dramatische Schlucht geformt. Gut gesicherte Holzstege und Brücken führen durch die engste Stelle der Klamm.\n\nDer Weg ist leicht (T1-T2), ca. 2 km (einfach), gut befestigt und auch bei leichtem Regen begehbar – die Feuchtigkeit macht die Klamm sogar noch mystischer. Familien mit Kindern ab 4 Jahren kommen hier auf ihre Kosten. Eintritt ist frei.',
    highlights: [
      { text: 'Klammweg mit Holzstegen (2 km, T1)',
        detail: 'Gesicherte Stege und Treppen durch die engste Stelle. Einfach, ca. 1 Std. Gehzeit (hin und zurück). Festes Schuhwerk empfohlen, es kann rutschig sein.' },
      { text: 'Kalksteinfelsen & Wasserfälle',
        detail: 'Felsige Schluchtwände bis 30 m hoch. Mehrere kleine Wasserfälle und Stromschnellen. Besonders schön nach Regenfällen.' },
      { text: 'Kostenloser Eintritt',
        detail: 'Der Klammweg ist frei zugänglich, kein Eintritt. Parkplatz am Eingang kostenlos. Ideal auch als spontaner Ausflug.' },
      { text: 'Auch bei leichtem Regen lohnend',
        detail: 'Die Klamm ist durch die Schluchtwände von oben teilweise geschützt. Bei Nieselregen besonders stimmungsvoll – weniger Betrieb, mystische Atmosphäre.' },
      { text: 'Kombination mit Rattenberg',
        detail: 'Kundl liegt 10 Min. von Rattenberg entfernt – beide Ausflüge lassen sich an einem Halbtag kombinieren.' }
    ],
    tipp: 'Nach Regenperioden führt der Bach viel Wasser – dann ist die Klamm am beeindruckendsten. An sehr heißen Tagen bietet die Klamm angenehme Kühle.',
    anreise: 'Von Achensee über Jenbach, A12 ostwärts, Ausfahrt Kundl. Dann beschildert Richtung Klamm. Ca. 25 Min.',
    parkplatz: 'Kostenloser Parkplatz am Klammeingang Kundl'
  },

  {
    id: 'zireiner-see',
    name: 'Zireiner See',
    subtitle: 'Smaragdgrüner Bergsee auf 1798 m',
    category: 'natur',
    driveMin: 40,
    driveKm: 35,
    photos: [
      'https://images.unsplash.com/photo-1600807497639-3b5d8e74a232?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1600298882525-1ac025c98b68?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Smaragdgrüner Hochgebirgssee in den Brandenberger Alpen – mittelschwere Wanderung mit traumhafter Belohnung',
    description: 'Der Zireiner See liegt auf 1798 m in den Brandenberger Alpen und ist einer der schönsten und am wenigsten bekannten Bergseen Tirols. Das smaragdgrüne Wasser, die umliegenden Gipfel und die Stille machen ihn zu einem Geheimtipp abseits des Massentourismus. Die Wanderung vom Ausgangspunkt Aschau (Zillertal) dauert ca. 2,5–3 Stunden und ist mittelschwer (T2-T3).\n\nAlternativ: Über Kramsach aufsteigen (etwas kürzer). Der Weg führt durch Almwiesen, Latschenwälder und felsige Abschnitte. Oben wartet ein kristallklarer Badesee – der Sprung ins kühle Wasser nach dem Aufstieg ist legendär. Badeparadies ohne Eintritt.',
    highlights: [
      { text: 'Wanderung Aschau–Zireiner See (T2)',
        detail: 'Aufstieg ab Parkplatz Aschau (Zillertal), ca. 700 Hm Aufstieg, 2,5–3 Std. Gehzeit. Mittelschwer, gutes Schuhwerk nötig. Markierter Weg.' },
      { text: 'Baden im Hochgebirgssee',
        detail: 'Der See ist im Sommer badetauglich (15–18°C Wassertemperatur). Kein Eintritt, kein Betrieb, keine Infrastruktur – nur Natur pur.' },
      { text: 'Rastkaser Almhütte',
        detail: 'Almhütte ca. 20 Min. unterhalb des Sees. Einfache Tiroler Küche, Brettljause. Geöffnet Juli–September.' },
      { text: 'Panorama auf Brandenberger Alpen',
        detail: 'Vom Seeufer Rundblick auf Köllenspitze (2238 m) und die ruhigen Gipfel der Brandenberger Alpen – deutlich ruhiger als Karwendel oder Rofan.' },
      { text: 'Abstieg via Kramsach möglich',
        detail: 'Alternative Abstiegsroute über Kramsach ins Inntal (ca. 3 Std. Gesamtzeit). Erfordert Shuttle oder zweites Auto.' }
    ],
    tipp: 'Früh starten – der Parkplatz in Aschau ist klein und bereits um 9 Uhr voll. Sonnencrème nicht vergessen, auf 1800 m brennt die Sonne stark.',
    anreise: 'Von Achensee über Jenbach, A12 ins Zillertal (Ausfahrt Zillertal), dann nach Aschau/Zillertal. Ca. 40 Min.',
    parkplatz: 'Kleiner Parkplatz Aschau am Wanderweg-Eingang (kostenfrei, früh kommen!)'
  },

  {
    id: 'tratzberg',
    name: 'Schloss Tratzberg',
    subtitle: 'Renaissance-Juwel im Inntal',
    category: 'kultur',
    driveMin: 25,
    driveKm: 20,
    photos: [
      'https://images.unsplash.com/photo-1598871955824-3db4b5f9494d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1566999573217-25c859ec1450?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Eines der besterhaltenen Renaissance-Schlösser Österreichs – Prunkräume, Stammbaum der Habsburger und Inntal-Aussicht',
    description: 'Schloss Tratzberg liegt hoch über dem Inntal zwischen Jenbach und Schwaz und ist eines der am besten erhaltenen Renaissance-Schlösser Österreichs. Das Schloss wurde im 15. Jahrhundert von der Familie Tänzl als Jagdschloss erbaut und später von den Fuggern – den reichsten Kaufleuten der Renaissance – ausgebaut.\n\nDas Innere ist beeindruckend: prachtvolle Ritterrüstungen, der berühmte Habsburger-Stammbaum (ein riesiges Wandgemälde mit 148 Figuren), und original erhaltene Prunkräume. Geführte Touren zeigen die Geschichte der Renaissancezeit und des Bergbaus im Inntal.',
    highlights: [
      { text: 'Habsburger-Stammbaum (Wandgemälde)',
        detail: 'Einzigartiges Wandgemälde im Habsburger Saal mit 148 Porträtfiguren des Kaiserhauses. Entstand um 1508 – kunsthistorisch bedeutend.' },
      { text: 'Geführte Schlossführung',
        detail: 'Tägl. 10–16 Uhr (Apr–Nov). Führungen stündlich, Dauer ca. 50 Min. Erw. ca. € 15, Kinder ca. € 8. Ohne Führung kein Einlass.',
        url: 'https://www.schloss-tratzberg.at' },
      { text: 'Prunkräume & Ritterrüstungen',
        detail: 'Originalgetreu eingerichtete Repräsentationsräume mit Fugger-Möbeln, Gemälden, Ritterrüstungen und historischen Waffen.' },
      { text: 'Panorama-Aussicht auf das Inntal',
        detail: 'Von der Schlossterrasse überblickt man das gesamte Inntal von Jenbach bis Schwaz – ca. 15 km flussauf- und abwärts.' },
      { text: 'Schlosskaffe & Garten',
        detail: 'Schlosscafé im historischen Gewölbe, Schlossgarten mit Obstbäumen. Nachmittäglicher Kuchenstopp ist beliebt.' }
    ],
    tipp: 'Schloss Tratzberg lässt sich gut mit Schwaz (10 Min.) zu einem Kulturtag verbinden – Vormittag Tratzberg, Nachmittag Silberbergwerk.',
    anreise: 'Von Achensee über Jenbach, B171 Richtung Schwaz, dann beschildert nach Schloss Tratzberg. Ca. 25 Min. Ausschilderung ab der Hauptstraße.',
    parkplatz: 'Kostenloser Parkplatz am Schlosseingang'
  },

  /* ========== AKTIVITÄTEN – ACTION ========== */
  {
    id: 'paragliding',
    name: 'Paragliding Tandemflüge',
    subtitle: 'Über den Achensee in die Luft',
    category: 'aktivitaet',
    driveMin: 0,
    driveKm: 0,
    photos: [
      'https://images.unsplash.com/photo-1716287674661-e9f9bb218faf?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1560354142-b8c5b2239279?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Tandemflug mit Profi-Pilot vom Rofan – türkisblauer See und Karwendelgipfel aus der Vogelperspektive',
    description: 'Ein Paragliding-Tandemflug über dem Achensee gehört zu den spektakulärsten Erlebnissen der Region. Zusammen mit einem erfahrenen Piloten startet man vom Rofan oder vom Karwendelhang, gleitet über den türkisblauen See und landet sanft am Seeufer. Die Aussicht auf das Inntal, das Karwendel und die 9 km lange Seefläche ist von oben unbeschreiblich.\n\nKeine Vorkenntnisse nötig: Tandemflüge sind für jedermann ab ca. 16 Jahren buchbar. Der Pilot übernimmt alles, der Passagier lehnt sich zurück und genießt. Flugdauer je nach Thermik 15–40 Minuten. Anbieter am Achensee bieten ganzjährig Flüge an (je nach Wetterlage).',
    highlights: [
      { text: 'Flugschule Achensee (Tandemflüge)',
        detail: 'Zertifizierte Tandemflüge mit erfahrenen DHV-Piloten. Start meist vom Rofan (per Seilbahn) oder Karwendelhang. Dauer 15–40 Min., Preis ab ca. € 120/Person.',
        url: 'https://www.flugschule-achensee.at' },
      { text: 'Start vom Rofan (1834 m)',
        detail: 'Klassischer Startpunkt: Mit der Rofanseilbahn hinauf, dann starten. Blick auf See und Inntal gleichzeitig. Saisonstart April, abhängig von Thermik.' },
      { text: 'Was erwartet mich beim Tandemflug?',
        detail: 'Kurze Einweisung, dann gemeinsamer Start. Kein Anlaufnehmen nötig. Während des Fluges freie Hände – perfekt für Fotos. Landung sanft am Seeufer oder Wiesenparkplatz.' },
      { text: 'Voraussetzungen & Buchung',
        detail: 'Mindestalter ca. 14–16 Jahre (je Anbieter), max. Körpergewicht ~100 kg. Wetterfenster nötig – Flug bei Nieselregen abgesagt. Online vorbuchen, Flex-Termin empfohlen.' },
      { text: 'GoPro-Video-Option',
        detail: 'Viele Anbieter bieten professionelle Kameraausrüstung am Helm an. Video und Fotos des Fluges gegen Aufpreis (ca. € 30) erhältlich.' }
    ],
    tipp: 'Früh morgens ist die Thermik noch ruhig – ideale Zeit für einen sanften Genussflug. Mittags kann es turbulenter werden (Erfahrenere bevorzugen das).',
    anreise: 'Startplätze direkt am Achensee erreichbar. Treffpunkt je nach Anbieter am Rofan oder Pertisau.',
    parkplatz: 'Parkplatz Rofanbahn Maurach oder Pertisau (je nach Startpunkt)'
  },

  {
    id: 'airrofan',
    name: 'AirRofan & Skyglider',
    subtitle: 'Flying Fox und Abenteuer auf 1800 m',
    category: 'aktivitaet',
    driveMin: 5,
    driveKm: 3,
    photos: [
      'https://images.unsplash.com/photo-1768465105286-92a1d4d6d66b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1660905711717-902375e210b1?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Rasanter Skyglider über die Baumwipfel des Rofan – Adrenalin mit Panoramablick auf den Achensee',
    description: 'Der AirRofan im Rofangebirge ist eine der aufregendsten Outdoor-Attraktionen am Achensee. Per Rofanseilbahn gelangt man auf 1834 m, wo das Abenteuergelände mit mehreren Elementen wartet. Herzstück ist der Skyglider – eine Seilrutsche (Flying Fox), bei der man schwerelos über die Bergwiesen und Baumwipfel gleitet und dabei den Achensee weit unten schimmern sieht.\n\nDas AirRofan-Areal umfasst zudem einen Waldseilpark (Kletterpark), Mountainbike-Trails ab Bergstation und im Sommer eine Sommerrodelbahn. Die Kombination aus Seilbahn-Auffahrt und mehreren Attraktionen macht es zum idealen Halbtagesausflug für Familien und Abenteuerlustige.',
    highlights: [
      { text: 'Skyglider (Flying Fox)',
        detail: 'Rasante Seilrutsche über die Bergwiesen auf ca. 1800 m Seehöhe. Blick auf den Achensee während der Fahrt. Einzelfahrt ca. € 8–12, Kombitickets verfügbar.',
        url: 'https://www.rofan.at' },
      { text: 'Waldseilpark Rofan',
        detail: 'Kletterpark in den Bäumen der Bergstation. Mehrere Parcours von leicht bis schwierig. Geeignet ab 5 Jahren, Sicherheitsausrüstung inklusive.' },
      { text: 'Sommerrodelbahn',
        detail: 'Alpine Coaster-Rodelbahn an der Bergstation. Fahrtdauer ca. 2 Min. Preis ca. € 6/Fahrt. Kinder ab ca. 3 Jahren mit Begleitung erlaubt.' },
      { text: 'Mountainbike-Trails ab Bergstation',
        detail: 'Mehrere MTB-Strecken vom Gipfel hinunter ins Tal. Vom gemütlichen Naturweg bis zum technischen Singletrail. Bike-Transport mit Seilbahn möglich.' },
      { text: 'Kombi-Ticket Seilbahn + Aktivitäten',
        detail: 'Kombination aus Seilbahnticket und AirRofan-Aktivitäten günstiger als Einzelkauf. Tageskarte Erw. ab ca. € 35, Familie ca. € 90.',
        url: 'https://www.rofan.at' }
    ],
    tipp: 'Morgens zuerst zum Skyglider – die Warteschlange ist da noch kurz. Kinder-Mindestalter und Gewichtslimits am Eingang beachten.',
    anreise: 'Talstation Rofanbahn Maurach, 5 Min. ab Pertisau. Parkplatz direkt an der Seilbahn.',
    parkplatz: 'Kostenloser Großparkplatz Talstation Maurach'
  },

  {
    id: 'adlerhorst',
    name: 'Adlerhorst – Greifvögel & Falknerei',
    subtitle: 'Adler, Falken und Eulen hautnah erleben',
    category: 'aktivitaet',
    driveMin: 20,
    driveKm: 16,
    photos: [
      'https://images.unsplash.com/photo-1713559919329-274431e6e994?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1571246772677-d5961802e57d?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Greifvogel-Shows und Falkner-Vorführungen in Tirol – Adler und Falken fliegen über die Köpfe der Zuschauer',
    description: 'In der Region rund um den Achensee gibt es mehrere Greifvogel-Stationen und Falknereibetriebe, die beeindruckende Vorführungen mit Adlern, Falken, Milanen und Eulen zeigen. Die Tiere fliegen frei über das Publikum hinweg – ein unvergessliches Erlebnis für Kinder und Erwachsene.\n\nDie bekannteste Station in der Nähe ist die Greifvogel- und Eulenstation Söll im Kaisergebirge (ca. 45 Min.) sowie die Falkner-Schauflüge am Alpenzoo Innsbruck. Lokal gibt es Falknerei-Kurse und Privatstunden, bei denen man selbst einen Falken auf der Faust tragen und fliegen lassen kann.',
    highlights: [
      { text: 'Alpenzoo Innsbruck – Greifvogelvoliere',
        detail: 'Der Alpenzoo Innsbruck zeigt heimische Greifvögel und bietet regelmäßige Fütterungsshows. Tägl. 9–18 Uhr. Erw. € 15, Kinder € 7.',
        url: 'https://www.alpenzoo.at' },
      { text: 'Greifvogelstation Söll (Kaisergebirge)',
        detail: 'Tägliche Greifvogelshows (Juli–Sept.) mit Adlern und Falken, die frei über die Zuschauer fliegen. Eintritt Erw. ca. € 10. Ca. 45 Min. ab Achensee.',
        url: 'https://www.greifvogelstation.at' },
      { text: 'Falkner-Erlebniskurs (halbertags)',
        detail: 'Privatstunde mit einem Falkner: Greifvogel auf der Faust tragen, fliegen lassen, Grundlagen der Falknerei. Buchbar über lokale Anbieter, ab ca. € 80/Person.' },
      { text: 'Wildtierbeobachtung im Karwendel',
        detail: 'Steinadler kreisen regelmäßig über dem Karwendel – erkennbar an der Spannweite von über 2 Metern. Früh morgens beste Sichtchancen von Pertisau oder Falzthurn.' },
      { text: 'Eulenpark Tirol',
        detail: 'In Tirol gibt es mehrere Eulenparks mit Schauflügen und Eulen zum Anfassen. Geöffnet meist April–Oktober, Vorführungen täglich nachmittags.' }
    ],
    tipp: 'Für Kinder ist das Erlebnis, einen Greifvogel auf der behandschuhten Faust zu tragen, unvergesslich – Falknerei-Kurse sind ab ca. 8 Jahren buchbar.',
    anreise: 'Alpenzoo Innsbruck: 50 Min. ab Achensee. Söll: 45 Min. über A12 und B178.',
    parkplatz: 'Parkplätze am Alpenzoo Innsbruck oder in Söll (je nach Ziel)'
  },

  {
    id: 'klettergarten',
    name: 'Klettergarten Pertisau',
    subtitle: 'Outdoor-Klettern am natürlichen Fels',
    category: 'aktivitaet',
    driveMin: 0,
    driveKm: 0,
    photos: [
      'https://images.unsplash.com/photo-1601224748193-d24f166b5c77?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1651425649329-cd88f8fac67a?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Klettern an echtem Kalkstein direkt am Achensee – Routen für Einsteiger bis Fortgeschrittene, Ausrüstungsverleih vor Ort',
    description: 'Der Klettergarten Pertisau bietet natürliche Kalksteinfelsen direkt am Achensee mit eingerichteten Kletterrouten von leicht bis mittel-schwer. Familien mit Kindern können unter Anleitung erste Klettererfahrungen am echten Fels sammeln, während erfahrene Kletterer anspruchsvollere Routen in Angriff nehmen. Der Garten ist in etwa 10 Gehminuten vom Ortszentrum Pertisau erreichbar.\n\nAlternativ: Im Karwendel und Rofan gibt es zahlreiche eingerichtete Klettergärten für alle Niveaus. Kletterkurse für Anfänger (ab 8 Jahren) werden von lokalen Bergführern angeboten – inklusive Ausrüstung und Sicherheitseinweisung.',
    highlights: [
      { text: 'Klettergarten Pertisau (Einstieg & Mittel)',
        detail: 'Eingerichtete Routen am Kalkfels, Schwierigkeiten 4a–7b. Toprope und Vorstieg möglich. Kein Eintritt, eigene Ausrüstung mitbringen oder leihen.' },
      { text: 'Kletterkurs für Einsteiger (ab 8 J.)',
        detail: 'Halbtageskurs mit zertifiziertem Tiroler Bergführer: Grundlagen Sicherungstechnik, Klettertechnik am Fels. Inkl. Ausrüstung ab ca. € 65/Person.' },
      { text: 'Klettersteig Zacken (Rofan)',
        detail: 'Anspruchsvoller Klettersteig C/D ab der Erfurter Hütte (1834 m). Nur für Erfahrene. Klettersteigset und Helm Pflicht, ca. 3 Std. Gehzeit.' },
      { text: 'Familienkletterkurs',
        detail: 'Ganztages-Kletterprogramm für Familien: Eltern und Kinder klettern gemeinsam. Ab 2 Kindern. Buchung über lokale Bergführerbüros in Pertisau.' },
      { text: 'Ausrüstungsverleih',
        detail: 'Kletterschuhe, Gurt, Helm und Sicherungsgerät können in Pertisau bei Sportgeschäften geliehen werden. Tagesmiete ca. € 15/Person komplett.' }
    ],
    tipp: 'Morgens ist der Fels im Schatten und angenehm kühl – ideal für Klettern. Nachmittags kann der Kalkstein sehr heiß werden.',
    anreise: 'Zu Fuß ab Pertisau Ortsmitte, ca. 10 Min. Kein Auto nötig.',
    parkplatz: 'Großparkplatz Ortszentrum Pertisau (€ 5/Tag Sommer)'
  },

  {
    id: 'mountainbike',
    name: 'Mountainbiken Achensee',
    subtitle: 'Trails für alle Niveaus rund um den See',
    category: 'aktivitaet',
    driveMin: 0,
    driveKm: 0,
    photos: [
      'https://images.unsplash.com/photo-1668936132313-2c3105eef631?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1508789454646-bef72439f197?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Vom flachen Seeradweg bis zu technischen Singletrails im Rofan – MTB-Paradies auf allen Niveaus',
    description: 'Das Achensee-Gebiet ist ein vielseitiges Mountainbike-Revier. Für gemütliche Fahrer gibt es den komplett asphaltierten Seeradweg (15 km, flach), für Sportler stehen alpinere Trails im Rofan und Karwendel zur Verfügung. Mit der Rofanseilbahn (Bike-Transport möglich) öffnet sich ein ganzes Netz an Bergabstrecken vom Gipfel ins Tal.\n\nE-Bikes können in Pertisau und Maurach für Halbtag oder Ganztag gemietet werden – damit ist auch das Falzthurn-Tal oder eine Runde um den See problemlos machbar. Geführte MTB-Touren mit lokalen Guides werden regelmäßig angeboten.',
    highlights: [
      { text: 'Seeradweg (15 km, flach, Asphalt)',
        detail: 'Durchgehender Radweg von Maurach über Pertisau bis Achenkirch. Geeignet für alle Altersgruppen, Familien und E-Bikes. Keine nennenswerten Steigungen.' },
      { text: 'E-Bike-Verleih Pertisau & Maurach',
        detail: 'E-MTBs, Trekking-E-Bikes und normale Räder. Halbtag ab ca. € 25, Ganztag ab ca. € 40. Helme inklusive, Kindersitze auf Anfrage.' },
      { text: 'MTB-Trails Rofan (ab Bergstation)',
        detail: 'Mehrere markierte Abfahrten vom Rofan ins Tal. Bike-Transport per Seilbahn (Aufpreis ca. € 8). Vom Naturweg (blau) bis technischem Singletrail (schwarz).',
        url: 'https://www.rofan.at' },
      { text: 'Geführte MTB-Touren',
        detail: 'Halbtagige und ganztägige geführte Touren mit lokalen MTB-Guides. Buchbar über die Tourismusinfo Achensee. Bikes auf Wunsch mietbar.' },
      { text: 'Falzthurn-Tal Schotterweg',
        detail: 'Leichter Schotterweg von Pertisau ins Falzthurn-Tal, ca. 6 km einfach. Ideal für E-Bikes, keine Steilstücke, Almhütte am Ende.' }
    ],
    tipp: 'E-Bike empfohlen für alle, die den See und das Falzthurn-Tal an einem Tag kombinieren möchten. Ohne E-Bike ist das anstrengend.',
    anreise: 'Start direkt in Pertisau oder Maurach. E-Bike-Verleih vor Ort.',
    parkplatz: 'Parkplatz Pertisau oder Talstation Maurach (Ausgangspunkte)'
  },

  /* ========== NATUR – ENTSPANNT ========== */
  {
    id: 'alpaka',
    name: 'Alpaka-Wanderungen',
    subtitle: 'Trekking mit flauschigen Begleitern',
    category: 'natur',
    driveMin: 30,
    driveKm: 25,
    photos: [
      'https://images.unsplash.com/photo-1560262324-865100c6194c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1637580981046-6e14709be202?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Geführte Wanderungen mit Alpakas durch Tiroler Bergwiesen – entspannend, lustig und für die ganze Familie',
    description: 'Alpaka-Wanderungen erfreuen sich in Tirol zunehmender Beliebtheit – und das völlig zurecht. Man führt ein oder zwei Alpakas an der Leine durch Bergwiesen, Wälder und an Bächen entlang. Die Tiere sind ruhig, neugierig und haben eine entspannende Wirkung auf Mensch und Stimmung. Kein Reiten, aber Führen und Schmusen ist erwünscht.\n\nDie nächsten Alpaka-Höfe mit Wanderangeboten befinden sich im Inntal, ca. 25–35 Min. vom Achensee entfernt. Geführte Wanderungen dauern 1,5–3 Stunden und werden von erfahrenen Tierpflegern begleitet. Ideal für Familien mit Kindern, Paare und alle, die mal etwas völlig anderes erleben wollen.',
    highlights: [
      { text: 'Alpakahof Inntal (ca. 30 Min.)',
        detail: 'Geführte Wanderungen 1,5–3 Std. auf Bergwiesen des Inntals. Preise ab ca. € 30/Person, Kinder ab ca. € 20. Buchung empfohlen, Gruppen bis 8 Pers.' },
      { text: 'Was erwartet mich?',
        detail: 'Kurze Einführung, dann Wanderung mit 1–2 Alpakas pro Person. Tiere reagieren auf ruhiges Verhalten. Picknick-Option an der Zielalm. Kein Vorkenntnisse nötig.' },
      { text: 'Geeignet für Kinder ab 4 Jahren',
        detail: 'Alpakas sind sanft und geduldig – perfekt für kleine Kinder. Eltern führen das Tier, Kinder können es streicheln und schmusen.' },
      { text: 'Fototermin mit Alpakas',
        detail: 'Manche Höfe bieten reine Fototermine ohne Wanderung an (ca. 30 Min., € 15). Ideal für alle, die das Erlebnis ohne längere Tour möchten.' },
      { text: 'Therapeutisches Erleben',
        detail: 'Alpaka-Wanderungen werden auch als tiergestützte Therapie eingesetzt. Die Tiere bauen Stress ab – viele Teilnehmer berichten von tiefer Entspannung.' }
    ],
    tipp: 'Ruhige Kleidung ohne flatternde Teile und festes Schuhwerk empfohlen. Alpakas reagieren auf laute Geräusche – Kinder darauf hinweisen.',
    anreise: 'Alpakahöfe im Inntal ca. 25–30 Min. ab Achensee. Genaue Adresse bei Buchung erfragen.',
    parkplatz: 'Parkplatz beim jeweiligen Hof (kostenlos)'
  },

  {
    id: 'kraeuterwanderung',
    name: 'Kräuter-Wanderungen',
    subtitle: 'Wildkräuter sammeln mit Expertin',
    category: 'natur',
    driveMin: 0,
    driveKm: 0,
    photos: [
      'https://images.unsplash.com/photo-1487525219605-eadb39ae229c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1589665209931-949d5fd007e1?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Geführte Wildkräuter-Tour mit lokaler Expertin – Bärlauch, Enzian und Alpenkräuter kennenlernen und kosten',
    description: 'Rund um den Achensee wächst eine Fülle an Wildkräutern, Heilpflanzen und essbaren Wildpflanzen. Geführte Kräuterwanderungen mit zertifizierten Kräuterpädagoginnen zeigen, welche Pflanzen essbar sind, wo sie wachsen und wie man sie in der Küche verwendet. Die Touren führen durch Almwiesen, Wälder und Bachläufe – die schönsten Landschaften der Region.\n\nBesonders die Frühlings- und Frühsommertouren (Mai–Juli) sind spannend: Bärlauch, Spitzwegerich, Gänseblümchen, Enzian und Alpenklee stehen in voller Blüte. Am Ende gibt es meist eine kleine Verkostung oder ein gemeinsames Kochen mit den gesammelten Kräutern.',
    highlights: [
      { text: 'Geführte Wildkräuter-Tour (2–3 Std.)',
        detail: 'Mit Kräuterpädagogin durch Almwiesen und Wälder rund um Pertisau. Saison: Mai–September. Gruppen bis 12 Personen. Preis ca. € 25/Person.',
        url: 'https://www.achensee.com' },
      { text: 'Bärlauch-Wanderung (April–Mai)',
        detail: 'Spezialwanderung zur Bärlauch-Saison im Falzthurn-Tal und am Karwendel. Bärlauch sammeln, verkosten und Rezepte kennenlernen. Besonders beliebt.' },
      { text: 'Kräuter-Koch-Workshop',
        detail: 'Kombination aus Sammeltour und Kochwerkstatt: Gesammeltes wird gemeinsam zu Pestos, Suppen oder Kräuterquarks verarbeitet. Dauer ca. 4 Std.' },
      { text: 'Kräuter-Apotheke der Alpen',
        detail: 'Heilkräuter und ihre Wirkungen: Enzian (Magen), Johanniskraut (Stimmung), Brennnessel (Eisen). Wissen über traditionelle Tiroler Naturheilkunde.' },
      { text: 'Tinktur und Öl selbst herstellen',
        detail: 'Manche Guides bieten Workshops zur Herstellung von Kräutertinkturen und -ölen an. Fertige Produkte können mitgenommen werden.' }
    ],
    tipp: 'Kräuter-Touren unbedingt über die Tourismusinfo Achensee oder lokale Anbieter buchen – viele sind schnell ausgebucht. Am besten 1–2 Wochen vorab reservieren.',
    anreise: 'Startpunkt meist Pertisau Ortsmitte oder Falzthurn-Tal. Kein Auto nötig.',
    parkplatz: 'Parkplatz Pertisau Ortszentrum'
  },

  {
    id: 'waldbaden',
    name: 'Waldbaden & Barfußweg',
    subtitle: 'Shinrin-yoku – heilsames Eintauchen in die Natur',
    category: 'natur',
    driveMin: 0,
    driveKm: 0,
    photos: [
      'https://images.unsplash.com/photo-1651596104301-f0e4ab908440?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1625019580434-cd2922a5562e?auto=format&fit=crop&w=900&q=80'
    ],
    teaser: 'Geführtes Waldbaden im Karwendel-Urwald – bewusstes Entschleunigen, alle Sinne aktivieren, Stress loslassen',
    description: 'Waldbaden (Shinrin-yoku) kommt aus Japan und ist die Kunst, sich bewusst und langsam durch den Wald zu bewegen – alle Sinne aktivieren, tief atmen, Rinde ertasten, Waldgerüche aufnehmen. Wissenschaftlich nachgewiesen senkt Waldbaden Blutdruck, Cortisol und stärkt das Immunsystem.\n\nDer Karwendelwald um Pertisau mit seinen mächtigen Fichten, Tannen und Lärchen ist ein idealer Ort dafür. Geführte Waldbade-Erlebnisse werden von zertifizierten Waldpädagogen angeboten. Der Barfußweg am Achensee (ca. 1,5 km) ergänzt das Erlebnis: Gehen auf Gras, Moos, Kies und Baumstämmen ohne Schuhe.',
    highlights: [
      { text: 'Geführtes Waldbaden (2 Std.)',
        detail: 'Zertifizierte Waldpädagogin führt durch ausgewählte Wälder im Karwendel. Keine körperliche Anstrengung. Max. 8 Personen. Preis ca. € 25/Person.' },
      { text: 'Barfußweg am Achensee',
        detail: 'Ca. 1,5 km langer Barfußweg mit verschiedenen Untergründen (Gras, Moos, Sand, Rinde). Kostenlos, Start am Strandbad Pertisau. Barfußlaufen für Körperwahrnehmung.' },
      { text: 'Geräusche-Meditation im Wald',
        detail: 'Teil vieler Waldbaden-Führungen: 10 Min. still sitzen, alle Waldgeräusche bewusst wahrnehmen. Tiefenentspannung in der Stille des Karwendelurwalds.' },
      { text: 'Kombination mit Kräuter-Tour',
        detail: 'Viele Anbieter kombinieren Waldbaden mit Kräuterkunde – zwei Stunden Wald, dann Identifikation von Wildpflanzen. Besonders empfehlenswert.' },
      { text: 'Mondscheinwanderung',
        detail: 'Im Sommer (Vollmondnächte) werden geführte Nachtwanderungen am Seeufer und durch den Wald angeboten. Einzigartige Stimmung, kein Licht nötig. Buchbar über Tourismusinfo.' }
    ],
    tipp: 'Handy in der Tasche lassen – das ist der Kern von Waldbaden. Wer wirklich auftanken will, lässt auch die Kopfhörer zu Hause.',
    anreise: 'Treffpunkt meist Pertisau Ortszentrum oder Falzthurn-Tal. Infos und Buchung über Tourismusinfo Achensee.',
    parkplatz: 'Parkplatz Pertisau Ortsmitte'
  }
];

/* ---- Anreise-Daten ---- */
window.ANREISE_ROUTES = [
  {
    from: 'München',
    km: 95,
    driveMin: 90,
    strecke: 'A8 Richtung Salzburg bis Rosenheim, dann B307 über den Sudelfeld-Pass nach Bayrischzell und weiter ins Achental. Alternativ schneller: A8 bis Ausfahrt Holzkirchen, B307 via Miesbach.',
    tipp: 'Die Panoramaroute über den Sudelfeldsattel (905 m) ist kurvenreicher, aber landschaftlich beeindruckend – besonders im Herbst.',
    highlight: 'Sudelfeld-Pass, Bayrischzell'
  },
  {
    from: 'Salzburg',
    km: 130,
    driveMin: 90,
    strecke: 'A8 westwärts bis Rosenheim, dann wie von München. Oder: A8 bis Kufstein/Kiefersfelden, A12 Inntalautobahn Richtung Innsbruck bis Ausfahrt Jenbach.',
    tipp: 'Die Route über Kufstein und die A12 ist flacher und schneller – empfohlen für entspanntes Fahren.',
    highlight: 'Kufstein, Inntal'
  },
  {
    from: 'Innsbruck',
    km: 42,
    driveMin: 50,
    strecke: 'A12 Inntalautobahn ostwärts bis Ausfahrt Jenbach, dann Achenseestraße bergauf (~20 Min.). Kurvenreiche, aber gut ausgebaute Bergstraße mit imposantem Inntal-Ausblick.',
    tipp: 'Bei Nebel im Inntal ist es am Achensee oft sonnig – lohnt sich auch bei grauem Innsbruck-Wetter.',
    highlight: 'Inntal, Ausblick Jenbach'
  },
  {
    from: 'Wien',
    km: 410,
    driveMin: 240,
    strecke: 'A1 westwärts bis Salzburg, dann A8 über Rosenheim bis Jenbach. Alternativ: A1 bis Wels, A9 Richtung Innsbruck, dann A12 nach Jenbach.',
    tipp: 'Wien–Salzburg auf der Westautobahn: in der Hochsaison Staus wahrscheinlich. Frühzeitig oder abends starten.',
    highlight: 'Salzburg-Stopover empfohlen'
  },
  {
    from: 'Stuttgart',
    km: 280,
    driveMin: 180,
    strecke: 'A8 Richtung München bis Rosenheim, dann B307 Richtung Achensee. Oder: A96 München umfahren, dann A8 weiter Richtung Rosenheim.',
    tipp: 'Über Garmisch-Partenkirchen und das Karwendel ist die Route landschaftlich spektakulärer, aber 30 Min. länger.',
    highlight: 'Garmisch-Partenkirchen als Zwischenstopp'
  }
];
