// =====================================================================
// All texts of the page: interface (T) and stories (STORIES), in three languages.
// Edit freely; the page reloads them on refresh.
// =====================================================================

const REPO = "https://github.com/arthur-kislitsin/dach-strassennamen";

// Your own website. Leave empty ("") while there is none: the name is then shown as plain text.
// As soon as the site exists, put its address here, e.g. "https://kislitsyn.de" – the name becomes a link.
const SITE = "https://arthur-kislitsin.github.io/";
const byline = name => SITE ? `<a href="${SITE}" target="_blank" rel="noopener">${name}</a>` : name;

const T = {
  de: {
    kicker: "Wortatlas der Straßen",
    lede: "Wie Straßen im deutschen Sprachraum heißen – in Deutschland, Österreich und der Deutschschweiz, aus über einer Million Straßennamen.",
    tab_stories: "Geschichten", tab_explore: "Karte erkunden",
    feature: "Merkmal", metric: "Darstellung",
    share: "Anteil", lq: "Im Vergleich",
    nodata: "keine Daten",
    absent: "kommt nicht vor",
    groups: { type: "Straßentyp", category: "Art des Namens", prep: "Präposition", dim: "Verkleinerte Gasse", spelling: "Schreibung" },
    lg_share: d => `Anteil ${d}`,
    lg_lq: "Im Vergleich zum Durchschnitt des Sprachraums",
    lg_avg_text: v => `Durchschnitt: ${v}`,
    ends_lq: ["seltener", "häufiger"],
    note_share: "<b>Anteil</b>: welcher Teil der Straßen dieses Merkmal hat. Bei kleinen Gemeinden und seltenen Wörtern wird der Wert zum Durchschnitt hin geglättet, damit zwei Straßen in einem Dorf kein Extrem ergeben.",
    note_lq: "<b>Im Vergleich</b>: Anteil hier geteilt durch den Anteil im ganzen deutschen Sprachraum (in der Statistik: <i>Lagequotient</i>). ×2 heißt doppelt so häufig, ×0,5 halb so häufig.",
    note_zoom: "Beim Hineinzoomen: Bundesländer und Kantone → Kreise und Bezirke → Gemeinden. Ein Klick zeigt die Zahlen.",
    denom: { t_all: "aller Straßen", t_gasse: "der Gassen", t_dim: "der verkleinerten Gassen", t_sp: "der -straße/-strasse-Namen" },
    levels: { land: "Bundesland / Kanton", kreis: "Kreis / Bezirk", muni: "Gemeinde" },
    pp_share: "Anteil", pp_smooth: "geglättet", pp_lq: "im Vergleich", pp_of: (n, t) => `${n} von ${t}`,
    pp_streets: "Straßen",
    pp_top: "Häufigster Typ", pp_over: "Über dem Durchschnitt", pp_names: "Überdurchschnittlich häufige Namensgeber",
    about: "Über das Projekt", copy: "Link kopieren", copied: "Link kopiert", reset: "Gesamtansicht",
    photo: "Foto", commons: "Wikimedia Commons",
    about_html: d => `
      <h2>Über das Projekt</h2>
      <h3>Daten</h3>
      <p>Alle benannten Straßen aus <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> (ODbL), Stand ${d},
      in Deutschland, Österreich und den deutschsprachigen Kantonen der Schweiz.<br>Gemeinde- und Kreisgrenzen: OpenStreetMap.</p>
      <h3>Methode</h3>
      <p>Jeder Straßenname zählt pro Gemeinde einmal. Der Typ ergibt sich aus der Endung (<i>Lindenstraße</i> → Straße,
      <i>Kirchgässle</i> → Gasse, verkleinert mit -le). Kleine Gemeinden und seltene Wörter sind geglättet: Zwei zufällige Treffer machen ein Dorf nicht zum Spitzenreiter. Je seltener ein Wort ist, desto mehr Straßen braucht es, damit es als Eigenheit eines Ortes gilt.
      Der Vergleich (<i>Lagequotient</i>) teilt den Anteil vor Ort durch den Anteil im ganzen Sprachraum.</p>
      <h3>Karte</h3>
      <p>${byline("Artur Kislitsyn")} · Code und Methode auf <a href="${REPO}">GitHub</a>.
      Grundkarte: <a href="https://openfreemap.org">OpenFreeMap</a>, © OpenMapTiles. Fotos: Wikimedia Commons, Urheber jeweils unter dem Bild.</p>`,
  },

  en: {
    kicker: "A word atlas of streets",
    lede: "What streets are called across the German-speaking world – in Germany, Austria and German-speaking Switzerland, from more than a million street names.",
    tab_stories: "Stories", tab_explore: "Explore the map",
    feature: "Feature", metric: "Show",
    share: "Share", lq: "Vs. average",
    nodata: "no data",
    absent: "does not occur",
    groups: { type: "Street type", category: "Kind of name", prep: "Preposition", dim: "Diminutive of Gasse", spelling: "Spelling" },
    lg_share: d => `Share ${d}`,
    lg_lq: "Compared with the average of the German-speaking area",
    lg_avg_text: v => `Average: ${v}`,
    ends_lq: ["rarer", "more common"],
    note_share: "<b>Share</b>: the part of the streets that has this feature. For small municipalities and rare words the value is pulled towards the average, so that two streets in a village do not make an extreme.",
    note_lq: "<b>Vs. average</b>: the share here divided by the share across the whole German-speaking area (in statistics: the <i>location quotient</i>). ×2 means twice as common, ×0.5 half as common.",
    note_zoom: "Zooming in: states and cantons → districts → municipalities. Click for the numbers.",
    denom: { t_all: "of all streets", t_gasse: "of lanes (-gasse)", t_dim: "of diminutive lanes", t_sp: "of -straße/-strasse names" },
    levels: { land: "State / canton", kreis: "District", muni: "Municipality" },
    pp_share: "Share", pp_smooth: "smoothed", pp_lq: "vs. average", pp_of: (n, t) => `${n} of ${t}`,
    pp_streets: "streets",
    pp_top: "Most frequent type", pp_over: "Above average", pp_names: "Name sources above average",
    about: "About", copy: "Copy link", copied: "Link copied", reset: "Full view",
    photo: "Photo", commons: "Wikimedia Commons",
    about_html: d => `
      <h2>About this project</h2>
      <h3>Data</h3>
      <p>All named streets from <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> (ODbL), as of ${d},
      in Germany, Austria and the German-speaking cantons of Switzerland.<br>Municipal and district boundaries: OpenStreetMap.</p>
      <h3>Method</h3>
      <p>Each street name counts once per municipality. The type comes from the ending (<i>Lindenstraße</i> → Straße,
      <i>Kirchgässle</i> → Gasse, diminutive with -le). Small municipalities and rare words are smoothed: two chance hits do not make a village the leader. The rarer a word, the more streets it takes before it counts as a feature of a place.
      The comparison (<i>location quotient</i>) divides the local share by the share across the whole area.</p>
      <h3>Map</h3>
      <p>${byline("Artur Kislitsyn")} · code and method on <a href="${REPO}">GitHub</a>.
      Base map: <a href="https://openfreemap.org">OpenFreeMap</a>, © OpenMapTiles. Photos: Wikimedia Commons, authors under each photo.</p>`,
  },

  ru: {
    kicker: "Словарный атлас улиц",
    lede: "Как называются улицы в немецкоязычном мире – в Германии, Австрии и немецкой Швейцарии, по данным более чем миллиона названий.",
    tab_stories: "Истории", tab_explore: "Исследовать карту",
    feature: "Признак", metric: "Показать",
    share: "Доля", lq: "В сравнении",
    nodata: "нет данных",
    absent: "не встречается",
    groups: { type: "Тип улицы", category: "Вид названия", prep: "Предлог", dim: "Уменьшительные Gasse", spelling: "Написание" },
    lg_share: d => `Доля ${d}`,
    lg_lq: "В сравнении со средним по немецкоязычному пространству",
    lg_avg_text: v => `В среднем: ${v}`,
    ends_lq: ["реже", "чаще"],
    note_share: "<b>Доля</b>: какая часть улиц обладает этим признаком. У маленьких общин и редких слов значение сглажено к среднему, чтобы две улицы в деревне не давали крайних значений.",
    note_lq: "<b>В сравнении</b>: доля здесь, делённая на долю по всему немецкоязычному пространству (в статистике – <i>коэффициент локализации</i>). ×2 – вдвое чаще, ×0,5 – вдвое реже.",
    note_zoom: "При приближении: земли и кантоны → районы → общины. Клик показывает цифры.",
    denom: { t_all: "всех улиц", t_gasse: "всех Gasse", t_dim: "уменьшительных Gasse", t_sp: "названий на -straße/-strasse" },
    levels: { land: "Земля / кантон", kreis: "Район", muni: "Община" },
    pp_share: "Доля", pp_smooth: "сглаженная", pp_lq: "в сравнении", pp_of: (n, t) => `${n} из ${t}`,
    pp_streets: "улиц",
    pp_top: "Самый частый тип", pp_over: "Выше среднего", pp_names: "Названия, которые здесь чаще среднего",
    about: "О проекте", copy: "Скопировать ссылку", copied: "Ссылка скопирована", reset: "Общий вид",
    photo: "Фото", commons: "Wikimedia Commons",
    about_html: d => `
      <h2>О проекте</h2>
      <h3>Данные</h3>
      <p>Все улицы с названиями из <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> (ODbL), по состоянию на ${d},
      в Германии, Австрии и немецкоязычных кантонах Швейцарии.<br>Границы общин и районов: OpenStreetMap.</p>
      <h3>Метод</h3>
      <p>Каждое название улицы считается в общине один раз. Тип определяется по окончанию (<i>Lindenstraße</i> → Straße,
      <i>Kirchgässle</i> → Gasse, уменьшительное на -le). Маленькие общины и редкие слова сглажены: два случайных совпадения в деревне не делают её лидером. Чем реже слово, тем больше улиц нужно, чтобы считать его особенностью места.
      Сравнение (<i>коэффициент локализации</i>) – это доля в общине, делённая на долю по всему пространству.</p>
      <h3>Карта</h3>
      <p>${byline("Артур Кислицын")} · код и метод на <a href="${REPO}">GitHub</a>.
      Подложка: <a href="https://openfreemap.org">OpenFreeMap</a>, © OpenMapTiles. Фото: Wikimedia Commons, авторы указаны под снимками.</p>`,
  },
};

