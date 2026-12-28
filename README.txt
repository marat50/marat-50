МАРАТ • 50 ЖАС — FULL PROJECT

ПАПКАДАҒЫ ФАЙЛДАР
- index.html — сайт құрылымы
- style.css — толық дизайн, қою жасыл және алтын түстер, мобильді бейімдеу
- script.js — музыка, күнтізбе, таймер және Google Sheets формасы
- effects.js — анимациялар мен алтын бөлшектер
- ornament.svg — шақыру бетінің қазақы оюы
- Code.gs — Google Apps Script серверлік коды
- event.ics — күнтізбе файлы

МАҢЫЗДЫ: script.js ФАЙЛЫНДА RSVP_URL
1. Бұрын жұмыс істеп тұрған Google Apps Script Web App URL сілтемесін script.js ішіндегі
   PASTE_YOUR_EXISTING_APPS_SCRIPT_EXEC_URL_HERE орнына қойыңыз.
2. Сілтеменің соңында /exec болуы керек.
3. Code.gs ішіндегі SHEET_ID пайдаланушы берген кесте ID-сімен толтырылған.
4. Code.gs-ті Apps Script жобасына қойсаңыз, New version жасап қайта жариялаңыз.
   Бұрыннан жұмыс істеп тұрған Apps Script кодыңызды өзгертпесеңіз, бұл қадам қажет емес.

МУЗЫКА
Өзіңіздің рұқсатыңыз бар MP3 файлыңызды осы папкаға салып, атын music.mp3 деп қойыңыз.

ЖҮКТЕУ / ЖАРИЯЛАУ
- Жергілікті тест: папка ішінде терминал ашып, python3 -m http.server 8000 орындаңыз.
  Сосын http://localhost:8000 адресін ашыңыз.
- GitHub Pages: index.html, style.css, script.js, effects.js, ornament.svg,
  event.ics және music.mp3 файлдарын репозиторийдің root папкасына жүктеңіз.
- Google Sheets файлын public етпеңіз. Тек Apps Script Web App-қа Anyone рұқсатын беріңіз.

ЕСКЕРТУ
Қаріптер интернет арқылы жүктеледі. Google Sheets-тің нақты жұмысын тек өзіңіздің
Apps Script /exec сілтемеңізді енгізгеннен кейін тексеріңіз.
