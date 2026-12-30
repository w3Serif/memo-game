# What’s under the card?

A single-player memory and attention trainer. Remember the pictures on the cards, follow the
cards as they swap places, and recall what lies under each one.

The game trains short-term memory, spatial thinking and observation. It works like a piece of gym
equipment: a few minutes every day do more than one long session once a week.

## How to play

1. Remember what’s on each card and where it lies.
2. Press “Start”: the cards turn face down.
3. Press “Shuffle” and follow where each card goes: one press swaps two cards.
4. Press “Stop” and choose what’s under each card. If you stopped earlier than you meant to,
   “Continue” takes you back to shuffling, and the answers you already chose are kept. With automatic
   shuffling there is no “Continue”.
5. Press “Check”: the cards turn over and you see your points. Points are your personal benchmark:
   the more cards and shuffles and the higher the difficulty, the more points you get for correct
   answers. Your training progress is in “Statistics”.

Before a game, “Refresh cards” changes the pictures on the cards. During a game, it ends the game
and deals new cards; that game doesn’t go into your statistics.

The illustrated rules open on their own the first time you play; after that, use the “About”
button in the header. The same window shows the app info.

## Where to play

### On a phone, as an app

Open the link to the game in your browser and add it to the home screen:

- **Android, Chrome:** menu ⋮ → “Add to Home screen” or “Install app”.
- **iPhone and iPad, Safari:** the “Share” button → “Add to Home Screen”.

An icon with a top hat appears on the home screen. The game opens without the address bar and works
offline. When a new version comes out, the game downloads it on its own the next time you launch it
online and shows it from the launch after that. To get it right away, open “Settings” and press
“Check version” at the top, then “Restart”.

### On a computer

- **Via the link** in Chrome, Edge or another browser. Chrome and Edge also offer to install the
  game as an app: look for the install icon in the address bar.
- **Offline:** download the game folder and double-click `index.html`.
- **As a single file:** if someone sent you `memo-game.html`, just open it in a browser; everything
  it needs is inside.

### Where your results are kept

Statistics and settings are stored only in the browser on this device and are never sent anywhere.
You can delete your statistics at any time: “Statistics” → “Clear statistics”. If you clear the site’s data or
open the game in another browser, the statistics start from scratch. On iPhone, the game added to
the home screen keeps its own statistics, separate from Safari. If a new version deletes the statistics
(as the switch to the new points did), a window appears before the update: you can update right away
or keep the current version and update later via “Settings” → “Check version”.

## Settings

The “Settings” button in the header, or the `I` key.

| Setting | What it does |
| --- | --- |
| Number of cards | From 3 to 12, 4 by default. More cards means more to keep in mind |
| Picture type on cards | Objects, colors or faces. Colors: nine colored circles; with more than 9 cards, outlines of the same colors are added. Faces: 24 people of different gender, age and ethnicity, labeled with a name |
| Card names | On by default. Turn off to keep only the pictures; a wrong answer then shows “Your pick:” and the picture |
| Difficulty | A slider: Normal (default), Hard, Expert. **Normal**: the choice window shows two extra options. **Hard**: more extra options, 6 pictures in the window in total for 3 cards, 9 for 4–6, 12 for 7–9, 15 for 10–12. In the “Objects” set they look like the cards on the table (a silver and a gold medal) or sound like them (a bat and a baseball bat). **Expert**, “Objects” set only: like Hard, but at least 70% of the cards on the board have look-alikes, and the rest are objects similar to them; look-alikes never lie on the board together. Above Normal, card names are turned off. Points: Hard ×1.23 in “Objects”, ×1.2 in “Colors” and “Faces”; Expert ×1.47. Asterisks mark the difficulty next to the slider, under the board and in the statistics: * Hard, ** Expert. The extra options change from the next game. Expert on “Colors” or “Faces” switches the set to “Objects”, and “Colors” or “Faces” on Expert lower the difficulty to Hard; both ask for confirmation |
| Shuffle order | “In order”: neighbors around a ring swap, predictably; “Random”: any two cards; “By hand”: you drag the cards yourself |
| Automatic shuffling | The cards swap on their own, at random, at the chosen interval: from 1 to 20 seconds. There are no pauses: opening a window or leaving the app during shuffling starts the round over with the same cards |
| Theme | Light or dark. Until you pick one, it follows your system |
| Card back color and pattern | Five colors, with a lattice or plain; a matter of taste. Graphite and plain by default |
| Pop-up tips | On by default. Turn off to get neither break reminders nor difficulty tips after a game. The tip in “Statistics” stays |
| In-game hints | On by default: the text under the cards says what to do at each stage. Turn off to keep only the counter line and get bigger cards |

