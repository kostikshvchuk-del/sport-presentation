# THE ROOK — презентація про Леви Розмана (GothamChess)

Готова HTML-презентація у стилі «зелений термінал / програмування» про
**Леви Розмана** — американського міжнародного майстра, ютубера GothamChess
і його лютий мем **«AND HE SACRIFICES... THE ROOK!»**.

Всередині — 10 основних слайдів англійською, граматика **Past Simple /
Past Continuous / Past Perfect** та шість захованих чисел, які відкривають
секретний бонусний слайд (тизер другої презентації).

## Як запустити

1. Відкрий `index.html` подвійним кліком у Chrome / Firefox / Edge.
2. Інтернет не потрібен — усе працює локально.

Якщо браузер дивно реагує на `file://`, запусти локальний сервер:

```bash
cd sport-presentation
python3 -m http.server 4321
# далі відкрий http://127.0.0.1:4321
```

## Керування

| Дія | Клавіша |
| --- | --- |
| Наступний / попередній слайд | `→` / `←`, `Space`, `PageDown` / `PageUp` |
| Перший / останній слайд | `Home` / `End` |
| Повний екран | `F` |
| Закрити консоль | `Esc` |
| Телефон / планшет | свайп вліво-вправо |

Також працюють стрілки внизу, крапки-навігація та клік по крапках.

## Структура

1. Обкладинка `THE ROOK` із портретом Леви
2. Хто такий Леви Розман — біографія, титули, рейтинг
3. Origin story — від перших занять до International Master
4. Леві на Twitch і YouTube, кадр із PRO Chess League
5. **The Rook Goes Viral** — жарт «THE ROOK!» і кнопка його відтворення
6. **The Rook vs The World** — інтерактивна дошка з усією партією, кнопками жертви тури й мату
7. Чому мем працює — visual, repeatable, theatrical, remixable
8. Name the Tense — завдання на визначення минулих часів
9. Вердикт — чому Леви змінив шахи
10. Thank you + фінальний статус
11. **Секретний бонус** — пародія про Tomasz Panas і GTA VI

## Секретна механіка (6, 2, 5.7, 4, 2, 1)

На слайдах 2–7 заховані шість чисел: `6` · `2` · `5.7` · `4` · `2` · `1`.
Запам’ятай їх у порядку появи.

1. На слайді «Thank you» натисни **ACTIVATE CONSOLE**.
2. Введи `sudo password 6257421` і натисни **Enter** або **RUN COMMAND**.
   Також працює код із крапкою: `sudo password 625.7421`.
3. Правильна команда відкриє Part II з жартівливим профілем учителя
   англійської Tomasz Panas та його фото.

## Як редагувати

- **Текст слайдів** — `index.html`, кожен слайд це `<section class="slide">`.
- **Кольори** — на початку `css/style.css`, блок `:root`.
  Основні: `--green` (неон), `--cyan` (Past Continuous), `--amber` (Past Perfect).
- **Граматика** — класи `ps`, `pc`, `pp` фарбують дієслова; чипи `chip--ps`,
  `chip--pc`, `chip--pp` — підписи.
- **Анімації** — перехід між слайдами задають стилі `.slide-pixels`. Елементи з класом `rv` плавно з'являються.
- **Нові слайди** — скопіюй будь-який `<section class="slide">`; лічильник,
  прогрес і крапки порахуються автоматично.
- **Заховані числа** — редагуй текст у елементах `<span class="frag ...">`.
  Консоль збирає код із цих чисел у порядку слайдів.
- **Фото Леви** — збережені локально на слайдах 1, 2 і 4.
  - [Портрет 2023 року](https://commons.wikimedia.org/wiki/File:Levy_Rozman_portrait_2023.jpg), Σ (Sigma), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). На обкладинці показано кадрований вигляд.
  - [Портрет із Collision 2024](https://commons.wikimedia.org/wiki/File:Levy_Rozman_at_Collision_2024_(cropped).jpg), Piaras Ó Mídheach / Collision via Sportsfile, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Розмір файлу зменшено.
  - [Кадр із PRO Chess League 2019](https://commons.wikimedia.org/wiki/File:Alexandra_Botez_and_Levy_Rozman_commentating_Pro_Chess_League_in_2019.png), PRO Chess League, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Збережено у форматі JPEG.
- **Партія** — [підсумок Chess.com](https://www.chess.com/news/view/gothamchess-beats-the-world-recap), [запис ходів](https://www.attackingchess.com/how-the-world-lost-to-gothamchess-inside-the-largest-chess-match-ever-played/).

## Дрібні хитрощі

- `index.html#slide-5` — відкрити одразу 5-й слайд (зручно для репетиції).
- `index.html?flat=1` — вимкнути всі анімації (слабкий ноутбук / скріншоти).
- Секретний слайд не показується в навігації, доки не введено правильну команду.
- Після розблокування в HUD з'являється кнопка `PART II`, а на слайді
  «Thank you» — кнопка відкриття Part II.

## Файли

```
sport-presentation/
├── index.html
├── css/style.css
├── js/app.js
├── js/game.js
├── assets/levy-2023.jpg
├── assets/levy-rozman.jpg
├── assets/levy-botez-2019.jpg
├── pixlr-image-6b154e496dc78947295a3b96.png
└── README.md
```

Ніяких бібліотек, CDN і збірки — чистий HTML + CSS + JS.

## Факти, на яких побудована презентація

- Леви Розман народився 5 грудня 1995 року в Брукліні; мати — з Росії,
  батько — з України.
- Шахи почав грати у 5 років, перший турнір — у 7.
- У 2011 році (у 16) отримав титул National Master, у 2018 — International Master.
- Пік рейтингу FIDE — 2421, US Chess — 2520.
- Стріми на Twitch почав у травні 2018; під час пандемії та після
  «The Queen's Gambit» канал різко зріс; перший шаховий канал із 1 млрд переглядів.
- У листопаді 2025 року в матчі Chess.com «Levy Rozman vs The World»
  переміг понад 225 000 гравців і зробив жертву тури — той самий мем.
