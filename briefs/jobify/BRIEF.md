# Jobify: design brief

Dec 30, 2026 · Saiham Hossain · [Live doc with colour swatches](https://claude.ai/artifact/P4jZ7QeY4aEYACU3WWJ15G)

## Brief

**Start with what makes a job worth it: pay, travel and evenings.** Then apply with three short answers and know when to expect a reply.

- **User:** someone looking for work on a phone, without much time.
- **Scope:** one flow, six phone screens.
- **Status:** a new self-initiated concept for the Jobify case study. Not tested with job seekers. Employers and jobs are made up.

## Problems and solutions

| Problem (assumption) | Solution |
| --- | --- |
| Long lists hide the things that decide it, such as travel and evenings. | Ask for three limits first and show them on every job. |
| One missing skill puts people off applying. | Show what they already have, and what the employer will teach. |
| Writing a CV and letter on a phone is slow. | Three questions, answered by voice or by typing. |
| Applications disappear without an answer. | Give a reply date, chase once, then help them move on. |

## The flow: from what matters to an answer

1. Set limits for pay, travel and evenings.
2. See the 14 jobs that pass, closest first.
3. Check the fit: three of four things done already.
4. Answer three questions by voice or typing.
5. See who read it and the date an answer is due.

**If nobody answers:** the app asks once, then suggests two similar jobs.

## Screens

| Screen | Device | What it shows | File name |
| --- | --- | --- | --- |
| 1. Set limits | Phone | Three sliders and the number of jobs that pass | jb-matter |
| 2. See jobs | Phone | Three jobs with pay, travel and evenings | jb-jobs |
| 3. Check the fit | Phone | Limits met, skills, and a normal day | jb-fit |
| 4. Apply | Phone | Question 2 of 3, being spoken | jb-apply |
| 5. Follow it | Phone | Read this morning, answer due Tuesday | jb-track |
| 6. No answer | Phone | Two days late, and two similar jobs | jb-quiet |

## Look and type

- **Signature:** the same three facts, in the same order, on every job.
- **Type:** Onest. Titles 31 to 36 px, body 16 px.
- **Shape:** 18 px corners, buttons 56 px tall.
- **Voice:** on the job seeker’s side: “No answer yet. That’s on them.”

## Brand colours

| Role | Hex | Use it for |
| --- | --- | --- |
| Canvas | `#f3f9ff` | Page background. Cards on it are white. |
| Ink | `#04274a` | Headings and main text |
| Action | `#04274a` | Main buttons, with white text. The same colour as ink |
| Tint | `#d6ecff` | Quiet panels and unfilled parts |
| Accent | `#b3310f` | Problems only, always with an icon and words |
| Muted | `#48637c` | Captions and helper text |
| Line | `#7c97ae` | Control outlines |
| Sky | `#9ad2ff` | The one card that matters most, with ink text |

**Contrast (calculated):** ink on canvas 14.2 to 1, white on action 15.1 to 1, ink on sky 9.4 to 1. The line colour reaches 2.9 to 1, so never rely on it alone.

## Do and don’t

| Do | Don’t |
| --- | --- |
| Show pay on every job | Write “competitive salary” |
| Say what they’ll teach | Show only what’s missing |
| Give a date for the answer | Say “we’ll be in touch” |

## Portfolio page

| Mockup | Devices | Screens |
| --- | --- | --- |
| Hero | Five phones, overlapping | jb-matter, jb-jobs, jb-fit, jb-apply, jb-track |
| Pair | Two phones each | jb-matter and jb-jobs, jb-fit and jb-apply |
| Wide | Two phones | jb-track, jb-quiet |

**Page copy**

- **Limits before listings.** Three limits cut the list to jobs that are worth opening.
- **Apply by talking.** Answer three questions out loud or in writing.
- **Know when you’ll hear.** Every application shows who read it and when an answer is due.
- **Label:** New self-initiated concept. Not tested with job seekers. Sample data.