The card names, the difficulty, the theme, the card back, pop-up tips and the language (switch in the header) change right away and don’t
restart the game. Changing other settings during a game asks for confirmation first.

### Points

Points are the share of correct answers multiplied by the memory load: how many cards and shuffles you
have to keep in mind (after Miller’s law, 7 ± 2). A card is one unit of load, a shuffle is part of a
unit, and the more cards, the bigger that part: 0.25 with 4 cards, 0.5 with 6, 0.85 with 8, 1.3
with 10, 1.85 with 12. The first shuffles count for less and the most when the load nears the memory
limit; after that each next one adds less and less, but growth never stops. Random order and a
shorter interval are worth more, “By hand” is worth less: your own moves are easier to remember; Hard
and Expert difficulty are worth more. A game without a single mistake gets a bonus of up to ×1.25 —
the higher the load, the bigger it is — and a game without shuffles earns no points.

In “By hand” mode you can’t pile up points by swapping the same two cards back and forth: on the third
such swap in a row the game warns you, and if you do it again the game won’t count in your statistics —
the line under the board turns orange. You can still finish the game.

### Statistics

The “Statistics” button or the `A` key. Statistics is split into card set tabs — “Objects”, “Faces”
and “Colors”: sets are never mixed, each has its own tiles, chart, table and filters, and the tip is
shown only for “Objects”. It opens on the tab of the set you play. Tiles “Best score”, “Average score” (games with shuffles and their count; the “?” explains the formula), “Overall accuracy” (all
games with shuffles) and “Current accuracy” (the last 7 games in 2 days with the current settings — the
tip relies on it; the “?” next to it explains which settings count), a chart of points, a table of games and a difficulty tip.
Sort the table by tapping a column header. The “Filters” button opens a panel where you keep only the
games you need: sliders for the number of cards, shuffles, points, correct answers, accuracy and time,
checkboxes for mode, card names and difficulty, and dates. After “Apply” the table and the chart show only those games, and a dot appears on the
filter icon. The gear “Customize table” opens “Table columns”, where you can hide columns and reorder
them with the arrows. Games with 0 or 1
correct answers are grayed out; games above Normal difficulty have gray asterisks after the mode: * Hard, ** Expert. The “Accuracy” column shows the share of correct answers in percent. The “Time” column shows how long the shuffling lasted, from “Start” to your answer;
it stops while you answer, while a window is open and while the app is in the background.

### Tips

Tips are given only for the “Objects” set. They rely on your results. The game draws conclusions about accuracy only from at least 7 games
with the same settings in the last 2 days: with fewer, they would be random, and older games don’t
reflect your current form. If there are too few recent games, the tip asks you to play again. Settings
here mean the number of cards, the shuffle mode with its interval, card names and the difficulty.

- **After a game,** a tip may appear at the bottom of the board (a break reminder after any game,
  the others after a game with “Objects”). Close it with the cross, the `Esc`
  key or a new game. There are three such tips:
  - **break:** after 30 minutes of play without pauses. A pause of 5 minutes or more (between
    games, or with the app minimized) resets the count;
  - **too easy:** your last 7 games averaged 85% correct or more. The tip suggests making one
    setting harder;
  - **too hard:** below 60% correct, and accuracy is falling: your last 7 games with these settings
    are noticeably worse than the 7 games before them (the first 7 while you have fewer than 14).
    The tip suggests a step back.

  The break reminder appears whenever it’s due. “Too easy” and “too hard” appear at most once every
  7 games, whatever settings you play with. The “Try it” button applies the suggested setting right
  away and deals a new game; “Later” closes the tip. You can turn these tips off
  in the settings: “Pop-up tips”.
- **On the “Objects” tab of “Statistics”** there is always one tip. Besides “too easy” and “too hard”, it can tell you:
  - to spread practice over days, if all your games in two weeks fell on 1–2 days;
  - whether your accuracy is higher in the morning or in the evening;
  - whether you make more mistakes with card names or without them;
  - whether your accuracy is growing or dropping, from the 8th game in 2 days with these settings;
  - where your accuracy is within the 60–85% range;
  - that accuracy is below 60% but not falling yet: the tip will suggest a step back if it drops
    noticeably.

  Card names affect difficulty differently for everyone. That’s why the tip judges
  them only by your own statistics.

## How to practice so it pays off

These are suggestions, not a medical method.

