export const CATEGORIES = {
  de: ["Vorspeise", "Suppe", "Creme", "Hauptgang 1", "Hauptgang 2", "Vegetarisch", "Fisch", "Dessert"],
  en: ["Starter", "Soup", "Cream soup", "Main course 1", "Main course 2", "Vegetarian", "Fish", "Dessert"]
}

export type MenuItem = {
  day: string
  items: Record<string, string>
}

export type MenuData = {
  de: { "1": MenuItem[], "2": MenuItem[] }
  en: { "1": MenuItem[], "2": MenuItem[] }
}

export const BASE_MENU: MenuData = {
  de: {
    "1": [
      { day: "Montag", items: { "Vorspeise": "Stange von Kichererbse-Broccoli · Wildkräuter · Hummus", "Suppe": "Rindsuppe mit Backerbsen", "Creme": "Karfiolcreme", "Hauptgang 1": "Pfefferpfandl vom Rind · Petersielspätzle · Grillgemüse", "Hauptgang 2": "Glasierte Entenbrust · geschmorrte Kartoffeln · Rotkraut · Rosmarinjus", "Vegetarisch": "Cremiges Erdnuss-Jackfruit-Curry · Jasminreis", "Fisch": "Zanderfilet · Broccoligemüse · Grillkartoffeln", "Dessert": "Cremiges vom Apfel · Früchte · Schokoladenerde" } },
      { day: "Dienstag", items: { "Vorspeise": "Mini Bowl Räucherforelle · Linsen · Balsamico · Meerrettich", "Suppe": "Rindsuppe mit Frittaten", "Creme": "Pfifferling", "Hauptgang 1": "Lammhüfte Sous-vide · Selleriepüree · Kürbisgemüse · Jus", "Hauptgang 2": "Schweinefilet Sous-vide · Bratkartoffel · saisonales Gartengemüse", "Vegetarisch": "Spinatknödel · braune Zwiebelbutter · Parmesan · geschmorte Kirschtomaten", "Fisch": "Ötztaler Saiblingsfilet · cremiges Rahmgemüse · Tagliatelle", "Dessert": "Éclair Exotic · weiße Schokolade · Früchte · Krokant" } },
      { day: "Mittwoch", items: { "Vorspeise": "Kalte Vorspeisen vom Galtenberg Genussbuffet", "Suppe": "Rindsuppe mit Schöberl", "Creme": "Basilikum", "Hauptgang 1": "Hühnerbrust gegrillt · Fregola sarda · Toscanagemüse", "Hauptgang 2": "Beiried vom rosa Kalb · Kartoffelgnocchi · Feldgemüse", "Vegetarisch": "Picatta von der Melanzani · Weißweinrisotto · Basilikumschaum", "Fisch": "Wolfsbarschfilet · Fregola sarda · buntes Gemüse", "Dessert": "Süße Nachereien vom Galtenberg Genussbuffet" } },
      { day: "Donnerstag", items: { "Vorspeise": "Delice Rote Beete · Apfel · Quinoa-Salat", "Suppe": "Rindsuppe mit Suppennudeln", "Creme": "Sellerie", "Hauptgang 1": "Harissa-Lamm · Schupfnudeln · wilder Brokkoli · Lammjus", "Hauptgang 2": "Rosa Flanksteak · gegrillter Maiskolben · Kartoffelwedges · Chimichurri", "Vegetarisch": "Folien-Ofenkartoffel · Schmortomaten · sommerliches Grillgemüse · Sauerrahm-Dip", "Fisch": "Gegrilltes Lachssteak · Kartoffelwedges · Limettenbutter", "Dessert": "Schoko-Nuss-Brownie · Vanilleeis · Beerenspiegel" } },
      { day: "Freitag", items: { "Vorspeise": "Feigensalat · Ziegenkäse · Pinienkerne · Rucola", "Suppe": "Rindsuppe mit Grießnockerl", "Creme": "Erbsencreme", "Hauptgang 1": "Wiener Schnitzel vom Kalb · Petersilerdäpfel · Preiselbeeren", "Hauptgang 2": "BBQ Spare Ribs · Coleslaw · Pommes Frites", "Vegetarisch": "Hausgemachte Käsespätzle · Röstzwiebeln · Blattsalat", "Fisch": "Doradenfilet · Safranrisotto · grüner Spargel", "Dessert": "Kaiserschmarrn · Zwetschkenröster · Vanillesauce" } },
      { day: "Samstag", items: { "Vorspeise": "Carpaccio vom Rind · Rucola · Parmesan · Trüffelöl", "Suppe": "Rindsuppe mit Leberknödel", "Creme": "Tomatensuppe", "Hauptgang 1": "Tafelspitz · Apfelkren · Schnittlauchsauce · Rösti", "Hauptgang 2": "Geschmorte Rinderschulter · Polenta · Wurzelgemüse", "Vegetarisch": "Gemüse-Lasagne · Béchamel · Parmesan", "Fisch": "Gebratene Forelle Müllerin · Mandelbutter · Salzkartoffeln", "Dessert": "Panna Cotta · Waldbeeren · Minze" } },
      { day: "Sonntag", items: { "Vorspeise": "Vitello Tonnato · Kapern · Zitrone", "Suppe": "Rindsuppe mit Markklößchen", "Creme": "Champignoncreme", "Hauptgang 1": "Rosa Kalbsrücken · Trüffeljus · Kartoffelgratin", "Hauptgang 2": "Gefüllte Perlhuhnbrust · Spinat · Kartoffelpüree", "Vegetarisch": "Kürbis-Risotto · Salbei · geröstete Kürbiskerne", "Fisch": "Steinbutt · Beurre blanc · Kartoffelstampf · Spinat", "Dessert": "Topfenknödel · Erdbeersauce · Butterbröseln" } }
    ],
    "2": [
      { day: "Montag", items: { "Vorspeise": "Burrata · Tomaten · Basilikum · Balsamico", "Suppe": "Rindsuppe mit Einlage", "Creme": "Broccolisuppe", "Hauptgang 1": "Kalbsgeschnetzeltes · Champignons · Bandnudeln", "Hauptgang 2": "Schweinebauch · Sauerkraut · Knödel", "Vegetarisch": "Thai-Gemüse-Curry · Kokosmilch · Basmatireis", "Fisch": "Kabeljau · Senfsauce · Dillkartoffeln", "Dessert": "Tiramisu · Mascarpone · Espresso" } },
      { day: "Dienstag", items: { "Vorspeise": "Tatar vom Lachs · Avocado · Wasabi", "Suppe": "Rindsuppe mit Nudeln", "Creme": "Kürbissuppe", "Hauptgang 1": "Entrecôte · Kräuterbutter · Pommes Frites", "Hauptgang 2": "Coq au Vin · Burgundersauce · Kartoffelpüree", "Vegetarisch": "Auberginen-Parmigiana · Tomaten · Mozzarella", "Fisch": "Thunfischsteak · Sesam · Wok-Gemüse", "Dessert": "Mousse au Chocolat · Sahne · Beeren" } },
      { day: "Mittwoch", items: { "Vorspeise": "Gazpacho · Croutons · Olivenöl", "Suppe": "Rindsuppe mit Grießnockerl", "Creme": "Zucchinisuppe", "Hauptgang 1": "Rinderroulade · Rotkohl · Kartoffelklöße", "Hauptgang 2": "Gegrillte Lammkoteletts · Rosmarin · Ratatouille", "Vegetarisch": "Pilz-Stroganoff · Reis · saure Sahne", "Fisch": "Seezungenfilet · Kapern · Zitrone · Petersilienkartoffeln", "Dessert": "Crème Brûlée · Vanille · Karamell" } },
      { day: "Donnerstag", items: { "Vorspeise": "Melone · Parmaschinken · Rucola", "Suppe": "Rindsuppe mit Backerbsen", "Creme": "Kartoffelsuppe", "Hauptgang 1": "Ossobuco · Gremolata · Safranrisotto", "Hauptgang 2": "Pulled Pork · Brioche · Krautsalat", "Vegetarisch": "Gnocchi · Gorgonzola · Walnüsse · Spinat", "Fisch": "Garnelen · Knoblauch · Linguine · Weißwein", "Dessert": "Apfelstrudel · Vanillesauce · Schlagsahne" } },
      { day: "Freitag", items: { "Vorspeise": "Ceviche · Limette · Koriander · Avocado", "Suppe": "Rindsuppe mit Frittaten", "Creme": "Paprikasuppe", "Hauptgang 1": "Cordon Bleu · Pommes · Preiselbeeren", "Hauptgang 2": "Beef Bourguignon · Champignons · Kartoffelpüree", "Vegetarisch": "Falafel Bowl · Hummus · Taboulé · Tahini", "Fisch": "Heilbutt · Beurre blanc · Gemüse · Reis", "Dessert": "Profiteroles · Schokoladensauce · Vanilleeis" } },
      { day: "Samstag", items: { "Vorspeise": "Bruschetta · Tomaten · Knoblauch · Basilikum", "Suppe": "Rindsuppe mit Leberknödel", "Creme": "Spargelcremesuppe", "Hauptgang 1": "Filet Wellington · grüne Bohnen · Rotweinjus", "Hauptgang 2": "Backhendl · Erdäpfelsalat · Preiselbeeren", "Vegetarisch": "Rotes Thai-Curry · Tofu · Jasminreis", "Fisch": "Seeteufel · Mediterranes Gemüse · Kartoffeln", "Dessert": "Sachertorte · Schlagsahne" } },
      { day: "Sonntag", items: { "Vorspeise": "Beef Tatar · Eigelb · Kapern · Cornichons", "Suppe": "Rindsuppe mit Schöberl", "Creme": "Waldpilzsuppe", "Hauptgang 1": "Chateaubriand · Sauce Béarnaise · Kartoffelgratin", "Hauptgang 2": "Gebratene Gans · Rotkraut · Semmelknödel", "Vegetarisch": "Trüffel-Risotto · Parmesan · Rucola", "Fisch": "Hummer · Thermidor · Kartoffeln · Salat", "Dessert": "Grand Dessert · Variationen vom Patissier" } }
    ]
  },
  en: {
    "1": [
      { day: "Monday", items: { "Starter": "Chickpea-Broccoli Stick · Wild Herbs · Hummus", "Soup": "Beef soup with croutons", "Cream soup": "Cauliflower cream", "Main course 1": "Pepper beef pan · Parsley spätzle · Grilled vegetables", "Main course 2": "Glazed duck breast · braised potatoes · Red cabbage · Rosemary jus", "Vegetarian": "Creamy peanut jackfruit curry · Jasmine rice", "Fish": "Pike-perch fillet · Broccoli vegetables · Grilled potatoes", "Dessert": "Creamy apple · Fruits · Chocolate soil" } },
      { day: "Tuesday", items: { "Starter": "Mini Bowl Smoked Trout · Lentils · Balsamic · Horseradish", "Soup": "Beef soup with pancake strips", "Cream soup": "Chanterelle", "Main course 1": "Lamb hip sous-vide · Celery puree · Pumpkin vegetables · Jus", "Main course 2": "Pork fillet sous-vide · Fried potatoes · Seasonal garden vegetables", "Vegetarian": "Spinach dumplings · Brown onion butter · Parmesan · Braised cherry tomatoes", "Fish": "Ötztal char fillet · Creamy vegetables · Tagliatelle", "Dessert": "Éclair Exotic · White chocolate · Fruits · Crunch" } },
      { day: "Wednesday", items: { "Starter": "Cold starters from Galtenberg gourmet buffet", "Soup": "Beef soup with dumplings", "Cream soup": "Basil", "Main course 1": "Grilled chicken breast · Fregola sarda · Tuscan vegetables", "Main course 2": "Sirloin of pink veal · Potato gnocchi · Field vegetables", "Vegetarian": "Eggplant piccata · White wine risotto · Basil foam", "Fish": "Sea bass fillet · Fregola sarda · Colorful vegetables", "Dessert": "Sweet treats from Galtenberg gourmet buffet" } },
      { day: "Thursday", items: { "Starter": "Beetroot delice · Apple · Quinoa salad", "Soup": "Beef soup with noodles", "Cream soup": "Celery", "Main course 1": "Harissa lamb · Potato noodles · Wild broccoli · Lamb jus", "Main course 2": "Pink flank steak · Grilled corn cob · Potato wedges · Chimichurri", "Vegetarian": "Baked potato in foil · Roasted tomatoes · Summer grilled vegetables · Sour cream dip", "Fish": "Grilled salmon steak · Potato wedges · Lime butter", "Dessert": "Chocolate nut brownie · Vanilla ice cream · Berry mirror" } },
      { day: "Friday", items: { "Starter": "Fig salad · Goat cheese · Pine nuts · Arugula", "Soup": "Beef soup with semolina dumplings", "Cream soup": "Pea cream", "Main course 1": "Wiener Schnitzel from veal · Parsley potatoes · Lingonberries", "Main course 2": "BBQ Spare Ribs · Coleslaw · French Fries", "Vegetarian": "Homemade cheese spätzle · Fried onions · Leaf salad", "Fish": "Sea bream fillet · Saffron risotto · Green asparagus", "Dessert": "Kaiserschmarrn · Plum compote · Vanilla sauce" } },
      { day: "Saturday", items: { "Starter": "Beef carpaccio · Arugula · Parmesan · Truffle oil", "Soup": "Beef soup with liver dumplings", "Cream soup": "Tomato soup", "Main course 1": "Boiled beef · Apple horseradish · Chive sauce · Rösti", "Main course 2": "Braised beef shoulder · Polenta · Root vegetables", "Vegetarian": "Vegetable lasagna · Béchamel · Parmesan", "Fish": "Fried trout Meunière · Almond butter · Boiled potatoes", "Dessert": "Panna Cotta · Forest berries · Mint" } },
      { day: "Sunday", items: { "Starter": "Vitello Tonnato · Capers · Lemon", "Soup": "Beef soup with marrow dumplings", "Cream soup": "Mushroom cream", "Main course 1": "Pink veal loin · Truffle jus · Potato gratin", "Main course 2": "Stuffed guinea fowl breast · Spinach · Mashed potatoes", "Vegetarian": "Pumpkin risotto · Sage · Roasted pumpkin seeds", "Fish": "Turbot · Beurre blanc · Mashed potatoes · Spinach", "Dessert": "Quark dumplings · Strawberry sauce · Butter crumbs" } }
    ],
    "2": [
      { day: "Monday", items: { "Starter": "Burrata · Tomatoes · Basil · Balsamic", "Soup": "Beef soup with garnish", "Cream soup": "Broccoli soup", "Main course 1": "Veal sliced · Mushrooms · Ribbon noodles", "Main course 2": "Pork belly · Sauerkraut · Dumplings", "Vegetarian": "Thai vegetable curry · Coconut milk · Basmati rice", "Fish": "Cod · Mustard sauce · Dill potatoes", "Dessert": "Tiramisu · Mascarpone · Espresso" } },
      { day: "Tuesday", items: { "Starter": "Salmon tartar · Avocado · Wasabi", "Soup": "Beef soup with noodles", "Cream soup": "Pumpkin soup", "Main course 1": "Entrecôte · Herb butter · French fries", "Main course 2": "Coq au Vin · Burgundy sauce · Mashed potatoes", "Vegetarian": "Eggplant Parmigiana · Tomatoes · Mozzarella", "Fish": "Tuna steak · Sesame · Wok vegetables", "Dessert": "Mousse au Chocolat · Cream · Berries" } },
      { day: "Wednesday", items: { "Starter": "Gazpacho · Croutons · Olive oil", "Soup": "Beef soup with semolina dumplings", "Cream soup": "Zucchini soup", "Main course 1": "Beef roulade · Red cabbage · Potato dumplings", "Main course 2": "Grilled lamb chops · Rosemary · Ratatouille", "Vegetarian": "Mushroom Stroganoff · Rice · Sour cream", "Fish": "Sole fillet · Capers · Lemon · Parsley potatoes", "Dessert": "Crème Brûlée · Vanilla · Caramel" } },
      { day: "Thursday", items: { "Starter": "Melon · Parma ham · Arugula", "Soup": "Beef soup with croutons", "Cream soup": "Potato soup", "Main course 1": "Ossobuco · Gremolata · Saffron risotto", "Main course 2": "Pulled Pork · Brioche · Coleslaw", "Vegetarian": "Gnocchi · Gorgonzola · Walnuts · Spinach", "Fish": "Shrimp · Garlic · Linguine · White wine", "Dessert": "Apple strudel · Vanilla sauce · Whipped cream" } },
      { day: "Friday", items: { "Starter": "Ceviche · Lime · Coriander · Avocado", "Soup": "Beef soup with pancake strips", "Cream soup": "Bell pepper soup", "Main course 1": "Cordon Bleu · Fries · Lingonberries", "Main course 2": "Beef Bourguignon · Mushrooms · Mashed potatoes", "Vegetarian": "Falafel Bowl · Hummus · Tabbouleh · Tahini", "Fish": "Halibut · Beurre blanc · Vegetables · Rice", "Dessert": "Profiteroles · Chocolate sauce · Vanilla ice cream" } },
      { day: "Saturday", items: { "Starter": "Bruschetta · Tomatoes · Garlic · Basil", "Soup": "Beef soup with liver dumplings", "Cream soup": "Asparagus cream soup", "Main course 1": "Filet Wellington · Green beans · Red wine jus", "Main course 2": "Fried chicken · Potato salad · Lingonberries", "Vegetarian": "Red Thai curry · Tofu · Jasmine rice", "Fish": "Monkfish · Mediterranean vegetables · Potatoes", "Dessert": "Sachertorte · Whipped cream" } },
      { day: "Sunday", items: { "Starter": "Beef Tartar · Egg yolk · Capers · Cornichons", "Soup": "Beef soup with dumplings", "Cream soup": "Forest mushroom soup", "Main course 1": "Chateaubriand · Béarnaise sauce · Potato gratin", "Main course 2": "Roast goose · Red cabbage · Bread dumplings", "Vegetarian": "Truffle risotto · Parmesan · Arugula", "Fish": "Lobster · Thermidor · Potatoes · Salad", "Dessert": "Grand Dessert · Variations by the Patissier" } }
    ]
  }
}

