# Adding a project

1. Copy `_template.md` and name it after the project, such as `my-new-project.md`. The file name becomes the page address, so use only lower-case letters, numbers and hyphens, and do not rename the file after publishing.
2. Replace every field and section.
3. Files starting with `_`, and this one, never appear on the site.

| Field | Notes |
| --- | --- |
| `title` | The project's name. |
| `year` | Shown on the site. |
| `date` | The month it finished, as `YYYY-MM`. Only used to put the newest first. |
| `type` | `Freelance`, `Professional`, `Personal` or `Study`. |
| `company` | Use `""` if there isn't one. |
| `role` | What you did, such as `Sole developer`. |
| `summary` | One line for the projects table and link previews. |
| `result` | One or two sentences for the top of the project's page: what changed because of it. |
| `languages` to `tools` | These become the filters, so spell each name the same way every time. Use `[]` if there are none. |

What belongs in each list:

- `languages`: programming languages, such as Java.
- `frameworks`: frameworks and libraries the code is built on, such as React.
- `databases`: where the data is kept, such as PostgreSQL or Airtable.
- `infrastructure`: what runs, builds or monitors it, such as Docker, Jenkins or Grafana.
- `tools`: other products used to make it, such as n8n or Unity.

Below the fields, keep these three headings, in this order: `## The problem`, `## The story` and `## The outcome`.

If something is missing or misspelt, the build stops and says which file and field to fix. The live site does not change.

This repo is public. Leave out client weaknesses, security details, passwords and anything an employer has not agreed to share. Keep raw notes outside the repo.
