# Museum Program Evaluation

A portfolio project: an interactive dashboard and short analysis of a pilot survey from a museum program for older adults, 2026.

## Purpose of the data

The survey was collected to inform the research and development of a new program co-created with the community. This project shares the analysis as a portfolio example. It is not a formal evaluation of a finished program.

## My role

I volunteered with the program as a bilingual volunteer: I supported the event, using my bilingual communication skills, then compiled and analyzed the survey responses.

## Methods

- **Collection:** a paper survey completed by participants at the event. Eight people answered nine questions (single choice, select-all and short written answers).
- **Data preparation:** I built the dataset and a data dictionary in Apple Numbers.
- **Analysis:** I used Python to summarize responses as counts and percentages. Percentages use participants who gave a valid answer to that question.
- **Qualitative notes:** I wrote structured observation notes after the event and kept them private. They are not used in this analysis. A blank version of my template is in `observation-template.md`.
- **Dashboard:** a static page (HTML, CSS and JavaScript) built with help from GitHub Copilot.

## Privacy

The page is de-identified:

- Names of the organizations involved and details about the specific community are removed. Organizations appear only as letters.
- Only totals are shown. Some answers are renamed or left out.
- Individual responses, the data dictionary and my written event observations are not published, and this repository does not contain them.

## What is in this repository

| File | Purpose |
| --- | --- |
| `index.html` | The dashboard, analysis, and role and methods pages |
| `qualitative-notetaking-template.html` | Blank field-note template page (no event data) |
| `observation-template.md` | Same template in Markdown |
| `styles.css` | Styling |
| `filter.js` | Question filter on the survey results tab |
| `tabs.js` | Tab navigation |

To view it locally, open `index.html` in a browser.

## Limitations

This is one session with eight people who all came through the same organization, so the results may not apply to others. There was no measure before the session. See the Analysis tab for the full list.