export type NewsItem = {
  title: string
  message: string
  date: string
}

export type ChangeItem = {
  day: string
  category: string
  text: string
  date: string
}

export type ShiftItem = [string, string, string]

export const DEFAULT_NEWS: NewsItem[] = [
  { title: "Sommermenü 2026 online", message: "Woche 1 und Woche 2 sind verfügbar.", date: new Date().toLocaleDateString("de-DE") }
]

export const DEFAULT_SHIFTS: ShiftItem[] = [
  ["Montag", "Küche 07:00–15:00 / 14:00–22:00", "Service 06:30–12:00 / 16:30–22:30"],
  ["Dienstag", "Küche 07:00–15:00 / 14:00–22:00", "Service 06:30–12:00 / 16:30–22:30"],
  ["Mittwoch", "Küche 07:00–15:00 / 14:00–22:00", "Service 06:30–12:00 / 16:30–22:30"],
  ["Donnerstag", "Küche 07:00–15:00 / 14:00–22:00", "Service 06:30–12:00 / 16:30–22:30"],
  ["Freitag", "Küche 07:00–15:00 / 14:00–22:00", "Service 06:30–12:00 / 16:30–22:30"],
  ["Samstag", "Küche 07:00–15:00 / 14:00–22:00", "Service 06:30–12:00 / 16:30–22:30"],
  ["Sonntag", "Küche 07:00–15:00 / 14:00–22:00", "Service 06:30–12:00 / 16:30–22:30"]
]

