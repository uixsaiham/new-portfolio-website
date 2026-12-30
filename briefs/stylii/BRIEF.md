# Stylii: design brief

Dec 30, 2026 · Saiham Hossain · [Live doc with colour swatches](https://claude.ai/artifact/XYVGY9wfGaTf9NmaeiQEtB)

## Brief

**Choose the look you want to walk out with.** The visit builds itself as blocks of time, and only gaps long enough for it are offered.

- **User:** someone booking a haircut or colour on a phone.
- **Scope:** one flow, six phone screens.
- **Status:** a new self-initiated concept for the Stylii case study. Not tested with salons. The salon and stylists are made up.

## Problems and solutions

| Problem (assumption) | Solution |
| --- | --- |
| Service lists use salon words that clients don’t know. | Start from pictures of the result. |
| The final price and time are only clear at the till. | Add both up while the visit is being built. |
| Bookings overrun because the slot was too short. | Offer only gaps that fit the whole visit. |
| Clients wait in the salon when a stylist runs late. | Tell them at home and offer real choices. |

## The flow: from a look to the chair

1. Pick a look from four pictures.
2. Build the visit: wash, cut and gloss colour, 1 hour 45, £93.
3. Choose one of two gaps that fit.
4. Book it, and pay at the salon.
5. Get told when to leave home.

**If the stylist runs late:** offer a new time, another stylist, only the cut, or another day.

## Screens

| Screen | Device | What it shows | File name |
| --- | --- | --- | --- |
| 1. Look | Phone | Four haircuts with prices | st-look |
| 2. Visit | Phone | Blocks of time with one total | st-visit |
| 3. Time | Phone | Saturday with two gaps that fit | st-time |
| 4. Book | Phone | The stylist, the time and the total | st-book |
| 5. The day | Phone | Leave in 15 minutes, with a map | st-day |
| 6. Late | Phone | 10:25 instead, and three other choices | st-late |

## Look and type

- **Signature:** services are blocks, and a longer block means a longer time.
- **Type:** Gabarito. Titles 34 to 40 px, body 16 px.
- **Shape:** 22 px corners, buttons 56 px tall.
- **Voice:** warm and plain: “1 hour 45, £93. That’s everything.”

## Brand colours

| Role | Hex | Use it for |
| --- | --- | --- |
| Canvas | `#fff5f0` | Page background. Cards on it are white. |
| Ink | `#401306` | Headings and main text |
| Action | `#401306` | Main buttons, with white text. The same colour as ink |
| Tint | `#ffe3d8` | Quiet panels and unfilled parts |
| Accent | `#b0260f` | Problems only, always with an icon and words |
| Muted | `#7a5145` | Captions and helper text |
| Line | `#ab8478` | Control outlines |
| Peach | `#ffc6b2` | The chosen look, block or time, with ink text |
| Hair | `#7b2d14` | Hair in the pictures, colour services and the map route |

**Contrast (calculated):** ink on canvas 14.9 to 1, white on action 16.0 to 1, ink on peach 10.6 to 1, accent on canvas 6.3 to 1.

## Do and don’t

| Do | Don’t |
| --- | --- |
| Show the total from the first choice | Write “from £48” |
| Offer only times that fit | Show gaps that are too short |
| Say the delay is the salon’s | Charge for moving the visit |

## Portfolio page

| Mockup | Devices | Screens |
| --- | --- | --- |
| Hero | Three phones, fanned out | st-visit, st-look, st-time |
| Wide | Two phones | st-visit, st-time |
| Wide | Three phones on a table | st-book, st-day, st-late |

**Page copy**

- **Blocks of time, one price.** Each service adds its real length and cost.
- **Only times that work.** A visit of 1 hour 45 is never offered a one-hour gap.
- **Late? Know at home.** Four ways to handle a delay, before setting off.
- **Label:** New self-initiated concept. Not tested with salons. Sample data.
