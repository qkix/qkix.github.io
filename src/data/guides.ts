// The long part of each game page (27 Nov 2026): how to play, tips, how the game was made and a short FAQ, EN + PL.
// Written from the games themselves (rules, store texts, what the stats show) - keep it true when a game changes.
import type { Lang } from "./site";

export interface Guide {
  play: string[];             // how to play: paragraphs
  tips: string[];             // tips: one line each
  made: string[];             // behind the game: paragraphs
  faq: [string, string][];    // question, answer
}

export const GUIDES: Record<string, Record<Lang, Guide>> = {
  hoplow: {
    en: {
      play: [
        "Every level of Hoplow is a small meadow seen from above. Swipe up, down, left or right and the bunny runs in that direction until something stops it: a rock, a bush, a fence post or the edge of the field. It cannot stop halfway, so the whole puzzle is about where it will end up. Collect every carrot on the board, then the burrow opens and the bunny can dive in.",
        "Each of the six worlds adds one new idea and then plays with it for twenty levels. Mud stops the bunny dead in the middle of a run. In Foxwood a fox copies the way you go one step behind, so you have to lead it into a dead end. Moles pop up and become new walls, arrow stones turn the bunny when it runs over them, and tunnels carry it to the other side of a hedge.",
        "There is no timer and no lives. Undo takes back a move as often as you like, and a hint shows the next good move when you are stuck. Your score is the number of moves: finish at or under the level's best count and you earn the gold medal carrot.",
      ],
      tips: [
        "Look for the last carrot first: the hardest one usually decides the route for all the others.",
        "A carrot next to a rock is easy; a carrot in the open needs something to stop you on it – find that stopper.",
        "Mud is a brake, not an obstacle: use it to stop on a square that has nothing next to it.",
        "With the fox, think two moves ahead – the fox goes where you were, never where you are going.",
        "The daily puzzle is the same for everyone that day, so it is a good one to compare with friends.",
      ],
      made: [
        "Hoplow was the first puzzle game of the studio. Every level was checked by a solver that finds the shortest route, which is where the move count for the gold carrot comes from – no level is impossible and no level has a lucky shortcut the solver missed.",
        "All the art is drawn by small Python programs rather than by hand: the bunny, its 23 furs, the hats and scarves, the grass and the mushrooms that grow between levels. The music and sound effects are generated the same way. The game is made in the Godot engine and plays in portrait with one thumb.",
      ],
      faq: [
        ["Is Hoplow free?", "Yes. Hoplow is free on Google Play and in your browser. You can buy a cozy pack of extras or remove the banner, but every level is free."],
        ["Is it suitable for children?", "Yes. Hoplow is made for all ages, including children: it collects no gameplay statistics at all and shows only child-safe ads."],
        ["Can I play offline?", "Yes, every level and the daily puzzles work without a connection. Your progress is saved on the phone and, with Google Play Games, in the cloud."],
        ["How many levels are there?", "120 levels in six worlds, plus a new daily puzzle every day for two years."],
      ],
    },
    pl: {
      play: [
        "Każdy poziom Hoplow to mała łąka widziana z góry. Przesuń palcem w górę, w dół, w lewo albo w prawo, a królik pobiegnie w tę stronę, aż coś go zatrzyma: kamień, krzak, palik albo skraj pola. Nie zatrzyma się w połowie, więc cała zagadka polega na tym, gdzie się zatrzyma. Zbierz wszystkie marchewki z planszy, a wtedy otworzy się nora i królik będzie mógł do niej wskoczyć.",
        "Każdy z sześciu światów dodaje jeden nowy pomysł i bawi się nim przez dwadzieścia poziomów. Błoto zatrzymuje królika w pół biegu. W Lisim Lesie lis powtarza twoją drogę krok za tobą, więc trzeba go zaprowadzić w ślepy zaułek. Krety wyskakują i stają się nowymi ścianami, kamienie ze strzałką skręcają królika, a tunele przenoszą go na drugą stronę żywopłotu.",
        "Nie ma tu zegara ani żyć. Cofać możesz, ile chcesz, a podpowiedź pokaże następny dobry ruch, gdy utkniesz. Wynikiem jest liczba ruchów: skończ w najlepszej liczbie ruchów albo szybciej, a dostaniesz złotą marchewkę.",
      ],
      tips: [
        "Zacznij od ostatniej marchewki: ta najtrudniejsza zwykle wyznacza drogę do wszystkich pozostałych.",
        "Marchewka przy kamieniu jest łatwa; marchewka na otwartym polu potrzebuje czegoś, co cię na niej zatrzyma – znajdź to.",
        "Błoto to hamulec, a nie przeszkoda: użyj go, żeby stanąć na polu, obok którego nic nie ma.",
        "Przy lisie myśl dwa ruchy do przodu – lis idzie tam, gdzie byłeś, nie tam, dokąd idziesz.",
        "Zagadka dnia jest tego dnia taka sama dla wszystkich, więc dobrze się nią porównywać ze znajomymi.",
      ],
      made: [
        "Hoplow to pierwsza łamigłówka studia. Każdy poziom sprawdził program, który szuka najkrótszej drogi – stąd liczba ruchów na złotą marchewkę. Żaden poziom nie jest niemożliwy i żaden nie ma szczęśliwego skrótu, którego program by nie zauważył.",
        "Cała grafika jest rysowana przez małe programy w Pythonie, a nie ręcznie: królik, jego 23 futerka, czapki i szaliki, trawa i grzyby, które rosną między poziomami. Muzyka i dźwięki powstają tak samo. Gra jest zrobiona w silniku Godot i gra się w niej w pionie jednym kciukiem.",
      ],
      faq: [
        ["Czy Hoplow jest darmowe?", "Tak. Hoplow jest za darmo w Google Play i w przeglądarce. Możesz kupić przytulny pakiet dodatków albo usunąć baner, ale wszystkie poziomy są darmowe."],
        ["Czy gra jest dla dzieci?", "Tak. Hoplow jest dla wszystkich, także dla dzieci: nie zbiera żadnych statystyk z gry i pokazuje tylko reklamy bezpieczne dla dzieci."],
        ["Czy można grać offline?", "Tak, wszystkie poziomy i zagadki dnia działają bez internetu. Postęp zapisuje się w telefonie, a z Google Play Games także w chmurze."],
        ["Ile jest poziomów?", "120 poziomów w sześciu światach i nowa zagadka dnia każdego dnia przez dwa lata."],
      ],
    },
  },
  inchway: {
    en: {
      play: [
        "Inchway is a lane runner on a five-lane highway seen from above. Your car drives forward on its own; you steer by dragging the slider at the bottom of the screen, and the car follows it with a little weight and lean, like a real car. The further you get, the higher your score – and the traffic gets faster and denser as you go.",
        "The trick is that the road always tells you what is coming. Cars blink their indicators before they change lanes. A warning sign appears ahead of a breakdown or road works that will close a lane. A flashing beacon in the mirror means an ambulance, a police car or a fire engine is coming up from behind and you should move over. Forks split the road, tunnels go dark, and rain, snow and fog change how far you can see and how the car grips.",
        "Passing close to another car gives a near-miss combo and extra coins. Coins buy paints in the garage and upgrades in the workshop: better tyres, sharper steering, a coin magnet, a stronger engine and an airbag. You can also race a friend: share a code and they drive the exact same road against a ghost of your car.",
      ],
      tips: [
        "Watch the indicators, not the cars: in our own statistics 43% of crashes are into ordinary cars, usually ones that were already blinking.",
        "Keep to a middle lane when you can – it leaves two ways out instead of one.",
        "When the warning sign shows up, change lanes early; the queue behind a breakdown builds fast.",
        "In snow the car slides: steer earlier and in smaller moves.",
        "Tyres and steering in the workshop help more than the engine when you are learning.",
      ],
      made: [
        "Inchway is the first qkix game and the reference for everything that came after it: the slider steering, the fair ads (one banner and a video only when you ask for a second chance) and the cloud save all started here.",
        "Every vehicle, the road, the bridges and the four worlds – Classic, Winter, Desert and Neon City – are drawn by Python scripts, pixel by pixel, at 180×320. The traffic is not random noise: every car checks the lane it is moving into and will not rear-end the one in front, so a crash is always something you could have read on the road.",
      ],
      faq: [
        ["Is Inchway free?", "Yes. Inchway is free on Google Play and in your browser. Optional purchases remove the banner or add paints and worlds."],
        ["Do I have to watch ads?", "No. There is one small banner. A video plays only if you tap for a second chance or for double coins."],
        ["Can I play with a friend?", "Yes, with ghost races: after a run, share its code; your friend gets the same road and races your car."],
        ["Is my progress saved?", "Yes, on the phone, and in the cloud if you use Google Play Games. Your best runs also go to the leaderboard."],
      ],
    },
    pl: {
      play: [
        "Inchway to jazda po pięciopasmowej autostradzie widzianej z góry. Auto jedzie do przodu samo; kierujesz, przesuwając suwak na dole ekranu, a auto podąża za nim z lekkim opóźnieniem i przechyłem, jak prawdziwe. Im dalej dojedziesz, tym wyższy wynik – a ruch z czasem robi się szybszy i gęstszy.",
        "Cała sztuka w tym, że droga zawsze mówi, co się stanie. Auta włączają kierunkowskaz, zanim zmienią pas. Znak ostrzegawczy pojawia się przed awarią albo robotami drogowymi, które zamkną pas. Migający kogut w lusterku oznacza karetkę, policję albo straż, która nadjeżdża z tyłu – trzeba zjechać. Rozjazdy dzielą drogę, tunele robią się ciemne, a deszcz, śnieg i mgła zmieniają widoczność i przyczepność.",
        "Mijanie innego auta o włos daje combo i dodatkowe monety. Za monety kupujesz lakiery w garażu i ulepszenia w warsztacie: lepsze opony, czulszą kierownicę, magnes na monety, mocniejszy silnik i poduszkę powietrzną. Możesz też ścigać się ze znajomym: wyślij kod, a on przejedzie dokładnie tę samą trasę przeciw duchowi twojego auta.",
      ],
      tips: [
        "Patrz na kierunkowskazy, nie na auta: w naszych statystykach 43% wypadków to zwykłe auta, zwykle takie, które już migały.",
        "Trzymaj się środkowego pasa, kiedy się da – zostawia dwie drogi ucieczki zamiast jednej.",
        "Gdy pojawi się znak ostrzegawczy, zmień pas od razu; korek za awarią rośnie szybko.",
        "Na śniegu auto się ślizga: skręcaj wcześniej i mniejszymi ruchami.",
        "Na początek opony i kierownica w warsztacie pomagają bardziej niż silnik.",
      ],
      made: [
        "Inchway to pierwsza gra qkix i wzór dla wszystkich kolejnych: sterowanie suwakiem, uczciwe reklamy (jeden baner i film tylko wtedy, gdy sam poprosisz o drugą szansę) i zapis w chmurze zaczęły się właśnie tutaj.",
        "Każdy pojazd, droga, wiadukty i cztery światy – Klasyka, Zima, Pustynia i Neonowe Miasto – są rysowane skryptami w Pythonie, piksel po pikselu, w rozdzielczości 180×320. Ruch nie jest przypadkowy: każde auto sprawdza pas, na który zjeżdża, i nie najedzie na to przed sobą, więc wypadek to zawsze coś, co dało się wyczytać z drogi.",
      ],
      faq: [
        ["Czy Inchway jest darmowy?", "Tak. Inchway jest za darmo w Google Play i w przeglądarce. Płatne dodatki usuwają baner albo dodają lakiery i światy."],
        ["Czy muszę oglądać reklamy?", "Nie. Jest jeden mały baner. Film włącza się tylko wtedy, gdy sam wybierzesz drugą szansę albo podwójne monety."],
        ["Czy mogę grać ze znajomym?", "Tak, w wyścigach z duchem: po przejeździe wyślij kod, a znajomy dostanie tę samą trasę i ściga się z twoim autem."],
        ["Czy postęp się zapisuje?", "Tak, w telefonie, a z Google Play Games także w chmurze. Najlepsze przejazdy trafiają do rankingu."],
      ],
    },
  },
  "brick-tanks": {
    en: {
      play: [
        "Rubblers is a tank battle in a maze of bricks, played in portrait with one thumb. The stick under the map drives your tank; it fires on its own in the direction it faces. Enemy tanks come in from the top of the map in waves, and your bunker sits at the bottom. If an enemy shell hits the bunker, the stage is lost.",
        "Brick walls break under fire, so the map changes as you play: you can blast a shortcut, but so can they. Steel walls stop everything, trees hide you, water blocks tanks but not shells. Supply crates drop from the sky with an airstrike, a shield, steel walls round the bunker, an upgrade for your cannon, a freeze or an extra tank.",
        "The campaign has 40 stages in four chapters – classic, desert sandstorms, winter ice and night battles lit only by your headlights – and a huge boss every fifth stage. Each stage gives a bronze, silver or gold medal. Outside the campaign there is a daily map, daily missions and an endless mode.",
      ],
      tips: [
        "Don't leave the bunker open: a gap in the wall above it is the fastest way to lose a stage.",
        "Fast tanks are fragile; heavy tanks need several hits – deal with the fast ones first.",
        "Shoot the bricks in front of you before an enemy appears there, so you have room to dodge.",
        "Save the freeze crate for a crowded moment near the bunker.",
        "On ice the tank keeps sliding after you let go – start turning earlier.",
      ],
      made: [
        "Rubblers grew out of the studio's love for old top-down tank games, rebuilt for a phone held in one hand: the map sits above the thumb so the finger never covers the action, and the tank aims by itself so you only have to think about where to drive.",
        "As with every qkix game, all graphics – tanks, bricks, explosions, sand and snow – come from Python generators, and the sound effects are synthesised in code too. The 40 campaign stages are hand-designed and every one is played through by an automatic test before a release.",
      ],
      faq: [
        ["Is Rubblers free?", "Yes. It is free on Google Play. Optional purchases remove the banner or add paints for your tank."],
        ["Do I need an account?", "No. Just install and play; Google Play Games is optional for the leaderboard and cloud save."],
        ["Is there an endless mode?", "Yes, besides the 40-stage campaign there is an endless mode and a new daily map every day."],
        ["Are there forced ads?", "No. One small banner; a video only plays when you ask for it."],
      ],
    },
    pl: {
      play: [
        "Rubblers to bitwa czołgów w ceglanym labiryncie, w pionie i na jeden kciuk. Joystick pod mapą prowadzi czołg, który sam strzela w kierunku, w którym patrzy. Wrogie czołgi nadciągają falami z góry mapy, a twój bunkier stoi na dole. Jeśli wrogi pocisk trafi w bunkier, etap jest przegrany.",
        "Ceglane mury pękają pod ostrzałem, więc mapa zmienia się w trakcie gry: możesz przebić sobie skrót, ale wróg też. Stalowe ściany zatrzymują wszystko, krzaki cię ukrywają, a woda zatrzymuje czołgi, ale nie pociski. Z nieba spadają skrzynki: nalot, tarcza, stalowe mury wokół bunkra, ulepszenie działa, zamrożenie albo dodatkowy czołg.",
        "Kampania to 40 etapów w czterech rozdziałach – klasyka, burze piaskowe na pustyni, zimowy lód i nocne bitwy w świetle reflektorów – a co piąty etap czeka wielki boss. Każdy etap daje brązowy, srebrny albo złoty medal. Poza kampanią jest mapa dnia, misje dnia i tryb bez końca.",
      ],
      tips: [
        "Nie zostawiaj bunkra odkrytego: dziura w murze nad nim to najszybszy sposób na przegranie etapu.",
        "Szybkie czołgi są kruche, ciężkie potrzebują kilku trafień – najpierw zajmij się szybkimi.",
        "Rozbijaj cegły przed sobą, zanim pojawi się tam wróg, żeby mieć miejsce na unik.",
        "Zamrożenie zachowaj na chwilę, gdy przy bunkrze robi się tłoczno.",
        "Na lodzie czołg jeszcze sunie po puszczeniu joysticka – zaczynaj skręt wcześniej.",
      ],
      made: [
        "Rubblers wyrósł z sympatii do starych gier czołgowych widzianych z góry, przebudowanych na telefon trzymany w jednej ręce: mapa jest nad kciukiem, więc palec nigdy nie zasłania akcji, a czołg celuje sam, więc myślisz tylko o tym, dokąd jechać.",
        "Jak w każdej grze qkix, cała grafika – czołgi, cegły, wybuchy, piasek i śnieg – pochodzi z generatorów w Pythonie, a efekty dźwiękowe też są syntezowane w kodzie. 40 etapów kampanii jest projektowanych ręcznie i każdy przechodzi automatyczny test przed wydaniem.",
      ],
      faq: [
        ["Czy Rubblers jest darmowy?", "Tak, jest za darmo w Google Play. Płatne dodatki usuwają baner albo dodają lakiery do czołgu."],
        ["Czy potrzebuję konta?", "Nie. Instalujesz i grasz; Google Play Games jest opcjonalne – do rankingu i zapisu w chmurze."],
        ["Czy jest tryb bez końca?", "Tak, poza kampanią z 40 etapami jest tryb bez końca i codziennie nowa mapa dnia."],
        ["Czy są wymuszone reklamy?", "Nie. Jeden mały baner; film włącza się tylko na twoją prośbę."],
      ],
    },
  },
  gloomdeep: {
    en: {
      play: [
        "Gloomdeep is a sliding puzzle in a mine. Swipe and the dwarf slides in that direction until a wall, a boulder or a mine cart stops him. Collect every gem on the level and the shaft opens, taking you a few metres deeper. Your depth in metres is the measure of how far you have come.",
        "Every one of the six mines brings a new trick. Some rock can be broken with the pickaxe. Crumbling floors hold for one step and are gone when you come back. Mine carts roll when pushed and become walls where they stop. Lava burns, and steam vents puff on a rhythm. Deeper down, the Gloom copies your every move, and in the Black Deep there is no light at all except your headlamp.",
        "Each level has a shortest solution, found by a solver. Finish in that many moves and you earn the gold gem; a few more gives silver or bronze. Undo is unlimited and hints show the next move, so you are never stuck for long – but the gold gem asks you to really think.",
      ],
      tips: [
        "Before moving, find every square where the dwarf could stop – the gems not on those squares need a helper.",
        "Breaking a rock changes the map for the rest of the level; sometimes the rock is more useful as a wall.",
        "A crumbling floor is a one-way door: plan the route so you never need to cross it twice.",
        "With the Gloom, every move is two moves – check where it lands before you swipe.",
        "Replay finished levels with the lights out for a new challenge.",
      ],
      made: [
        "Gloomdeep began as a fork of Hoplow's puzzle engine and became its darker, harder sibling. The rules were rebuilt for the mine, and all 120 levels were made with a generator and then checked by a solver, so every level has a known best route.",
        "The art and sound are made by code: the mine walls, the gems, the dwarf's beards and helmets, and a soundtrack that grows darker the deeper you go. HOW TO PLAY uses tiny boards that play themselves, so each trick is shown rather than explained in a wall of text.",
      ],
      faq: [
        ["Is Gloomdeep free?", "Yes, free on Google Play. Optional purchases remove the banner or add a forge pack of extra colours for your dwarf."],
        ["Is it hard?", "It starts gentle and gets properly tricky. Hints and unlimited undo are always there, so you can always finish a level; the gold gem is the hard part."],
        ["Can I play offline?", "Yes, all levels and the daily puzzle work without a connection."],
        ["Is there a daily puzzle?", "Yes, a daily puzzle that adapts to how far you have got, with a month calendar to catch up on missed days."],
      ],
    },
    pl: {
      play: [
        "Gloomdeep to przesuwana łamigłówka w kopalni. Przesuń palcem, a krasnolud sunie w tę stronę, aż zatrzyma go ściana, głaz albo wagonik. Zbierz wszystkie klejnoty na poziomie, a otworzy się szyb, który zabierze cię kilka metrów głębiej. Głębokość w metrach pokazuje, jak daleko zaszedłeś.",
        "Każda z sześciu kopalni przynosi nową sztuczkę. Niektóre skały da się rozbić kilofem. Zapadająca się podłoga wytrzyma jeden krok i zniknie, gdy wrócisz. Wagoniki toczą się po pchnięciu i stają się ścianą tam, gdzie się zatrzymają. Lawa parzy, a gorące wyziewy buchają w rytmie. Głębiej Mrok powtarza każdy twój ruch, a w Czarnej Głębi nie ma żadnego światła poza lampą na hełmie.",
        "Każdy poziom ma najkrótsze rozwiązanie, znalezione przez program. Skończ w tylu ruchach, a dostaniesz złoty klejnot; kilka ruchów więcej daje srebro albo brąz. Cofanie jest bez limitu, a podpowiedź pokazuje następny ruch, więc nie utkniesz na długo – ale złoty klejnot wymaga prawdziwego myślenia.",
      ],
      tips: [
        "Zanim ruszysz, znajdź wszystkie pola, na których krasnolud może się zatrzymać – klejnoty poza nimi potrzebują pomocy.",
        "Rozbita skała zmienia mapę do końca poziomu; czasem skała bardziej przydaje się jako ściana.",
        "Zapadająca się podłoga to drzwi w jedną stronę: zaplanuj drogę tak, żeby nie przechodzić po niej dwa razy.",
        "Przy Mroku każdy ruch to dwa ruchy – sprawdź, gdzie wyląduje, zanim przesuniesz palcem.",
        "Przejdź ukończone poziomy jeszcze raz przy zgaszonym świetle – to nowe wyzwanie.",
      ],
      made: [
        "Gloomdeep powstał z silnika łamigłówek Hoplow i stał się jego mroczniejszym, trudniejszym rodzeństwem. Zasady przebudowaliśmy pod kopalnię, a wszystkie 120 poziomów powstało w generatorze i zostało sprawdzonych przez program, więc każdy ma znaną najlepszą drogę.",
        "Grafika i dźwięk powstają w kodzie: ściany kopalni, klejnoty, brody i hełmy krasnoluda oraz muzyka, która ciemnieje z każdym metrem. JAK GRAĆ używa małych plansz, które grają same, więc każda sztuczka jest pokazana, a nie opisana ścianą tekstu.",
      ],
      faq: [
        ["Czy Gloomdeep jest darmowy?", "Tak, za darmo w Google Play. Płatne dodatki usuwają baner albo dodają pakiet kuźni z nowymi kolorami dla krasnoluda."],
        ["Czy jest trudny?", "Zaczyna się łagodnie i robi się naprawdę podchwytliwy. Podpowiedzi i cofanie bez limitu są zawsze pod ręką, więc każdy poziom da się skończyć; trudny jest złoty klejnot."],
        ["Czy można grać offline?", "Tak, wszystkie poziomy i zagadka dnia działają bez internetu."],
        ["Czy jest zagadka dnia?", "Tak, zagadka dnia dopasowana do twoich postępów i kalendarz miesiąca, żeby nadrobić opuszczone dni."],
      ],
    },
  },
  crosswoven: {
    en: {
      play: [
        "Crosswoven is picture logic – the kind of puzzle also known as nonograms or griddlers – dressed as cross-stitch. Beside every row and above every column there are numbers. Each number is a run of stitched squares in that line, in that order, with at least one empty square between runs. From those numbers alone you work out which squares are stitched and which stay empty.",
        "Tap a square to stitch it, or drag along a line to fill several at once. A switch at the bottom flips between stitch and X, the mark for a square you know is empty. Numbers grey out when their run is complete, and a finished line gets its crosses automatically. Big 20×20 patterns can be zoomed and moved around.",
        "When the last square is right, the grid is stitched in colour, thread by thread, into a little picture on linen, and the patch is sewn into your patchwork sampler. You have three to five hearts per patch: a wrong stitch costs one. Hints show a square you can be sure of and explain why.",
      ],
      tips: [
        "Start with the biggest numbers: in a 10-square line, a run of 8 must cover the 6 squares in the middle, wherever it starts.",
        "A line whose numbers plus gaps add up to its length has only one answer – fill it at once.",
        "Mark empty squares with X; they are as useful as stitches for solving the crossing lines.",
        "Work line by line and come back: every new square can unlock a crossing row or column.",
        "Guessing costs hearts – if no line moves, try the hint; it shows the reasoning, not only the answer.",
      ],
      made: [
        "Crosswoven came from wanting a logic puzzle that feels calm to finish. The cross-stitch reveal at the end turns a solved grid into something you would want to keep, and the sampler collects them like a real sewing project.",
        "Every pattern is checked by a solver to have exactly one solution that can be reached by logic, with no guessing. The sewing table, the hoop, the spools of thread and the sleeping ginger cat are all generated with Python, like the rest of the studio's art.",
      ],
      faq: [
        ["Is Crosswoven free?", "Yes, it is free on Google Play. One optional purchase removes the banner."],
        ["What are nonograms?", "Grid puzzles where numbers beside rows and columns tell you how many squares in a row are filled; solving them reveals a picture. Crosswoven shows that picture as cross-stitch."],
        ["Is there a time limit?", "No. Your best time is kept, but nothing hurries you."],
        ["Can I play offline?", "Yes, every pattern can be played without a connection."],
      ],
    },
    pl: {
      play: [
        "Crosswoven to obrazki logiczne – łamigłówki znane też jako nonogramy – w stroju haftu krzyżykowego. Obok każdego wiersza i nad każdą kolumną są liczby. Każda liczba to ciąg wyszytych kratek w tej linii, w tej kolejności, z co najmniej jedną pustą kratką między ciągami. Tylko z tych liczb ustalasz, które kratki są wyszyte, a które zostają puste.",
        "Stuknij kratkę, żeby ją wyszyć, albo przeciągnij po linii, żeby wypełnić kilka naraz. Przełącznik na dole zmienia krzyżyk na X – znak kratki, o której wiesz, że jest pusta. Liczby szarzeją, gdy ich ciąg jest gotowy, a skończona linia sama dostaje swoje X. Duże wzory 20×20 można powiększać i przesuwać.",
        "Gdy ostatnia kratka jest dobra, siatka wyszywa się w kolorze, nitka po nitce, w mały obrazek na lnie, a łatka trafia do twojego wzornika. Na każdą łatkę masz od trzech do pięciu serc: zły krzyżyk kosztuje jedno. Podpowiedź pokazuje kratkę, której można być pewnym, i wyjaśnia dlaczego.",
      ],
      tips: [
        "Zacznij od największych liczb: w linii z 10 kratek ciąg 8 musi pokryć 6 środkowych kratek, gdziekolwiek się zaczyna.",
        "Linia, w której liczby i odstępy sumują się do jej długości, ma tylko jedno rozwiązanie – wypełnij ją od razu.",
        "Zaznaczaj puste kratki X; przydają się tak samo jak krzyżyki przy liniach, które się krzyżują.",
        "Idź linia po linii i wracaj: każda nowa kratka może odblokować wiersz albo kolumnę.",
        "Zgadywanie kosztuje serca – jeśli żadna linia nie rusza, weź podpowiedź; pokazuje rozumowanie, nie tylko odpowiedź.",
      ],
      made: [
        "Crosswoven wziął się z chęci zrobienia łamigłówki logicznej, którą spokojnie się kończy. Wyszywanie na końcu zamienia rozwiązaną siatkę w coś, co chce się zachować, a wzornik zbiera łatki jak prawdziwa robótka.",
        "Każdy wzór sprawdza program: ma dokładnie jedno rozwiązanie, do którego da się dojść logiką, bez zgadywania. Stół do szycia, tamborek, szpulki nici i śpiący rudy kot są generowane w Pythonie, jak cała grafika studia.",
      ],
      faq: [
        ["Czy Crosswoven jest darmowy?", "Tak, jest za darmo w Google Play. Jeden płatny dodatek usuwa baner."],
        ["Co to są nonogramy?", "Łamigłówki na siatce, w których liczby przy wierszach i kolumnach mówią, ile kratek pod rząd jest zamalowanych; rozwiązanie odsłania obrazek. W Crosswoven ten obrazek jest haftem krzyżykowym."],
        ["Czy jest limit czasu?", "Nie. Najlepszy czas się zapisuje, ale nic cię nie pogania."],
        ["Czy można grać offline?", "Tak, każdy wzór działa bez internetu."],
      ],
    },
  },
  layerfall: {
    en: {
      play: [
        "Layerfall is a falling-block puzzle in three dimensions. You look straight down into a deep well, and pieces made of small cubes fall into it one at a time. Swipe to move the falling piece across the well; tap one of three pills to turn it around one of three axes. Every pill shows a small picture of your own piece turning, so you always know what a turn will do. Hold a pill to preview the turn in the well before you commit; tap DROP to let the piece fall at once.",
        "When a whole layer of the well is filled, it clears and everything above it sinks. Clearing two or four layers at once scores far more than one at a time. The pieces fall faster as your level rises, and the colours of the settled layers show how deep the stack is.",
        "There are four pits. FLAT is 5×5 with flat pieces, the best place to start. 3D is 5×5 and twelve layers deep with twisted pieces. WIDE is 7×7 with room to plan. CHAOS is 6×6 with big pieces, a faster start and a floor that rises every ten pieces. A DAILY WELL gives everyone the same pit and the same pieces each day.",
      ],
      tips: [
        "Start in FLAT with CALM START: the pace only rises with the layers you clear, not with time.",
        "Keep the stack flat; a single tall tower in the middle is harder to clear than an even, low stack.",
        "Hold a pill before you tap it – the preview shows exactly where the piece ends up.",
        "Leave one corner column open and wait for a long piece to fill several layers at once.",
        "In CHAOS, clear early: the rising floor eats your space every ten pieces.",
      ],
      made: [
        "The hard part of a 3D falling-block game on a phone is turning pieces with one thumb. Layerfall solves it with pills that each show your current piece turning, in 3D, on a loop – the studio tried several control schemes with testers before settling on this one.",
        "After the first testers found the early fall too fast, CALM START became the default: two seconds per layer, with the pace rising only from cleared layers. The neon well, the glass pieces and the 12 achievement icons are drawn by Python scripts, and the music adds drums and a lead as your level rises.",
      ],
      faq: [
        ["Is Layerfall free?", "Yes. It is free; optional purchases remove the banner or add a pack of block skins. It is in testing on Google Play now – join the test from this page."],
        ["Is it hard to control?", "No. Moving is a swipe, turning is a tap on a pill that shows the turn first. A short tutorial teaches it in four pieces."],
        ["Is there a leaderboard?", "Yes, a world ranking and 12 achievements through Google Play Games, plus a medal for every pit."],
        ["Does it need an account?", "No. Google Play Games is optional, for the ranking and cloud save."],
      ],
    },
    pl: {
      play: [
        "Layerfall to łamigłówka ze spadającymi klockami w trzech wymiarach. Patrzysz prosto w głąb studni, a klocki zbudowane z małych sześcianów spadają do niej pojedynczo. Przesuwaj palcem, żeby przenosić spadający klocek; stuknij jedną z trzech pigułek, żeby obrócić go wokół jednej z trzech osi. Każda pigułka pokazuje obrazek twojego klocka w trakcie obrotu, więc zawsze wiesz, co się stanie. Przytrzymaj pigułkę, żeby zobaczyć obrót w studni przed jego wykonaniem; stuknij ZRZUĆ, żeby klocek spadł od razu.",
        "Gdy cała warstwa studni jest pełna, znika, a wszystko nad nią opada. Dwie albo cztery warstwy naraz dają dużo więcej punktów niż jedna. Klocki spadają szybciej, gdy rośnie poziom, a kolory ułożonych warstw pokazują, jak wysoki jest stos.",
        "Są cztery studnie. PŁASKA 5×5 z płaskimi klockami – najlepsza na początek. 3D 5×5 i dwanaście warstw w głąb z pokręconymi klockami. SZEROKA 7×7 z miejscem na planowanie. CHAOS 6×6 z dużymi klockami, szybszym startem i dnem, które podnosi się co dziesięć klocków. SZYB DNIA daje wszystkim tego dnia tę samą studnię i te same klocki.",
      ],
      tips: [
        "Zacznij w PŁASKIEJ ze SPOKOJNYM STARTEM: tempo rośnie tylko od zbitych warstw, a nie od czasu.",
        "Trzymaj stos płasko; jedna wysoka wieża na środku jest trudniejsza do zbicia niż równy, niski stos.",
        "Przytrzymaj pigułkę, zanim ją stukniesz – podgląd pokazuje dokładnie, gdzie skończy klocek.",
        "Zostaw wolną kolumnę w rogu i poczekaj na długi klocek, który wypełni kilka warstw naraz.",
        "W CHAOSIE zbijaj wcześnie: rosnące dno co dziesięć klocków zjada ci miejsce.",
      ],
      made: [
        "Najtrudniejsze w grze 3D ze spadającymi klockami na telefonie jest obracanie jednym kciukiem. Layerfall rozwiązuje to pigułkami, z których każda pokazuje obrót twojego aktualnego klocka, w 3D, w pętli – zanim wybraliśmy ten pomysł, testerzy sprawdzili kilka innych sterowań.",
        "Gdy pierwsi testerzy uznali, że na początku klocki spadają za szybko, SPOKOJNY START stał się domyślny: dwie sekundy na warstwę, a tempo rośnie tylko od zbitych warstw. Neonowa studnia, szklane klocki i 12 ikon osiągnięć są rysowane skryptami w Pythonie, a muzyka dokłada perkusję i melodię, gdy rośnie poziom.",
      ],
      faq: [
        ["Czy Layerfall jest darmowy?", "Tak. Jest za darmo; płatne dodatki usuwają baner albo dodają pakiet wyglądów klocków. Teraz jest w testach w Google Play – dołącz do testu z tej strony."],
        ["Czy trudno się steruje?", "Nie. Ruch to przesunięcie palcem, obrót to stuknięcie pigułki, która najpierw pokazuje obrót. Krótki samouczek uczy tego na czterech klockach."],
        ["Czy jest ranking?", "Tak, światowy ranking i 12 osiągnięć w Google Play Games, a do tego medal w każdej studni."],
        ["Czy potrzebuję konta?", "Nie. Google Play Games jest opcjonalne – do rankingu i zapisu w chmurze."],
      ],
    },
  },
  windlayers: {
    en: {
      play: [
        "In Windlayers you fly the mail in a hot-air balloon. A balloon cannot steer – it goes where the wind blows – but the wind blows a different way at every height. Arrows on the side of the screen show the layers: climb into the one that carries you towards the houses, sink into the one that brings you back.",
        "Hold anywhere to fire the burner and rise; pull down to let air out and sink. Over a house with a red flag, drop a letter: the lower you fly, the more stamps it earns, and a drop down the chimney counts double. Missed a house? Fly low over the letter and pick it up again. When the mail is out, land softly on the yellow field before the gas runs out – touch down too fast and the basket is wrecked.",
        "Every flight has a new map, and TODAY'S FLIGHT gives everyone the same map each day. Halfway through, a weather front can sweep across and turn the winds around, so the plan you started with may not be the one you finish with.",
      ],
      tips: [
        "Change height early: the balloon is slow to climb and slower to stop climbing.",
        "Watch the arrows when the front arrives – the layer that brought you here may now push you away.",
        "Drop letters low for more stamps, but leave yourself room to climb over trees and the church spire.",
        "Save gas for the landing: the last approach to the field often needs a long, gentle burn.",
        "Out of gas in the air is a glide, not a crash – you can still land if you planned your height.",
      ],
      made: [
        "Windlayers started as a one-day prototype about a balloon courier and grew into a full game. The wind is a set of layers with sloping edges, speed-up over hills and a thermal over the ploughed field, so the same map flies differently every time you change your height.",
        "Mountains, clouds, firs, villages and the balloon are drawn by Python programs, with the seasons and times of day as different palettes and weather on the same scenery. The music is calm on purpose: it is a game to fly slowly, not to rush.",
      ],
      faq: [
        ["Is Windlayers free?", "Yes, it is free on Google Play. Optional purchases remove the banner or add a style pack of envelopes, baskets and scarves."],
        ["Is it hard to control?", "One thumb: hold to rise, pull down to sink. The skill is in reading the wind, not in the buttons."],
        ["Can I play offline?", "Yes, every flight and TODAY'S FLIGHT work without a connection."],
        ["Is there a daily challenge?", "Yes, TODAY'S FLIGHT: one map a day, the same for every player."],
      ],
    },
    pl: {
      play: [
        "W Windlayers rozwozisz pocztę balonem. Balon nie ma steru – leci tam, gdzie wieje wiatr – ale na każdej wysokości wiatr wieje w inną stronę. Strzałki z boku ekranu pokazują warstwy: wznieś się do tej, która niesie cię do domów, opadnij do tej, która przyniesie cię z powrotem.",
        "Przytrzymaj palec w dowolnym miejscu, żeby odpalić palnik i się wznieść; pociągnij w dół, żeby wypuścić powietrze i opaść. Nad domem z czerwoną flagą zrzuć list: im niżej lecisz, tym więcej znaczków, a list do komina liczy się podwójnie. Nie trafiłeś? Przeleć nisko nad listem i podnieś go jeszcze raz. Gdy poczta jest rozwieziona, wyląduj miękko na żółtym polu, zanim skończy się gaz – zbyt szybkie lądowanie rozbija kosz.",
        "Każdy lot ma nową mapę, a LOT DNIA daje wszystkim tego dnia tę samą mapę. W połowie lotu może przejść front i odwrócić wiatry, więc plan z początku nie zawsze jest planem na koniec.",
      ],
      tips: [
        "Zmieniaj wysokość wcześnie: balon wolno się wznosi, a jeszcze wolniej przestaje się wznosić.",
        "Gdy nadchodzi front, patrz na strzałki – warstwa, która cię tu przyniosła, może teraz cię odpychać.",
        "Zrzucaj listy nisko dla znaczków, ale zostaw miejsce na wzniesienie nad drzewami i wieżą kościoła.",
        "Zostaw gaz na lądowanie: ostatnie podejście do pola często wymaga długiego, łagodnego grzania.",
        "Brak gazu w powietrzu to szybowanie, a nie katastrofa – jeśli zaplanowałeś wysokość, wciąż wylądujesz.",
      ],
      made: [
        "Windlayers zaczęło się jako jednodniowy prototyp o balonowym listonoszu i wyrosło na pełną grę. Wiatr to warstwy o pochyłych krawędziach, z przyspieszeniem nad wzgórzami i kominem termicznym nad zaoranym polem, więc ta sama mapa leci się inaczej przy każdej zmianie wysokości.",
        "Góry, chmury, jodły, wioski i balon są rysowane programami w Pythonie, a pory roku i pory dnia to różne palety i pogoda na tej samej scenerii. Muzyka jest spokojna celowo: to gra do powolnego latania, nie do pośpiechu.",
      ],
      faq: [
        ["Czy Windlayers jest darmowe?", "Tak, jest za darmo w Google Play. Płatne dodatki usuwają baner albo dodają pakiet stylów: powłoki, kosze i szaliki."],
        ["Czy trudno się steruje?", "Jeden kciuk: przytrzymaj, żeby się wznieść, pociągnij w dół, żeby opaść. Cała sztuka to czytanie wiatru, nie przyciski."],
        ["Czy można grać offline?", "Tak, każdy lot i LOT DNIA działają bez internetu."],
        ["Czy jest wyzwanie dnia?", "Tak, LOT DNIA: jedna mapa dziennie, taka sama dla wszystkich graczy."],
      ],
    },
  },
};