export const TRANSLATIONS = {
  de: {
    start: 'Start',
    menu: 'Menü',
    posters: 'Plakate',
    team: 'Team',
    admin: 'Admin',
    online: '● Online',
    offline: '● Offline',
    staff: 'Mitarbeiter-Modus',
    adminMode: 'Admin-Modus',
    heroTitle: 'Alles fürs Team an einem Ort.',
    heroText: 'Menü, Plakate, Änderungen, Dienstplan, Team-News, Allergene und PDF-Upload in einer stabilen App.',
    week: 'Woche',
    search: 'Gericht suchen...',
    changes: 'Menüänderungen',
    news: 'Team-News',
    shifts: 'Dienstplan',
    allergens: 'Allergene',
    posterTitle: 'A3-Küchenplakate',
    posterText: 'Hier kannst du das A3-PDF öffnen, herunterladen und eigene PDFs hochladen.',
    open: 'Öffnen',
    download: 'Herunterladen',
    upload: 'PDF hochladen',
    uploaded: 'Hochgeladene PDFs',
    adminLogin: 'Admin Login',
    pin: 'PIN eingeben',
    login: 'Einloggen',
    logout: 'Abmelden',
    wrong: 'Falsche PIN',
    adminPanel: 'Adminbereich',
    editMenu: 'Menü bearbeiten',
    save: 'Speichern',
    saved: 'Gespeichert',
    changeText: 'Änderungstext',
    publish: 'Veröffentlichen',
    title: 'Titel',
    message: 'Nachricht',
    day: 'Tag',
    category: 'Rubrik',
    language: 'Sprache',
    localOnly: 'Hinweis: Änderungen werden lokal im Browser gespeichert.',
    noChanges: 'Keine Änderungen',
    noPdfs: 'Noch keine PDFs hochgeladen.',
    noResults: 'Keine Treffer',
    today: 'Heute im Blick',
    allergensInfo: 'A Gluten · B Krebstiere · C Ei · D Fisch · G Milch · L Sellerie · O Sulfite'
  },
  en: {
    start: 'Home',
    menu: 'Menu',
    posters: 'Posters',
    team: 'Team',
    admin: 'Admin',
    online: '● Online',
    offline: '● Offline',
    staff: 'Staff mode',
    adminMode: 'Admin mode',
    heroTitle: 'Everything for the team in one place.',
    heroText: 'Menu, posters, changes, roster, team news, allergens and PDF upload in one stable app.',
    week: 'Week',
    search: 'Search dish...',
    changes: 'Menu changes',
    news: 'Team news',
    shifts: 'Roster',
    allergens: 'Allergens',
    posterTitle: 'A3 kitchen posters',
    posterText: 'Open, download and upload PDF posters directly in the app.',
    open: 'Open',
    download: 'Download',
    upload: 'Upload PDF',
    uploaded: 'Uploaded PDFs',
    adminLogin: 'Admin login',
    pin: 'Enter PIN',
    login: 'Login',
    logout: 'Logout',
    wrong: 'Wrong PIN',
    adminPanel: 'Admin area',
    editMenu: 'Edit menu',
    save: 'Save',
    saved: 'Saved',
    changeText: 'Change text',
    publish: 'Publish',
    title: 'Title',
    message: 'Message',
    day: 'Day',
    category: 'Category',
    language: 'Language',
    localOnly: 'Note: Changes are stored locally in this browser.',
    noChanges: 'No changes',
    noPdfs: 'No PDFs uploaded yet.',
    noResults: 'No results',
    today: 'Today at a glance',
    allergensInfo: 'A Gluten · B Crustaceans · C Egg · D Fish · G Milk · L Celery · O Sulfites'
  }
}

export type Language = 'de' | 'en'
export type TabType = 'start' | 'menu' | 'posters' | 'team' | 'admin'