// =====================================================================
// Stories: one street-name sign each.
//   style: wien | berlin | din | zuerich      (look of the sign)
//   f, m:  feature key and map mode (share | lq) shown when the story opens
//   view:  "all" (whole German-speaking area) or bounds [[west, south], [east, north]]
//   chips: optional map view for each {key|text} button; chips_m: map mode they switch to
//   photo: a photo on Wikimedia Commons: { file: "Name.jpg", author: "...", license: "CC BY-SA 4.0" }
//          or your own photo from the img/ folder: { src: "img/gasse.jpg", author: "Artur Kislitsyn" }
//   {key|text} in a text becomes a button that switches the map to that feature
// =====================================================================

const STORIES = [
  { id: "gasse", sign: "Gasse", style: "wien", f: "gasse", m: "share", view: "all",
    // map view for each diminutive button in the text; they switch to the compared view
    chips_m: "lq",
    chips: { dim_chen: [[5.8, 47.3], [15.2, 55.0]], dim_le: [[7.3, 47.4], [10.7, 49.9]],
             dim_li: [[5.9, 45.8], [10.6, 47.9]], dim_l: [[10.3, 46.3], [17.2, 49.3]] },
    photo: { file: "Kupkagasse Wien Straßenschild.jpg", author: "Funke", license: "CC BY-SA 4.0" },
    de: { t: "Wo die Gasse zu Hause ist",
          b: ["In Österreich endet jeder fünfte Straßenname auf -gasse, in Deutschland nur etwa jeder vierzigste. Am dichtesten ist der Osten Österreichs: In Wien sind es 63 %, in Wiener Neustadt sogar 78 %. Die häufigste Gasse des ganzen Sprachraums ist die Kirchgasse – es gibt sie in 1 270 Gemeinden.",
              "Wie man eine kleine Gasse nennt, folgt den Dialekten: {dim_chen|Gäßchen} mit -chen entspricht dem Mitteldeutschen und der Standardsprache, {dim_le|Gässle} mit -le dem Schwäbischen, {dim_li|Gässli} mit -li dem Schweizerdeutschen, {dim_l|Gassl} mit -l (und -erl) dem Bairischen in Altbayern und Österreich. In Bayern treffen sich drei davon: -chen in Franken, -le in Schwaben, -l in Altbayern."] },
    en: { t: "Where the Gasse is at home",
          b: ["In Austria one street name in five ends in -gasse (lane); in Germany only about one in forty. Eastern Austria is densest: 63 % in Vienna, as much as 78 % in Wiener Neustadt. The most common Gasse of all is the Kirchgasse (Church Lane) – it exists in 1,270 municipalities.",
              "What a small lane is called follows the dialects: {dim_chen|Gäßchen} with -chen matches Central German and the standard language, {dim_le|Gässle} with -le Swabian, {dim_li|Gässli} with -li Swiss German, {dim_l|Gassl} with -l (and -erl) Bavarian in Old Bavaria and Austria. Three of them meet in Bavaria: -chen in Franconia, -le in Swabia, -l in Old Bavaria."] },
    ru: { t: "Где живут на Gasse",
          b: ["В Австрии каждое пятое название улицы оканчивается на -gasse (переулок), в Германии – лишь примерно каждое сороковое. Гуще всего на востоке Австрии: в Вене 63 %, в Винер-Нойштадте даже 78 %. Самый частый переулок всего немецкоязычного пространства – Kirchgasse (Церковный): он есть в 1 270 общинах.",
              "Как называют маленький переулок, зависит от диалекта: {dim_chen|Gäßchen} на -chen соответствует средненемецким говорам и литературному языку, {dim_le|Gässle} на -le – швабскому, {dim_li|Gässli} на -li – швейцарскому немецкому, {dim_l|Gassl} на -l (и -erl) – баварскому в Старой Баварии и Австрии. В самой Баварии встречаются сразу три: -chen во Франконии, -le в Швабии, -l в Старой Баварии."] } },

  { id: "chaussee", sign: "Chaussee", style: "berlin", f: "chaussee", m: "lq", view: [[7.4, 50.4], [16.8, 55.6]],
    photo: { file: "Buckower Chaussee 20140520 13.jpg", author: null, license: null },
    de: { t: "Die Landstraßen Preußens",
          b: ["Im späten 18. Jahrhundert begann man in Preußen, befestigte Landstraßen zu bauen, und nannte sie Chausseen (von französisch chaussée). Bis heute liegen die meisten Chausseen auf dem Gebiet des früheren Preußens und in den Nachbarländern wie Mecklenburg. In Österreich und der Schweiz gibt es keine einzige. Oft steht das Ziel im Namen: Berliner, Rostocker, Hamburger Chaussee."] },
    en: { t: "The highways of Prussia",
          b: ["In the late 18th century Prussia began to build paved highways and called them Chausseen (from French chaussée). To this day most Chausseen lie on the territory of former Prussia and in neighbouring lands such as Mecklenburg. Austria and Switzerland have not a single one. The name often gives the destination: Berliner, Rostocker, Hamburger Chaussee."] },
    ru: { t: "Дороги Пруссии",
          b: ["В конце XVIII века в Пруссии начали строить мощёные загородные дороги и называли их Chaussee (от французского chaussée). До сих пор большинство из них находится на территории бывшей Пруссии и соседних земель, например Мекленбурга. В Австрии и Швейцарии нет ни одного. Часто в названии стоит пункт назначения: Berliner, Rostocker, Hamburger Chaussee."] } },

  { id: "allee", sign: "Allee", style: "berlin", f: "allee", m: "lq", view: "all",
    photo: { file: "Hamburg-St. Pauli Kastanienallee.jpg", author: "Soenke Rahn", license: null },
    de: { t: "Bäume am Straßenrand",
          b: ["Eine Allee ist oft auf beiden Seiten von Bäumen gesäumt, und der Name verrät häufig die Baumart: Lindenallee (460 Gemeinden), Kastanienallee, Birkenallee, Pappelallee. Spitzenreiter sind Berlin und sein Umland; verbreitet sind Alleen aber auch in vielen Städten im Westen."] },
    en: { t: "Trees along the road",
          b: ["An Allee (avenue) is often lined with trees on both sides, and the name frequently gives the species: Lindenallee (lime trees, 460 municipalities), Kastanienallee, Birkenallee, Pappelallee. Berlin and its surroundings lead; Alleen are also common in many cities in the west."] },
    ru: { t: "Деревья вдоль дороги",
          b: ["У аллеи деревья часто растут с обеих сторон, а название нередко подсказывает породу: Lindenallee (липовая, 460 общин), Kastanienallee, Birkenallee, Pappelallee. Лидируют Берлин и его окрестности; аллеи также распространены во многих городах на западе."] } },

  { id: "damm", sign: "Damm", style: "berlin", f: "damm", m: "lq", view: [[5.9, 51.1], [15.9, 55.5]],
    photo: { file: "Mühlendamm (Straßenschild, Flensburg), Bild 001.JPG", author: null, license: null },
    de: { t: "Trockenen Fußes durchs Moor",
          b: ["Ein Damm ist ein aufgeschütteter Weg über Moor, Marsch oder Wasser – daher kommen solche Namen vor allem im norddeutschen Tiefland vor. Der häufigste Name ist dagegen relativ jung: Am Bahndamm, nach der Bahnstrecke, in 429 Gemeinden."] },
    en: { t: "Dry-shod across the moor",
          b: ["A Damm is a raised road across moor, marsh or water – so such names are found mainly in the northern lowlands. The most common name, though, is relatively young: Am Bahndamm (by the railway embankment), in 429 municipalities."] },
    ru: { t: "Посуху через болото",
          b: ["Damm – насыпная дорога через болото, марш или воду, поэтому такие названия встречаются в основном на низменном севере. А вот самое частое название относительно молодое: Am Bahndamm («у железнодорожной насыпи»), в 429 общинах."] } },

  { id: "guertel", sign: "Gürtel", style: "wien", f: "guertel", m: "lq", view: "all",
    photo: { file: "6. Jakominigürtel.jpg", author: "Jacktd", license: null },
    de: { t: "Ein Ring um die Stadt",
          b: ["Gürtel heißen Ringstraßen um die innere Stadt. Sie entstanden im späten 19. Jahrhundert, als die Städte über ihre alten Grenzen hinauswuchsen – in Wien auf dem Gelände des früheren äußeren Befestigungswalls, in Graz als geplanter Straßenring um die Stadtmitte, in Köln als einer von mehreren Ringen um die Stadt. Jeder Abschnitt trägt dort einen eigenen Namen, daher gibt es in Graz 18 Gürtel, in Köln 14 und in Wien 12."] },
    en: { t: "A ring around the city",
          b: ["A Gürtel (belt) is a ring road around the inner city. These roads were built in the late 19th century, when cities grew beyond their old limits – in Vienna on the site of the former outer fortification wall, in Graz as a planned ring around the centre, in Cologne as one of several rings around the city. Each section has its own name, so Graz has 18 Gürtel, Cologne 14 and Vienna 12."] },
    ru: { t: "Кольцо вокруг города",
          b: ["Гюртель («пояс») – кольцевая улица вокруг внутреннего города. Такие улицы появились в конце XIX века, когда города вырастали за свои старые границы: в Вене – на месте бывшего внешнего оборонительного вала, в Граце – как запланированное кольцо вокруг центра, в Кёльне – как одно из нескольких колец вокруг города. Каждый участок там носит своё имя, поэтому в Граце 18 гюртелей, в Кёльне 14, в Вене 12."] } },

  { id: "zeile", sign: "Zeile", style: "wien", f: "zeile", m: "lq", view: [[9.0, 46.5], [17.2, 53.2]],
    photo: { file: "Halker Zeile 20140503 33.jpg", author: null, license: null },
    de: { t: "Häuser in einer Reihe",
          b: ["Eine Zeile ist eine Häuserreihe entlang einer Straße. Das Wort ist vor allem in Österreich verbreitet – und überraschend in Berlin: Hier gibt es 116 Zeilen, mehr als die Hälfte aller deutschen. Meist sind es kurze Wohnstraßen, verstreut über die ganze Stadt, von Tegel und Charlottenburg-Nord bis Lichtenrade und Adlershof."] },
    en: { t: "Houses in a row",
          b: ["A Zeile is a row of houses along a street. The word is common above all in Austria – and, surprisingly, in Berlin: the city has 116 Zeilen, more than half of all German ones. Most are short residential streets spread all over the city, from Tegel and Charlottenburg-Nord to Lichtenrade and Adlershof."] },
    ru: { t: "Дома в один ряд",
          b: ["Zeile – это ряд домов вдоль улицы. Слово распространено прежде всего в Австрии – и, неожиданно, в Берлине: здесь 116 Zeilen, больше половины всех немецких. Обычно это короткие жилые улочки по всему городу, от Тегеля и Шарлоттенбург-Норда до Лихтенраде и Адлерсхофа."] } },

  { id: "twiete", sign: "Twiete", style: "din", f: "twiete", m: "lq", view: [[7.0, 52.3], [12.8, 55.4]],
    photo: { file: "Hamburg-Altona-Nord Domenica-Niehoff-Twiete.jpg", author: "Hinnerk11", license: null },
    de: { t: "Die Gasse des Nordens",
          b: ["Twiete ist Niederdeutsch und heißt: schmaler Gang zwischen Häusern. Sie kommt fast nur in Hamburg und Schleswig-Holstein vor; im Kreis Pinneberg ist sie 74-mal so häufig wie im Durchschnitt."] },
    en: { t: "The Gasse of the north",
          b: ["Twiete is Low German for a narrow passage between houses. It occurs almost only in Hamburg and Schleswig-Holstein; in the district of Pinneberg it is 74 times as common as on average."] },
    ru: { t: "Северный переулок",
          b: ["Twiete – нижненемецкое слово: узкий переулок между домами. Оно встречается почти только в Гамбурге и Шлезвиг-Гольштейне; в районе Пиннеберг – в 74 раза чаще среднего."] } },

  { id: "prep", sign: "Am · Im · An der", style: "din", f: "prep", m: "lq", view: "all",
    photo: { file: "", author: "", license: null },
    de: { t: "Am Hang, Im Winkel, An der Kirche",
          b: ["In Deutschland beginnt jeder siebte Straßenname mit einer Präposition, in Österreich und der Schweiz nur jeder 25. Am häufigsten sind solche Namen im Westen Deutschlands: im Saarland, in Rheinland-Pfalz und in Hessen. Ganz vorn: Am Sportplatz (1 666 Gemeinden), Am Bahnhof, Im Winkel."] },
    en: { t: "Am Hang, Im Winkel, An der Kirche",
          b: ["In Germany one street name in seven starts with a preposition – ‘On the slope’, ‘In the corner’; in Austria and Switzerland only one in 25. Such names are most common in western Germany: in Saarland, Rhineland-Palatinate and Hesse. At the top: Am Sportplatz (by the sports ground, 1,666 municipalities), Am Bahnhof, Im Winkel."] },
    ru: { t: "Am Hang, Im Winkel, An der Kirche",
          b: ["В Германии каждое седьмое название улицы начинается с предлога («На склоне», «В углу»), в Австрии и Швейцарии – лишь каждое двадцать пятое. Чаще всего такие названия на западе Германии: в Сааре, Рейнланд-Пфальце и Гессене. Лидеры: Am Sportplatz («У стадиона», 1 666 общин), Am Bahnhof, Im Winkel."] } },

  { id: "ss", sign: "Strasse", style: "zuerich", f: "sp_ss", m: "share", view: [[6.0, 46.0], [11.0, 48.6]],
    photo: { file: "Bahnhofstrasse Zuerich.jpg", author: "Looniverse", license: "CC BY-SA 4.0" },
    de: { t: "Strasse ohne ß",
          b: ["In der Schweiz wird der Buchstabe ß nicht verwendet; statt ß steht ss. Die Grenze ist hier deshalb sehr scharf."] },
    en: { t: "Strasse without ß",
          b: ["The letter ß is not used in Switzerland; ss is written instead. The border is therefore very sharp here."] },
    ru: { t: "Strasse без ß",
          b: ["В Швейцарии буква ß не используется – вместо неё пишут ss. Поэтому граница здесь очень чёткая."] } },
];
