# UK Management College: design brief

Dec 30, 2026 · Saiham Hossain · [Live doc with colour swatches](https://claude.ai/artifact/KuT8MLUwc8sWB2myXgc3Ky)

## Brief

**One small change in the timetable, and everyone it affects knows.** The website, the staff system and the student’s phone share the same rooms and hours.

- **Users:** college staff who plan rooms, and students who study around work.
- **Scope:** one flow, four desktop screens and two phone screens.
- **Status:** a new self-initiated concept, not the live UKMC website or system. Classes and people are made up.

## Problems and solutions

| Problem (assumption) | Solution |
| --- | --- |
| People with jobs can’t tell which course fits their week. | Start the website with their free evenings, not a course list. |
| Double bookings are noticed at the classroom door. | Mark the clash in the timetable, with the number of people and seats. |
| Finding another room means checking seats, times and teachers by hand. | Suggest the room that fits, and say why the others don’t. |
| News of a change reaches some students and misses others. | Moving the class and telling people is one step. |

## The flow: from a room clash to a full class

1. Pick free evenings on the website and see the courses that fit.
2. Staff see two classes booked in Room 2.
3. Move one to Room 4 and check who will be told.
4. Students get the new room and the way there.
5. Arriving takes the register.

**If no room is free:** offer teaching online or another evening, and say what each means for students.

## Screens

| Screen | Device | What it shows | File name |
| --- | --- | --- | --- |
| 1. Choose | Desktop | Six evenings, two marked free, two courses | uk-home |
| 2. Clash | Desktop | 51 people booked into 30 seats | uk-clash |
| 3. Move | Desktop | The class in Room 4, and the 25 people to tell | uk-move |
| 4. Told | Phone | Room 4 in large type, with directions | uk-told |
| 5. Arrive | Phone | Checked in, with evenings attended | uk-here |
| 6. No room | Desktop | What still works tonight | uk-none |

## Look and type

- **Signature:** yellow follows the thing that changed, from staff screen to phone.
- **Type:** Figtree. Room number 78 px on the phone, titles 36 px on the staff screens.
- **Shape:** 10 px corners, buttons 56 px tall.
- **Voice:** direct, such as “Tonight’s class is in Room 4”.

## Brand colours

| Role | Hex | Use it for |
| --- | --- | --- |
| Canvas | `#f4f8fb` | Page background. Cards on it are white. |
| Ink | `#0c2c46` | Headings and main text |
| Action | `#123f63` | Main buttons and the website header, with white text |
| Tint | `#d8e8f3` | Quiet panels and unfilled parts |
| Accent | `#b52a1c` | Problems only, always with an icon and words |
| Muted | `#4d6679` | Captions and helper text |
| Line | `#839bac` | Control outlines |
| Change | `#ffce54` | Only what was picked or has changed, with ink text |

**Contrast (calculated):** ink on canvas 13.4 to 1, white on action 11.0 to 1, ink on yellow 9.7 to 1. The line colour reaches 2.7 to 1, so never rely on it alone.

## Do and don’t

| Do | Don’t |
| --- | --- |
| Put the room number first | Hide the change in a paragraph |
| Say why a room does or doesn’t fit | Show only “unavailable” |
| Show who will be told before moving | Send messages without a check |

## Portfolio page

| Mockup | Devices | Screens |
| --- | --- | --- |
| Hero | Monitor and phone | uk-home, uk-told |
| Pair | Two turned laptops | uk-clash, uk-move |
| Wide | Two phones | uk-told, uk-here |

**Page copy**

- **Catch the clash.** Two classes in one room stand out before anyone arrives.
- **Move it and tell people.** The system finds a room with enough seats and writes the message.
- **Find the new room.** The room number comes first, then the way there.
- **Label:** Self-initiated concept, not the live website or system. Sample data.
