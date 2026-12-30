# Scholarship platform: design brief

Dec 30, 2026 · Saiham Hossain · [Live doc with colour swatches](https://claude.ai/artifact/3pEsjEop6Mt3niJR8ytf7Q)

## Brief

**An application you can finish in small pieces.** It always says how much is left, and picks up mid-sentence on any device.

- **User:** a student applying for a scholarship, often on a phone.
- **Known fact:** applicants were dropping off, and the live redesign reduced drop-off by 30%.
- **Scope:** one flow, five phone screens and one desktop screen.
- **Status:** a new self-initiated concept, not the live BHE UNI platform. The 30% result does not belong to these screens.

## Problems and solutions

| Problem (assumption) | Solution |
| --- | --- |
| The form looks endless, so people put it off. | Show the steps left and the minutes they take. |
| A blank essay box stops people cold. | Ask three small questions, with a hint for anyone stuck. |
| Life interrupts, and coming back means starting again. | Save every word and reopen at the same sentence. |
| People find out late that they never qualified. | Check grades, subject and country before the first step. |

## The flow: from first look to sent

1. See the one award that fits, with the reasons.
2. See the three steps left and the 12 minutes they take.
3. Answer one short question at a time.
4. Come back on a laptop, at the exact word.
5. Send it and get a date for the answer.

**If a photo can’t be read:** say why, show three ways to fix it, and keep the other steps open.

## Screens

| Screen | Device | What it shows | File name |
| --- | --- | --- | --- |
| 1. Match | Phone | A £3,000 award that fits, and one with something missing | sc-match |
| 2. Steps | Phone | Eight rising bars, five done, three steps left | sc-left |
| 3. Write | Phone | Question 2 of 3, half written | sc-story |
| 4. Come back | Desktop | The same answer, reopened | sc-back |
| 5. Send | Phone | All eight bars filled, with dates | sc-sent |
| 6. Dark photo | Phone | What went wrong and how to retake it | sc-photo |

## Look and type

- **Signature:** eight bars that rise as steps are done. The next one is orange.
- **Type:** Familjen Grotesk. Titles 31 px, body 16 px.
- **Shape:** 14 px corners, buttons 56 px tall.
- **Voice:** calm and exact, such as “3 steps left, about 12 minutes”.

## Brand colours

| Role | Hex | Use it for |
| --- | --- | --- |
| Canvas | `#fff7ef` | Page background. Cards on it are white. |
| Ink | `#2a0f00` | Headings and main text |
| Action | `#ff8426` | Main buttons and the next step, with ink text |
| Tint | `#ffe0c4` | Quiet panels and unfilled parts |
| Accent | `#a62a0c` | Problems only, always with an icon and words |
| Muted | `#70503c` | Captions and helper text |
| Line | `#a07d67` | Control outlines |

**Contrast (calculated):** ink on canvas 17.0 to 1, ink on action 7.4 to 1, muted on canvas 6.8 to 1. Orange on the canvas is only 2.3 to 1, so never use it for text.

## Do and don’t

| Do | Don’t |
| --- | --- |
| Give time in minutes | Show a bare percentage |
| Say why an award fits | List awards the student can’t get |
| Show “Saved” all the time | Ask people to save |

## Portfolio page

| Mockup | Devices | Screens |
| --- | --- | --- |
| Main | Laptop and phone | sc-back, sc-left |
| Pair | Two single phones | sc-match, sc-photo |
| Wide | Three phones on a table | sc-left, sc-story, sc-sent |

**Page copy**

- **Stop anywhere, carry on anywhere.** Nadia comes back at the exact word where she stopped.
- **Know you fit before you start.** Awards are checked first, with the reasons in plain words.
- **Fix a problem right away.** A bad photo is caught now, not weeks later.
- **Label:** Self-initiated concept, not the live platform. Sample data.
