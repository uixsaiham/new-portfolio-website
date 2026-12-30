# Dependopolis: design brief

Dec 30, 2026 · Saiham Hossain · [Live doc with colour swatches](https://claude.ai/artifact/SzrX86umzEPpDXyt1f8nfN)

## Brief

**A usability test drawn as five lines.** Where a line stops, a person got stuck, and that is what to fix first.

- **Users:** a design team that runs small tests, and the client who approves the fix.
- **Scope:** one flow, four desktop screens, one tablet screen and one phone screen.
- **Status:** a new self-initiated concept, not work for a Dependopolis client. The library app and testers are made up.

## Problems and solutions

| Problem (assumption) | Solution |
| --- | --- |
| Test results end up in a long report that few people read. | One picture shows who finished and where the others stopped. |
| Teams argue about which problem comes first. | The step that stops the most people is marked first. |
| Clients are asked to judge a design they have no background on. | Show now and the fix side by side, with one decision to make. |
| A redesign is assumed to work. | The same task is tested again with new people. |

## The flow: from a stuck tester to a fixed screen

1. A tester gets one calm task, with clear consent.
2. The team sees two of five stop at “Pick date”.
3. They look at the taps and what people tried to do.
4. The client approves one change.
5. Five new people try the fixed screen.

**If the results are mixed:** people stopped in different places, so test three more before changing anything.

## Screens

| Screen | Device | What it shows | File name |
| --- | --- | --- | --- |
| 1. Test | Phone | The task and what is recorded | dp-task |
| 2. Spot | Desktop | Five lines, two stopped at the date | dp-walk |
| 3. Understand | Desktop | Taps on a date field with no calendar | dp-point |
| 4. Decide | Tablet | Now and the fix, side by side | dp-approve |
| 5. Test again | Desktop | Five new people, all finish | dp-again |
| 6. Mixed | Desktop | Two stops in different places | dp-split |

## Look and type

- **Signature:** one line per person, from opening the app to finishing the task.
- **Type:** Instrument Sans. Desktop titles 46 to 50 px, body 16 to 19 px.
- **Shape:** 12 px corners, buttons 56 px tall.
- **Voice:** kind to testers: “If it’s confusing, that’s our mistake, not yours.”

## Brand colours

| Role | Hex | Use it for |
| --- | --- | --- |
| Canvas | `#f8f5fc` | Page background. Cards on it are white. |
| Ink | `#25123f` | Headings and main text |
| Action | `#432a70` | Main buttons and finished lines, with white text |
| Tint | `#e4d9f5` | Quiet panels and unfilled parts |
| Accent | `#b3203f` | Problems only, always with an icon and words |
| Muted | `#61517a` | Captions and helper text |
| Line | `#9384ab` | Control outlines |
| Done | `#d3f36b` | A finished task and the proposed fix, with ink text |

**Contrast (calculated):** ink on canvas 15.7 to 1, white on action 11.6 to 1, accent on canvas 6.1 to 1, ink on lime 13.6 to 1.

## Do and don’t

| Do | Don’t |
| --- | --- |
| Mark a stop with a cross and words | Use colour alone |
| Say that five people is a small test | Turn five people into percentages |
| Ask the client for one decision | Send a long list of findings |

## Portfolio page

| Mockup | Devices | Screens |
| --- | --- | --- |
| Hero | Laptop, tablet and phone | dp-walk, dp-approve, dp-task |
| Wide | Laptop | dp-point |
| Pair | Two turned monitors | dp-again, dp-split |

**Page copy**

- **See what they tried to do.** People looked for a calendar. The screen asked them to type a date.
- **Test the fix.** New people, same task, before anything goes live.
- **Don’t fix a coincidence.** When people stop in different places, the next step is more testing.
- **Label:** Self-initiated concept, not Dependopolis client work. Made-up testers.