- **Every day: at least 5–10 minutes, ideally 30.** Regularity matters more than length: practice
  spread over days is remembered better than practice in one go. After 30 minutes without pauses,
  take a break.
- **Play at the edge of your ability.** Learning is fastest when about 15% of answers are mistakes.
  If your last 7 games with the same settings averaged 85% correct or more, it’s time to make it
  harder. If it’s below 60% and keeps falling, take a step back and make the task easier for
  yourself. Pay attention to the tips in the statistics.
- **Change one setting at a time.** That way you’ll see exactly where your problems are.
- **Don’t stay on one set of settings.** Once you get used to one mode, your brain starts solving a
  task it already knows. Raise the difficulty along different axes, taking turns:
  - **cards:** 4 → 6 → 8 → 10 → 12;
  - **shuffles:** 3–5 swaps → 10 → 15 and more;
  - **order:** “In order” → “Random”;
  - **pace:** automatic shuffling with an interval of 5 s → 3 s → 2 s → 1 s.
- **Alternate the axes by day.** For example: on Monday and Thursday, more cards; on Tuesday and
  Friday, more shuffles with your usual number of cards; on Wednesday and Saturday, automatic
  shuffling with a short interval; on Sunday, an easy day: “By hand” or “In order” with fewer
  cards.
- **Set goals and track your progress.** Points reflect overall difficulty, while progress in a
  particular game mode is easier to track with the same settings.
- **Practice at your own time of day.** Many people remember better at a certain time. The tip in
  the statistics shows whether your accuracy is higher in the morning or in the evening.

### Methodological sources

- Learning is fastest when about 15% of answers are mistakes: Wilson et al.,
  [The Eighty Five Percent Rule for optimal learning](https://doi.org/10.1038/s41467-019-12552-4),
  Nature Communications, 2019.
- Practice spread over days is remembered better than practice in one go: Cepeda et al.,
  [Distributed practice in verbal recall tasks](https://doi.org/10.1037/0033-2909.132.3.354),
  Psychological Bulletin, 2006.
- Memory works better at your own time of day: May, Hasher, Stoltzfus,
  [Optimal time of day and the magnitude of age differences in memory](https://www.scilit.com/publications/23302e6394ddd96285181233cbc76b16),
  Psychological Science, 1993.
- Attention drops during long work, and a break restores it: Schumann et al.,
  [Restoration of attention by rest in a multitasking world](https://doi.org/10.3389/fpsyg.2022.867978),
  Frontiers in Psychology, 2022.
- What you say aloud stands out from the rest and is remembered better: MacLeod et al.,
  [The production effect: Delineation of a phenomenon](https://doi.org/10.1037/a0018785),
  Journal of Experimental Psychology: Learning, Memory, and Cognition, 2010.

What the numbers in the tips mean:

- **85% correct** comes from Wilson et al.: learning is fastest when about 15% of answers are
  mistakes. If your recent games with the same settings averaged 85% correct or more, the tip
  suggests making the game harder.
- **60% correct** is the lower estimated limit of answer accuracy. If accuracy is below it and keeps
  falling, the app suggests lowering the game’s difficulty.
- **30 minutes** is how long you can play without a break before the app reminds you to rest.
  Attention drops over time and a break restores it, according to the review by Schumann et al.
  It gives no exact recommended number of minutes; the 30-minute upper limit is a rough estimate.
- **5 minutes** is the pause after which the 30-minute count starts over: you stepped away between
  games or minimized the app.
- **5–10 minutes a day, ideally 30** is how long to practice. This is the game’s recommendation.
  Cepeda et al. show that a little practice on different days beats a lot at once, but they don’t
  give a duration.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `S` | Start → Stop → Continue; after the result, “New game” |
| `G` | Shuffle once in the “In order” and “Random” modes |
| `R` | Refresh cards; during a game, after confirmation |
| `I` | Open or close settings |
| `A` | Open or close statistics |
| `H` | Open or close the About window |

## License

This memory trainer is not a commercial product. The game code is released under the
[MIT License](https://opensource.org/license/mit).

The portraits in the “Faces” set (`assets/faces/`) were made for this game and are MIT-licensed too.

The object illustrations are **not** covered by the MIT License. They come from the
[thiings.co](https://www.thiings.co/things) collection, are protected by copyright and are used
under the [thiings.co terms](https://www.thiings.co/terms): free for non-commercial use with
attribution; commercial use requires a paid thiings.co license.

Fonts: Unbounded and Golos Text, Google Fonts, SIL Open Font License.
