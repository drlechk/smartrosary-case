export type Language = 'de' | 'en' | 'es' | 'fr' | 'it' | 'la' | 'pl' | 'pt';

export interface Step {
  title: string;
  body: string;
  alternative?: string;
}
interface Labels {
  name: string;
  title: string;
  files: string;
  guide: string;
  pdf: string;
  back: string;
  next: string;
  done: string;
  reset: string;
  mono: string;
  dual: string;
  noPrinter: string;
  base: string;
  lid: string;
  latch: string;
  assembly: [string, string, string];
  logo: string;
  plate: string;
  language: string;
  theme: string;
  open: string;
  close: string;
}

export interface Guide {
  code: Language;
  t: Labels;
  intro: string;
  service: string;
  steps: [Step, Step & {alternative: string}, Step, Step, Step, Step, Step & {alternative: string}, Step];
}

export const content: { [K in Language]: Guide & {code: K} } = {
  "de": {
    "code": "de",
    "t": {
      "name": "Deutsch",
      "title": "Reiseetui zum Selberdrucken",
      "files": "Druckdateien",
      "guide": "Schritt für Schritt",
      "pdf": "Anleitung als PDF",
      "back": "Zurück",
      "next": "Weiter",
      "done": "Fertig",
      "reset": "Von vorn",
      "mono": "Einfarbig",
      "dual": "Zweifarbig",
      "noPrinter": "Ohne eigenen Drucker",
      "base": "Boden",
      "lid": "Deckel",
      "latch": "Lasche",
      "assembly": ["Ansetzen", "Stift einschieben", "Zuklappen"],
      "logo": "Logo",
      "plate": "Druckplatte",
      "language": "Sprache",
      "theme": "Farbschema",
      "open": "Öffnen",
      "close": "Schließen"
    },
    "intro": "Drei Druckteile, zwei Filamentstifte und ein Deckel mit Marienmonogramm. Für den rechteckigen Smart Rosary mit Waveshare AMOLED 1.8 V2.",
    "service": "Niemand im Bekanntenkreis hat einen 3D-Drucker? Eine Google-Suche nach „3D-Druck Service PETG Versand“ führt zu vielen Anbietern. Lade die drei STL-Dateien hoch, bestelle in Originalgröße und frage nach den zwei Filamentstücken. Kläre einen zweifarbigen Druck vorab.",
    "steps": [
      {
        "title": "Teile vorbereiten",
        "body": "Lade Boden, Deckel und Lasche einzeln oder die ganze Druckplatte als 3MF. Lege zwei gerade Stücke 1,75-mm-Filament für die Achsen bereit. Wir empfehlen PETG, eine 0,4-mm-Düse und vier Wandlinien für den ersten Versuch."
      },
      {
        "title": "Farbe wählen",
        "body": "Drucke den Deckel mit dem eingelegten Logo in einer Farbe. Lass beide Körper an ihrer gemeinsamen Position.",
        "alternative": "Öffne Deckel.stl in Bambu Studio und wähle „Teilen → Zu Teilen“. Weise dem 0,39 mm hohen Logo Weiß zu. Alternativ Grundkörper und Logo als Teile eines Objekts importieren. Prüfe die ersten zwei Schichten in der Farbvorschau."
      },
      {
        "title": "Druck ausrichten",
        "body": "Belasse den Maßstab bei 100 %. Der Boden liegt flach, das Logo zeigt zum Druckbett, die Bohrung der Lasche steht senkrecht. Drucke mit 0,20 mm Schichthöhe und am Deckel von 2,20 bis 2,40 mm mit 0,10 mm. Die Auflagen müssen bei 2,30 mm enden."
      },
      {
        "title": "Druck prüfen",
        "body": "Prüfe in der Vorschau die 21-mm-Brücke vorne. Stütze sie bei Bedarf nur lokal ab. Halte die Ösen frei. Entferne Grate und schneide die Stifte auf etwa 42 und 33 mm. Schräge die Spitzen leicht an und prüfe den freien Durchgang."
      },
      {
        "title": "Scharnier montieren",
        "body": "Lege den Deckel auf den leeren Boden. Setze seine zwei Ösen zwischen die drei Ösen des Bodens. Schiebe den 42-mm-Stift seitlich durch alle fünf Ösen. Der Deckel muss leicht schwenken."
      },
      {
        "title": "Lasche einsetzen",
        "body": "Halte die Lasche waagerecht nach vorn, mit dem Griff außen und dem Haken nach unten. Setze die 2,15-mm-Bohrung zwischen die beiden Deckelösen. Schiebe den 33-mm-Stift durch und klappe die Lasche über die Strebe."
      },
      {
        "title": "Stifte sichern",
        "body": "Zentriere die Stifte mit etwa 1 mm Überstand je Ende. Forme nur die Spitzen mit einem temperaturgeregelten Werkzeug zu flachen Köpfen von etwa 2,7 mm Durchmesser. Keine offene Flamme verwenden. Lass etwas Spiel und die Köpfe abkühlen.",
        "alternative": "Alternativ schiebst du den Stift ein Stück heraus, benetzt das freie Ende mit sehr wenig Sekundenkleber und schiebst ihn wieder hinein. Verklebe den Stift nur mit den festen äußeren Ösen – hinten am Boden, vorn am Deckel. Lasche und Deckel müssen frei beweglich bleiben."
      },
      {
        "title": "Sitz kontrollieren",
        "body": "Teste das leere Etui mehrmals. Ziehe zum Öffnen die Griffkante nach außen. Lege das Gerät mit dem Glas nach oben ein und prüfe auch mit microSD, ob Display und Tasten frei bleiben. Prüfe den Halt nach 24 Stunden erneut."
      }
    ]
  },
  "en": {
    "code": "en",
    "t": {
      "name": "English",
      "title": "Print your own travel case",
      "files": "Print files",
      "guide": "Step by step",
      "pdf": "Download PDF guide",
      "back": "Back",
      "next": "Next",
      "done": "Finish",
      "reset": "Start again",
      "mono": "One colour",
      "dual": "Two colours",
      "noPrinter": "No printer at home?",
      "base": "Base",
      "lid": "Lid",
      "latch": "Latch",
      "assembly": ["Align", "Insert pin", "Fold down"],
      "logo": "Logo",
      "plate": "Build plate",
      "language": "Language",
      "theme": "Theme",
      "open": "Open",
      "close": "Close"
    },
    "intro": "Three printed parts, two filament pins and a Marian monogram on the lid. Made for the rectangular Smart Rosary with Waveshare AMOLED 1.8 V2.",
    "service": "If you don’t have a 3D printer or know anyone who does, search Google for “PETG 3D printing service with delivery”. Many shops ship prints. Upload all three STL files at actual size, ask for two short pieces of filament and check two-colour options before ordering.",
    "steps": [
      {
        "title": "Gather the parts",
        "body": "Download the base, lid and latch separately or get the full 3MF plate. Set aside two straight pieces of 1.75 mm filament for the pins. Start with PETG, a 0.4 mm nozzle and four walls."
      },
      {
        "title": "Choose your colours",
        "body": "Print the lid and its inlaid logo in one colour. Keep both bodies in their shared position.",
        "alternative": "Open Deckel.stl in Bambu Studio and choose Split → To parts. Assign white to the 0.39 mm logo. Alternatively import the shell and logo as parts of one object. Preview the colours in the first two layers."
      },
      {
        "title": "Orient the parts",
        "body": "Keep the scale at 100%. Place the base flat, the logo against the bed and the latch bore upright. Use 0.20 mm layers. Switch to 0.10 mm on the lid from 2.20 to 2.40 mm so the contact pads end at 2.30 mm."
      },
      {
        "title": "Check the print",
        "body": "Preview the 21 mm front bridge. Add local supports only if needed and leave the hinge holes clear. Remove burrs. Cut the pins to about 42 and 33 mm, bevel their tips slightly and check that they slide freely."
      },
      {
        "title": "Fit the hinge",
        "body": "Close the lid on the empty base. Fit the two lid loops between the three base loops. Slide the 42 mm pin sideways through all five loops. The lid should swing freely."
      },
      {
        "title": "Fit the latch",
        "body": "Hold the latch horizontally out front, grip outwards and hook down. Align the 2.15 mm bore between the two lid loops. Insert the 33 mm pin and swing the latch down over the crossbar."
      },
      {
        "title": "Secure the pins",
        "body": "Centre each pin with about 1 mm protruding at each end. Use a temperature-controlled tool to flatten only the tips into heads about 2.7 mm across. Avoid open flames. Leave a little play and let the heads cool.",
        "alternative": "Alternatively, slide the pin out a little, dab a tiny amount of superglue on the exposed end and slide it back in. Glue the pin only to the fixed outer loops on the base at the back or on the lid at the front. The latch and lid must swing freely."
      },
      {
        "title": "Check the fit",
        "body": "Try the empty case several times. Pull the grip outwards to open. Place the device glass up and check that the screen and buttons stay clear, including with a microSD fitted. Check the latch again after 24 hours."
      }
    ]
  },
  "pl": {
    "code": "pl",
    "t": {
      "name": "Polski",
      "title": "Wydrukuj etui podróżne",
      "files": "Pliki do druku",
      "guide": "Krok po kroku",
      "pdf": "Pobierz instrukcję PDF",
      "back": "Wstecz",
      "next": "Dalej",
      "done": "Zakończ",
      "reset": "Od początku",
      "mono": "Jeden kolor",
      "dual": "Dwa kolory",
      "noPrinter": "Nie masz drukarki?",
      "base": "Spód",
      "lid": "Pokrywa",
      "latch": "Zatrzask",
      "assembly": ["Ustaw", "Wsuń oś", "Zamknij"],
      "logo": "Logo",
      "plate": "Płyta robocza",
      "language": "Język",
      "theme": "Motyw",
      "open": "Otwórz",
      "close": "Zamknij"
    },
    "intro": "Trzy drukowane części, dwie osie z filamentu i pokrywa z monogramem maryjnym. Do prostokątnego Smart Rosary z ekranem Waveshare AMOLED 1.8 V2.",
    "service": "Nie masz dostępu do drukarki 3D nawet u znajomych? Wpisz w Google „druk 3D PETG z wysyłką”. Wiele firm wysyła gotowe części. Prześlij trzy pliki STL w skali 1:1, poproś o dwa kawałki filamentu i uzgodnij druk dwukolorowy.",
    "steps": [
      {
        "title": "Przygotuj części",
        "body": "Pobierz spód, pokrywę i zatrzask osobno lub całą płytę 3MF. Przygotuj dwa proste odcinki filamentu 1,75 mm na osie. Na początek użyj PETG, dyszy 0,4 mm i czterech obrysów."
      },
      {
        "title": "Wybierz kolory",
        "body": "Wydrukuj pokrywę z wypełnieniem logo w jednym kolorze. Zachowaj wzajemne położenie obu brył.",
        "alternative": "Otwórz Deckel.stl w Bambu Studio i wybierz Split → To parts. Przypisz biel do logo o wysokości 0,39 mm. Możesz też wczytać korpus i logo jako części jednego obiektu. Sprawdź kolory dwóch pierwszych warstw."
      },
      {
        "title": "Ustaw wydruk",
        "body": "Zachowaj skalę 100%. Ułóż spód płasko, logo na stole, a otwór zatrzasku pionowo. Ustaw warstwę 0,20 mm, a na pokrywie od 2,20 do 2,40 mm warstwę 0,10 mm. Podpórki pokrywy powinny kończyć się na 2,30 mm."
      },
      {
        "title": "Sprawdź wydruk",
        "body": "W podglądzie sprawdź przedni mostek 21 mm. W razie potrzeby podeprzyj tylko mostek. Zostaw otwory wolne. Usuń zadziory. Przytnij osie do około 42 i 33 mm, lekko sfazuj końcówki i sprawdź, czy przesuwają się swobodnie."
      },
      {
        "title": "Zamontuj zawias",
        "body": "Połóż pokrywę na pustym spodzie. Wsuń dwa oczka pokrywy między trzy oczka spodu. Przełóż oś 42 mm z boku przez wszystkie pięć oczek. Pokrywa powinna poruszać się swobodnie."
      },
      {
        "title": "Zamocuj zatrzask",
        "body": "Trzymaj zatrzask poziomo przed etui, uchwytem na zewnątrz i haczykiem w dół. Umieść otwór 2,15 mm między oczkami pokrywy. Wsuń oś 33 mm i opuść zatrzask na poprzeczkę."
      },
      {
        "title": "Zabezpiecz osie",
        "body": "Wyśrodkuj osie, zostawiając po około 1 mm z obu stron. Narzędziem z regulacją temperatury spłaszcz same końcówki do średnicy około 2,7 mm. Nie używaj otwartego ognia. Zostaw niewielki luz i poczekaj na ostygnięcie.",
        "alternative": "Możesz też lekko wysunąć oś, nanieść odrobinę kleju błyskawicznego na wystający koniec i wsunąć oś z powrotem. Przyklej ją tylko do skrajnych nieruchomych oczek – z tyłu do oczek spodu, z przodu do oczek pokrywy. Zatrzask i pokrywa muszą poruszać się swobodnie."
      },
      {
        "title": "Sprawdź dopasowanie",
        "body": "Kilka razy otwórz puste etui, odciągając uchwyt na zewnątrz. Włóż urządzenie ekranem do góry. Sprawdź, czy pokrywa nie naciska ekranu ani przycisków, także z kartą microSD. Powtórz próbę po 24 godzinach."
      }
    ]
  },
  "fr": {
    "code": "fr",
    "t": {
      "name": "Français",
      "title": "Imprimez votre étui de voyage",
      "files": "Fichiers à imprimer",
      "guide": "Pas à pas",
      "pdf": "Télécharger le guide PDF",
      "back": "Retour",
      "next": "Suivant",
      "done": "Terminer",
      "reset": "Recommencer",
      "mono": "Une couleur",
      "dual": "Deux couleurs",
      "noPrinter": "Pas d’imprimante ?",
      "base": "Base",
      "lid": "Couvercle",
      "latch": "Loquet",
      "assembly": ["Aligner", "Insérer l’axe", "Rabattre"],
      "logo": "Logo",
      "plate": "Plateau",
      "language": "Langue",
      "theme": "Thème",
      "open": "Ouvrir",
      "close": "Fermer"
    },
    "intro": "Trois pièces imprimées, deux axes en filament et un couvercle orné du monogramme de Marie. Pour le Smart Rosary rectangulaire avec écran Waveshare AMOLED 1.8 V2.",
    "service": "Si personne dans votre entourage ne possède d’imprimante 3D, cherchez « impression 3D PETG avec livraison » sur Google. De nombreux ateliers expédient les pièces. Envoyez les trois STL à taille réelle et demandez deux morceaux de filament. Vérifiez la possibilité d’une impression bicolore.",
    "steps": [
      {
        "title": "Préparer les pièces",
        "body": "Téléchargez la base, le couvercle et le loquet séparément ou le plateau complet en 3MF. Prévoyez deux brins droits de filament de 1,75 mm. Commencez avec du PETG, une buse de 0,4 mm et quatre parois."
      },
      {
        "title": "Choisir les couleurs",
        "body": "Imprimez le couvercle et le logo incrusté dans la même couleur. Gardez les deux volumes à leur position relative.",
        "alternative": "Ouvrez Deckel.stl dans Bambu Studio et choisissez Split → To parts. Attribuez le blanc au logo de 0,39 mm. Vous pouvez aussi importer le corps et le logo comme pièces d’un seul objet. Vérifiez les couleurs des deux premières couches."
      },
      {
        "title": "Orienter les pièces",
        "body": "Gardez l’échelle à 100 %. Posez la base à plat, le logo contre le plateau et l’alésage du loquet à la verticale. Utilisez des couches de 0,20 mm et, sur le couvercle entre 2,20 et 2,40 mm, de 0,10 mm. Les appuis doivent finir à 2,30 mm."
      },
      {
        "title": "Vérifier l’impression",
        "body": "Contrôlez le pont avant de 21 mm dans l’aperçu. Au besoin, soutenez seulement le pont. Dégagez les trous. Ébavurez et coupez les axes à environ 42 et 33 mm. Chanfreinez légèrement les pointes et vérifiez le coulissement."
      },
      {
        "title": "Monter la charnière",
        "body": "Posez le couvercle sur la base vide. Intercalez les deux anneaux du couvercle entre les trois de la base. Glissez l’axe de 42 mm à travers les cinq anneaux. Le couvercle doit pivoter librement."
      },
      {
        "title": "Monter le loquet",
        "body": "Tenez le loquet à l’horizontale devant l’étui, poignée vers l’extérieur et crochet en bas. Alignez le trou de 2,15 mm entre les anneaux du couvercle. Insérez l’axe de 33 mm et rabattez le loquet sur la traverse."
      },
      {
        "title": "Bloquer les axes",
        "body": "Centrez les axes en laissant dépasser environ 1 mm de chaque côté. Avec un outil à température réglable, aplatissez uniquement les pointes pour former des têtes de 2,7 mm de diamètre. Évitez les flammes nues. Laissez un peu de jeu et laissez refroidir.",
        "alternative": "Vous pouvez aussi faire ressortir légèrement l’axe, déposer une pointe de colle instantanée sur le bout qui dépasse et le remettre en place. Collez l’axe uniquement aux anneaux fixes des extrémités, sur la base à l’arrière et sur le couvercle à l’avant. Le loquet et le couvercle doivent pivoter librement."
      },
      {
        "title": "Vérifier la fermeture",
        "body": "Essayez l’étui vide plusieurs fois. Tirez la poignée vers l’extérieur pour ouvrir. Posez l’appareil écran vers le haut et vérifiez que le couvercle ne comprime ni écran ni boutons, même avec la microSD. Vérifiez à nouveau après 24 heures."
      }
    ]
  },
  "es": {
    "code": "es",
    "t": {
      "name": "Español",
      "title": "Imprime tu estuche de viaje",
      "files": "Archivos de impresión",
      "guide": "Paso a paso",
      "pdf": "Descargar guía PDF",
      "back": "Atrás",
      "next": "Siguiente",
      "done": "Terminar",
      "reset": "Volver a empezar",
      "mono": "Un color",
      "dual": "Dos colores",
      "noPrinter": "¿Sin impresora?",
      "base": "Base",
      "lid": "Tapa",
      "latch": "Cierre",
      "assembly": ["Alinear", "Insertar el pasador", "Cerrar"],
      "logo": "Logo",
      "plate": "Placa",
      "language": "Idioma",
      "theme": "Tema",
      "open": "Abrir",
      "close": "Cerrar"
    },
    "intro": "Tres piezas impresas, dos pasadores de filamento y una tapa con el monograma de María. Para el Smart Rosary rectangular con pantalla Waveshare AMOLED 1.8 V2.",
    "service": "Si nadie de tu entorno tiene impresora 3D, busca en Google «impresión 3D PETG con envío». Muchos talleres envían las piezas. Sube los tres STL a tamaño real, pide dos trozos de filamento y consulta las opciones de impresión a dos colores.",
    "steps": [
      {
        "title": "Prepara las piezas",
        "body": "Descarga la base, la tapa y el cierre por separado o la placa completa en 3MF. Reserva dos trozos rectos de filamento de 1,75 mm. Empieza con PETG, boquilla de 0,4 mm y cuatro paredes."
      },
      {
        "title": "Elige los colores",
        "body": "Imprime la tapa y el logo incrustado con el mismo color. Conserva la posición relativa de los dos cuerpos.",
        "alternative": "Abre Deckel.stl en Bambu Studio y usa Split → To parts. Asigna blanco al logo de 0,39 mm. También puedes importar el cuerpo y el logo como partes de un solo objeto. Comprueba los colores de las dos primeras capas."
      },
      {
        "title": "Orienta las piezas",
        "body": "Mantén la escala al 100 %. Coloca la base plana, el logo contra la cama y el orificio del cierre en vertical. Usa capas de 0,20 mm y, en la tapa entre 2,20 y 2,40 mm, de 0,10 mm. Los apoyos deben terminar a 2,30 mm."
      },
      {
        "title": "Revisa la impresión",
        "body": "Comprueba el puente frontal de 21 mm en la vista previa. Si hace falta, coloca soportes solo bajo el puente. Deja los orificios libres. Quita las rebabas. Corta pasadores de unos 42 y 33 mm, bisela las puntas y comprueba que deslicen bien."
      },
      {
        "title": "Monta la bisagra",
        "body": "Coloca la tapa sobre la base vacía. Intercala las dos anillas de la tapa entre las tres de la base. Introduce el pasador de 42 mm por las cinco anillas. La tapa debe girar sin resistencia."
      },
      {
        "title": "Coloca el cierre",
        "body": "Sujeta el cierre horizontalmente delante del estuche con el tirador hacia fuera y el gancho hacia abajo. Alinea el orificio de 2,15 mm entre las anillas de la tapa. Inserta el pasador de 33 mm y baja el cierre sobre la barra."
      },
      {
        "title": "Fija los pasadores",
        "body": "Céntralos dejando sobresalir 1 mm por lado. Con una herramienta de temperatura regulable, aplana solo las puntas hasta formar cabezas de unos 2,7 mm de diámetro. Evita las llamas abiertas. Deja algo de holgura y espera a que se enfríen.",
        "alternative": "También puedes sacar un poco el pasador, aplicar una pizca de pegamento instantáneo en el extremo que sobresale y volver a introducirlo. Pégalo solo a las anillas fijas de los extremos, las de la base detrás y las de la tapa delante. El cierre y la tapa deben girar libremente."
      },
      {
        "title": "Comprueba el ajuste",
        "body": "Prueba el estuche vacío varias veces. Tira del cierre hacia fuera para abrirlo. Coloca el dispositivo con la pantalla hacia arriba. Comprueba que ni la pantalla ni los botones queden presionados, incluso con la microSD. Repite la prueba tras 24 horas."
      }
    ]
  },
  "pt": {
    "code": "pt",
    "t": {
      "name": "Português",
      "title": "Imprima o seu estojo de viagem",
      "files": "Ficheiros de impressão",
      "guide": "Passo a passo",
      "pdf": "Descarregar guia PDF",
      "back": "Voltar",
      "next": "Seguinte",
      "done": "Terminar",
      "reset": "Recomeçar",
      "mono": "Uma cor",
      "dual": "Duas cores",
      "noPrinter": "Não tem impressora?",
      "base": "Base",
      "lid": "Tampa",
      "latch": "Fecho",
      "assembly": ["Alinhar", "Inserir o pino", "Fechar"],
      "logo": "Logótipo",
      "plate": "Placa",
      "language": "Idioma",
      "theme": "Tema",
      "open": "Abrir",
      "close": "Fechar"
    },
    "intro": "Três peças impressas, dois pinos de filamento e uma tampa com o monograma de Maria. Para o Smart Rosary retangular com ecrã Waveshare AMOLED 1.8 V2.",
    "service": "Se não conhece ninguém com uma impressora 3D, pesquise no Google «impressão 3D PETG com envio». Muitas empresas enviam as peças. Carregue os três STL à escala real, peça dois pedaços de filamento e confirme as opções de impressão a duas cores.",
    "steps": [
      {
        "title": "Prepare as peças",
        "body": "Descarregue a base, a tampa e o fecho em separado ou a placa completa em 3MF. Reserve dois pedaços retos de filamento de 1,75 mm para os pinos. Comece com PETG, bico de 0,4 mm e quatro perímetros."
      },
      {
        "title": "Escolha as cores",
        "body": "Imprima a tampa e o logótipo embutido na mesma cor. Mantenha os dois corpos alinhados.",
        "alternative": "Abra Deckel.stl no Bambu Studio e escolha Split → To parts. Atribua branco ao logótipo de 0,39 mm. Também pode importar o corpo e o logótipo como partes de um objeto. Verifique as cores das duas primeiras camadas."
      },
      {
        "title": "Oriente as peças",
        "body": "Mantenha a escala a 100 %. Coloque a base plana, o logótipo contra a placa e o furo do fecho na vertical. Use camadas de 0,20 mm e, na tampa de 2,20 a 2,40 mm, de 0,10 mm. Os apoios devem terminar a 2,30 mm."
      },
      {
        "title": "Verifique a impressão",
        "body": "Veja a ponte frontal de 21 mm na pré-visualização. Se necessário, use suportes só sob a ponte. Deixe os furos livres. Remova rebarbas e corte pinos com cerca de 42 e 33 mm. Chanfre ligeiramente as pontas e verifique o deslizamento."
      },
      {
        "title": "Monte a dobradiça",
        "body": "Coloque a tampa sobre a base vazia. Intercale os dois olhais da tampa entre os três da base. Passe o pino de 42 mm pelos cinco olhais. A tampa deve rodar livremente."
      },
      {
        "title": "Monte o fecho",
        "body": "Segure o fecho horizontalmente à frente do estojo, pega para fora e gancho para baixo. Alinhe o furo de 2,15 mm entre os olhais da tampa. Insira o pino de 33 mm e baixe o fecho sobre a barra."
      },
      {
        "title": "Fixe os pinos",
        "body": "Centre os pinos com cerca de 1 mm saliente de cada lado. Com uma ferramenta de temperatura regulada, achate apenas as pontas até formar cabeças com cerca de 2,7 mm de diâmetro. Evite chamas abertas. Deixe um pouco de folga e aguarde que arrefeçam.",
        "alternative": "Em alternativa, faça sair um pouco o pino, aplique uma pequena quantidade de cola instantânea na ponta exposta e volte a inseri-lo. Cole o pino apenas aos olhais fixos das extremidades, os da base atrás e os da tampa à frente. O fecho e a tampa devem rodar livremente."
      },
      {
        "title": "Teste o encaixe",
        "body": "Teste o estojo vazio várias vezes. Puxe a pega para fora para abrir. Insira o aparelho com o vidro para cima e confirme que nada pressiona o ecrã ou os botões, mesmo com o cartão microSD. Repita após 24 horas."
      }
    ]
  },
  "it": {
    "code": "it",
    "t": {
      "name": "Italiano",
      "title": "Stampa la tua custodia da viaggio",
      "files": "File di stampa",
      "guide": "Passo dopo passo",
      "pdf": "Scarica la guida PDF",
      "back": "Indietro",
      "next": "Avanti",
      "done": "Fine",
      "reset": "Ricomincia",
      "mono": "Un colore",
      "dual": "Due colori",
      "noPrinter": "Non hai una stampante?",
      "base": "Base",
      "lid": "Coperchio",
      "latch": "Chiusura",
      "assembly": ["Allinea", "Inserisci il perno", "Chiudi"],
      "logo": "Logo",
      "plate": "Piano di stampa",
      "language": "Lingua",
      "theme": "Tema",
      "open": "Apri",
      "close": "Chiudi"
    },
    "intro": "Tre pezzi stampati, due perni in filamento e un coperchio con il monogramma di Maria. Per lo Smart Rosary rettangolare con schermo Waveshare AMOLED 1.8 V2.",
    "service": "Se non conosci nessuno con una stampante 3D, cerca su Google «stampa 3D PETG con spedizione». Molti laboratori spediscono i pezzi a casa. Carica i tre STL in scala reale, chiedi due spezzoni di filamento e verifica le opzioni di stampa bicolore.",
    "steps": [
      {
        "title": "Prepara i pezzi",
        "body": "Scarica base, coperchio e chiusura separatamente o il piano completo in 3MF. Prepara due spezzoni diritti di filamento da 1,75 mm per i perni. Inizia con PETG, ugello da 0,4 mm e quattro pareti."
      },
      {
        "title": "Scegli i colori",
        "body": "Stampa coperchio e logo intarsiato con lo stesso colore. Mantieni i due corpi nella posizione originale.",
        "alternative": "Apri Deckel.stl in Bambu Studio e scegli Split → To parts. Assegna il bianco al logo alto 0,39 mm. Puoi anche importare guscio e logo come parti di un unico oggetto. Controlla i colori dei primi due strati."
      },
      {
        "title": "Orienta i pezzi",
        "body": "Mantieni la scala al 100%. Appoggia la base in piano, il logo sul piatto e il foro della chiusura in verticale. Usa strati da 0,20 mm e, sul coperchio tra 2,20 e 2,40 mm, da 0,10 mm. Gli appoggi devono finire a 2,30 mm."
      },
      {
        "title": "Controlla la stampa",
        "body": "Verifica il ponte anteriore da 21 mm nell’anteprima. Se necessario sostieni solo il ponte. Lascia liberi i fori. Elimina le bave, taglia i perni a circa 42 e 33 mm, smussa le punte e verifica che scorrano liberamente."
      },
      {
        "title": "Monta la cerniera",
        "body": "Appoggia il coperchio sulla base vuota. Inserisci i due occhielli del coperchio tra i tre della base. Fai passare il perno da 42 mm attraverso tutti e cinque. Il coperchio deve ruotare liberamente."
      },
      {
        "title": "Monta la chiusura",
        "body": "Tieni la chiusura orizzontale davanti alla custodia, con la presa verso l’esterno e il gancio in basso. Allinea il foro da 2,15 mm tra gli occhielli del coperchio. Inserisci il perno da 33 mm e abbassa la chiusura sulla traversa."
      },
      {
        "title": "Fissa i perni",
        "body": "Centra i perni lasciando circa 1 mm sporgente per lato. Con uno strumento a temperatura regolata appiattisci solo le punte formando teste di circa 2,7 mm di diametro. Evita fiamme libere. Lascia un po’ di gioco e attendi che si raffreddino.",
        "alternative": "In alternativa, sfila leggermente il perno, applica un velo di colla istantanea sulla punta esposta e reinseriscilo. Incollalo solo agli occhielli fissi esterni, quelli della base sul retro e quelli del coperchio sul davanti. La chiusura e il coperchio devono ruotare liberamente."
      },
      {
        "title": "Verifica la tenuta",
        "body": "Prova più volte la custodia vuota. Per aprirla tira la presa verso l’esterno. Inserisci il dispositivo con il vetro in alto e verifica che schermo e tasti siano liberi anche con la microSD inserita. Ricontrolla dopo 24 ore."
      }
    ]
  },
  "la": {
    "code": "la",
    "t": {
      "name": "Latina",
      "title": "Capsam itinerariam imprime",
      "files": "Fasciculi ad imprimendum",
      "guide": "Gradatim",
      "pdf": "Libellum PDF deprome",
      "back": "Retro",
      "next": "Porro",
      "done": "Perfice",
      "reset": "Ab initio",
      "mono": "Unus color",
      "dual": "Duo colores",
      "noPrinter": "Typographum tridimensionale non habes?",
      "base": "Fundus",
      "lid": "Operculum",
      "latch": "Fibula",
      "assembly": ["Colloca", "Axem insere", "Deprime"],
      "logo": "Signum",
      "plate": "Tabula",
      "language": "Lingua",
      "theme": "Species",
      "open": "Aperi",
      "close": "Claude"
    },
    "intro": "Tres partes impressae, duo axes e filo et operculum monogrammate Mariae ornatum. Ad Smart Rosary rectangulum cum scrinio Waveshare AMOLED 1.8 V2.",
    "service": "Si neque tu neque amici typographum tridimensionale habetis, in Google quaere «3D printing PETG delivery». Multae officinae partes domum mittunt. Mitte tres fasciculos STL vera magnitudine. Pete duo fila brevia et quaere num duobus coloribus imprimere possint.",
    "steps": [
      {
        "title": "Partes para",
        "body": "Fundum, operculum et fibulam separatim deprome vel totam tabulam 3MF. Ad axes para duo fila recta diametri 1,75 mm. Primum utere materia PETG, ore 0,4 mm et quattuor parietibus."
      },
      {
        "title": "Colores elige",
        "body": "Operculum et signum insertum eodem colore imprime. Utrumque corpus in loco suo relinque.",
        "alternative": "In Bambu Studio aperi Deckel.stl et elige Split → To parts. Signo alto 0,39 mm colorem album tribue. Potes etiam corpus et signum tamquam partes unius rei importare. Inspice colores duorum primorum stratorum."
      },
      {
        "title": "Partes dispone",
        "body": "Magnitudinem 100 % serva. Fundum planum pone, signum ad tabulam verte, foramen fibulae ad perpendiculum dirige. Strata sint 0,20 mm, sed in operculo ab altitudine 2,20 ad 2,40 mm sint 0,10 mm. Fulcra ad 2,30 mm desinant."
      },
      {
        "title": "Opus inspice",
        "body": "In imagine praevia pontem anticum 21 mm inspice. Si opus est, solum pontem fulci. Foramina libera relinque. Asperitates remove. Fila ad longitudines circiter 42 et 33 mm seca. Extrema leviter obliqua fac et proba num facile labantur."
      },
      {
        "title": "Cardinem compone",
        "body": "Operculum fundo vacuo impone. Duos anulos operculi inter tres fundi anulos insere. Axem 42 mm a latere per quinque anulos immitte. Operculum libere moveatur."
      },
      {
        "title": "Fibulam insere",
        "body": "Fibulam ante capsam horizontaliter tene, ansa foras, unco deorsum verso. Foramen 2,15 mm inter anulos operculi colloca. Axem 33 mm insere et fibulam super vectem deprime."
      },
      {
        "title": "Axes firma",
        "body": "Axes ita dispone ut utrimque circiter 1 mm emineat. Instrumento cuius calor temperari potest sola extrema comprime ut capita plana diametri circiter 2,7 mm fiant. Flamma aperta ne utaris. Paulum spatii relinque et exspecta dum capita frigescant.",
        "alternative": "Vel axem paulum extrahe, extremum quod eminet perpaulo glutine statim adhaerente illine et axem rursus insere. Axem solis anulis extremis fixis agglutina, a tergo anulis fundi, a fronte anulis operculi. Fibula et operculum libere moveantur."
      },
      {
        "title": "Capsam proba",
        "body": "Capsam vacuam saepius aperi ansa foras tracta. Instrumentum vitro sursum verso insere. Etiam cum charta microSD proba num operculum vitrum aut globulos premat. Post 24 horas iterum proba."
      }
    ]
  }
};
