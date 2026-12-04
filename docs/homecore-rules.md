# HomeCore rules

Read this before drawing or building any HomeCore element. Every number is a pixel.

**Where the numbers live.** Every size, space, corner and colour that Home Assistant will get is in [Design 01](https://github.com/mbb365/design-01) (`~/Desktop/design-01`): its `README.md` "Sizes" and "What changes (was → now)", and `src/rules.ts`. The Phase 1 chat ("Home Assistant design tokens testing") owns it. This file doesn't copy those numbers. It covers what's HomeCore-only: the board and its sizes in rows, Home's type, area cards, data tiles, weather, edit mode and the popups by kind. It names Design 01's parts where it leans on them. If this file and Design 01 disagree, Design 01 wins. If the demo disagrees with either, the demo is wrong: fix the demo. Section 21 lists where it still differs. Who does what across the HomeCore chats is in `~/Desktop/homecore-hub/ROLES.md`.

## 1. One shape

Every element is the same shape:

1. **Head**: icon button, title, subtitle.
2. **Space**: one area below the head for data or actions.

Size changes how much space there is. Width changes how many columns it takes. Nothing else changes. A page is a collection of these elements on one grid.

Two families: **tiles** nest inside **cards**. Their corners and padding are Design 01's Tile layout and Cards rules. Corners nest: inner corner = outer corner − the padding between them. Never mix the two families.

## 2. Grid

| Rule | Value |
|---|---|
| Column width | 252 (allowed 200 to 315 when the screen forces it) |
| Column gap | 16 |
| Row height | 56 |
| Row gap | 16 (so one row pitch is 72) |
| Space between sections | 16 |
| Columns at 1440 wide | 4 |
| Columns on a phone (under 620 wide) | 2 |
| Page gutter | 24 (16 on phones) |
| Section label | 16 in, 8 below it |
| Left rail (desktop) | 80 wide, hidden on phones |

Elements snap to columns and rows. They never stretch to fill leftover space. Pages are built from the top left outwards.

## 3. Sizes

Height is counted in rows. Width is counted in columns.

| Height | Rows | Pixels |
|---|---|---|
| XS | 1 | 56 |
| S | 2 | 128 (16 + 40 + 12 + 44 + 16: a tile with one control) |
| M | 3 | 200 |
| L | 4 | 272 |
| XL | 5 | 344 |

| Width | Columns | Pixels at 252 |
|---|---|---|
| Narrow | 1 | 252 |
| Wide | 2 | 520 |
| Really wide | all | the page |

Rules for sizes:

- XS is the head alone, with no space.
- A device tile needs one row for the head plus one row per control shown. Showing more controls makes the tile taller, which can move the tiles under it.
- Cards of tiles default to XL. Weather readings and single cards default to L.
- An area tile is S, M or L (128, 200, 272) at 252 wide. Phones lay areas out at L.
- Nothing is ever shorter than XS or taller than XL.

## 4. Head

| Part | Value |
|---|---|
| Icon button | 40 × 40, corner 16 |
| Title (tile name) | Geist 600, 14 / 20 |
| Subtitle (tile status) | Geist 400, 16 / 1.15, −0.02em, the text colour |
| Gap below the head | 12 |

The icon's fill says what a tap does:

- **Full fill** (grey, or the device's soft tint when it's on): the icon is an on/off button. Only on devices that can be switched, unless that device has it turned off.
- **Faint fill** (the text colour at 9%): the icon opens something: more-info, a popup or a page, depending on the device, summary or group. Summaries and the device icons inside an area tile use this.

The two looks never swap jobs. There is never a separate switch on a tile. Text that doesn't fit is cut with "…" and shows a tooltip. Align text to its letters, never to the icon box.

## 5. Tile

Design 01's **Tile layout** rule: one-row tiles, tiles with controls, their corners, padding, icon and edge. HomeCore adds:

- A tile's hover is its fill, with no edge line.
- A tile is 252 wide in a column, or two to a row inside a card.
- A tile with controls grows by one row (72) per control it shows.

## 6. Card

Design 01's **Cards**, **Sections** and **Titles** rules: the corner, padding, edge, title size and where the title sits. HomeCore adds:

- On Home, card titles take the greeting style (section 11).
- Favourites and summaries are each one card of rows, 8 apart, with no title (Design 01's **Grouped favourites** and **Grouped summaries**).
- A card of tiles fills its height: as many rows of tiles as fit at 56 or taller, every row the same height. A card never squeezes what it holds; it scrolls sideways instead.
- Cards inside popups and on settings pages have no background or edge (Design 01's **Cards inside popups and settings**).

## 7. Controls

Design 01's **Controls**, **Segments**, **Buttons**, **Switch** and **Fields** rules: every control, button and field height, corner, segment inset, and the switch's size and knob. HomeCore adds:

- All controls sit in the tile's Space, full width, 12 apart.
- HomeCore's controls are the track (brightness, warmth, colour, tilt: the level is the filled part), segments (modes, playback, tabs), the stepper (− value +), blocks (cover positions, 4 apart inside), chips (rooms, presets; 40 tall) and the pill (24, for menus).
- Control fill is `--tile`, with the hairline.
- The switch's knob is D-shaped, flat on the side facing the middle. Off: a line track, knob in the text colour. On: Home Assistant's blue, white knob. Switches live only in settings rows.
- **What's picked** (a chosen segment, tab or chip, a primary button, a ticked box, the power when on) is Home Assistant's blue, #03A9F4, with white on it, in both modes (Matt, 3 Dec: "just all the same Home Assistant blue"). Design 01 has a picked segment in the card fill, so Phase 1 decides which one Home Assistant gets; the demo shows the blue. Tooltips, toasts and badges aren't picks: they keep the ink fill.

## 8. Rows

Design 01's **Rows** and **Tables** rules: row height, padding, gap, corner, list inset, and table rows, cells and lines. HomeCore adds:

- A row is a head laid flat: icon button, name, then the value on the right.
- Rows live inside cards (favourites, readings, activity) and in lists. In a Wide card rows run two per line, so four favourites make an M card. On a phone, the summaries and favourites are each one full-width card of rows, two per line.
- A table's fields and buttons sit centred in its 56 rows.

## 9. Popups

Design 01's **Popups** rule: corner, padding, header and space between parts. HomeCore adds:

| Rule | Value |
|---|---|
| Popup | 440 wide, centred (a device's more info: 480 × 660) |
| Sheet | 640 wide, from the bottom |
| On a phone | always a bottom sheet, rounded at the top only |
| Head row | head on the left, close on the right; it stays put while what's under it scrolls, and the content passes beneath with a 24 fade (only once something is scrolled) |
| Button bar (tabs, light modes) | Design 01's popup button bar |
| Details side panel | 300 wide, 12 from the popup, same height; slides over the popup under 800 wide |
| Summary popup | min(1040, screen − 32) wide, padding 48 (20 / 16 on phones), 32 between groups |

One popup per device kind. Most controls already live on the tile; the popup adds only what the tile has no room for.

## 10. Edit mode

| Part | Value |
|---|---|
| Tray | 576 wide, from the right; inner padding 16, gap 16, corner 36 on the open side |
| Tuck button | 40, corner 16, 52 left of the tray |
| Grip | 48 × 28, corner 14, centred on the card's top edge |
| Chip (⋯, hide) | 28 round |
| Board menu | min 200 wide, padding 8, corner 24, 4 between items, items 40 tall |
| Mini phone | 324 wide, padding 12, corner 48; screen corner 36 |
| Board while the tray is open | scaled down to fit beside it (0.35 to 1); grips, chips and menus keep their size |
| Section handle and menu | 40 buttons, 24 icons, on a strip with top corners 16 |

## 11. Type

Geist only. Home uses five styles (Matt, 3 Dec: option D), and the rest of the demo keeps to the same set.

| Style | Value |
|---|---|
| Home's name (page title) | 52 / 1.05, 800, −0.055em (36 on phones) |
| Greeting style | 20 / 1.2, 500. The welcome line (muted), Home's clock, date and weather, area names and Home's card titles |
| Tile name | 14 / 20, 600 |
| Tile status | 16 / 1.15, 400, −0.02em. Also the label under an area's big reading |
| Big reading (an area's main value) | 32 to 51, 300, −0.02em; its baseline on the tile names' line, its label's on the tile statuses' line |
| Popup title | 22 / 1, 500, −0.03em |
| Card title (off Home) | 18 / 1.2, 500, −0.02em |
| Section label | 18 / 1.2, 400, −0.01em (16 on phones) |
| Body | 12 / 1.4, 400 (14 on phones) |
| Caption | 12 / 1.35, 400 |
| Weather temperature | 64, 500; range 24, 300 |

## 12. Colour

Design 01's **Colours** rule holds the palette: page, card, text and muted for both modes, the accent, icon chips, tints for devices that are on, and alerts. HomeCore adds:

| Token | Use |
|---|---|
| `--bg` | the page |
| `--card` | cards, tiles, popups, the tray |
| `--tile` | controls and inputs inside a tile or card |
| `--line` | the 0.4 hairline |
| `--text` | words, titles, names, big readings |
| `--muted` | secondary words only |
| `--hc-icon`, `--hc-icon-ink` | icon buttons: a grey chip, glyph in the text colour |
| `--primary` | the one accent: switches when on, picks, primary buttons |

- Light mode has two text tones only, the text colour and muted (Matt, 3 Dec: titles and names lost their own #55504A).
- Icon buttons are grey everywhere. Nothing is coloured except devices that are on, alerts and the accent.

## 13. What never happens

- No page-specific grid, card shape or size set.
- No element stretched past 25% to fill a row or column.
- No separate switch on a tile.
- No second rule for phones: the same elements at the same sizes, two columns.
- No sizes off the 4 px scale, other than the hairline.
- No picks in black, grey or white: picks are the blue.
- No invented elements: build only what is asked for.

## 14. Data tiles

A data tile is a Tile that shows a reading instead of controls. Air quality, Pollen, UV, Moon, Humidity, Pressure, Wind and Visibility are all this one tile with different words.

| Part | Value |
|---|---|
| Zone (the reading) | Geist 500 at 44, unit Light 16 muted on the baseline, at the bottom of the Space |
| Callout | Geist 14 / 20; advice in the text colour, or a muted name with its value on the right; up to three, 4 apart, 8 under the Zone, ending 16 from the bottom |
| XS | the head alone |
| S | head and Zone |
| M, XL | head, Zone and callouts |

## 15. Weather

Weather uses the same grammar at a different scale: condition imagery replaces the chip.

| Kind | Value |
|---|---|
| Weather icon | condition on a coloured square; Small 56 corner 20, Large 88 corner 24 |
| Wide (520, XL) | 20 in; Large icon, 24 at 64 with the unit at 24, the place 14; Sunny / H / L in an inset tile (corner 24); six forecast days that stretch to fill the row (tile fill, corner 24, 16 above and below, day 14, icon 56, high 16, low 16 muted) |
| Compact (336) | three 56 rows: Now, Today, Tomorrow |
| Halves (355) | 12 in; current conditions above three pairs of forecast rows |

## 16. Energy and graphs

| Part | Value |
|---|---|
| Bars by the hour | "Most" caption 12, three hairline guides, one bar per hour 12 wide corner 2 at a 20 pitch, text colour with the current hour in the accent, hour labels 12 muted |
| Energy today (Wide) | XS: sources in one 56 row; S: title + sources; M to XL: title, graph filling the space, sources at the bottom; the picked source takes the tile fill |
| Open tile (300 × 242) | a reading tile opened to its 24 hours: tile fill inset 12, head with a back glyph, drawing with three guides and hour labels 12 |

## 17. Area cards

| Part | Value |
|---|---|
| Card | corner 28 (the card and its hover match), 16 in |
| Head | icon button 40, area name in the greeting style (20 / 500), its status line in the tile status style |
| Device tiles | one row each (56, corner 24, 8 in), two per line at the bottom, 8 from the card's edge |
| Big reading | 300, 32 in a 1 × 2 card (37 to 51 in bigger ones); its label (Humidity, Door, 46%) in the tile status style |
| 1 × 2 card | the reading and its label at the card's foot, with no gap, so they sit on the lines of the device tiles' names and statuses beside it |

The Areas card is an accordion the width of the board: one area open, the rest folded, 16 apart, all the same height. Open: 556 wide, the reading with its line at the top of the Space, device rows two per line at the bottom. Folded: 128 wide, corner 24, 16 above and 12 at the sides; icon, name 16 600 centred, main 32 300, devices that are on as icon buttons two to a row, 20 apart, at the bottom.

## 18. More info, by kind

One popup per device kind (480 × 660 on a desktop; on a phone a sheet 85% of the screen tall, as tall as a summary's, 16 from the sides and the bottom). The Space takes what the extra height gives. Head row, Space, Controls, button bar.

| Kind | Space | Controls |
|---|---|---|
| Light | two vertical bars 136 × 320 corner 24: brightness (level from the bottom), warmth (gradient, a 32 × 4 handle) | tabs: palette, DAC, sliders; info on the right |
| Climate, humidifier, water heater | tile-filled box 224: reading 64 with unit 24, facts 14 (muted name, value) | stepper, Range (two steppers), Mode segments |
| Fan, lock, switch, valve | big switch 224 corner 88, glyph 192 | track, segments |
| Alarm | tile-filled keypad: Code field 44, keys 44 corner 12 card fill, 8 apart | Off / Home / Away / Night / Vacation |
| Cover | drawing of the cover | blocks 25 / 50 / 75 / 100 (accent when reached), tilt track, Open / Stop / Close |
| Vacuum | reading box with fan speed | Start / Dock / Locate, rooms as chips |
| Media | artwork 240 corner 28 | playback 44 |
| Info page | last 24 hours strip, facts 40 tall with a hairline above each | tabs with info chosen |
| Summary | 1040 on the page colour, 48 in; title 24, headline 28, groups 18, reading tiles 304 × 72 three per row 20 apart | |

## 19. Edit pages

| Part | Value |
|---|---|
| Tray row | 56; grip 20, Head, show and remove 20 (favourite) or a switch (summary); hidden card = tile-filled chip with a grip |
| Section head | Head with one line of help and a chevron that turns |
| Setting row | name, Info button 28 (faint), switch on the right |
| Edit dashboard | title + Done, tabs Cards / Home page / Phone, sections at 18: hidden cards, Tiles (Add tile), Areas (Add area), Phone (Show the phone), Favourites, Show suggestions |
| Edit Home page | folding sections Personalize (welcome, favourites, suggestions) and Summaries (rows with switches) |
| Card menu | 272 wide, 8 in, corner 24; Height XS to XL and Width options as 12 600 pills 4 in; Edit card, Move ×4 (impossible at 40%), Hide; items 40 |
| A light's settings (HomeCore settings, card view) | an action card (corner 28, 16 in); its rows are controls: 44 tall, corner 16, 12 apart, 12 at the sides, no line between; Favourite's switch at the end of its row |
| Info popover | 280 wide, 16 in, corner 24, title + explanation + Learn more |

## 20. Action spaces in Figma

Every Space slot in the Figma file carries a faint accent tint (6%) so an empty or misplaced space is visible. It is a Figma aid only; the demo draws no tint.

## 21. Where the demo still differs

Checked 3 Dec, after the demo moved to 36 corners and 44 controls. These are the demo's bugs, not exceptions to the rules:

- This file put a few drawn sizes onto the 4 grid without changing the demo: weather icons 56 and 88 (the demo draws 60 and 90), hour bars 12 wide, the light's bars 136 × 320, the big switch's corner 88 and glyph 192, summary reading tiles 304 × 72, the card menu 272 wide.
- Popup close and back buttons are 34; icon buttons are 40.
