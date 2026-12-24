# Dan Simons

The source of [dansimons.dev](https://dansimons.dev), built with React and TypeScript and hosted on GitHub Pages.

- `projects/` holds one Markdown file per project. See [how to add one](projects/README.md).
- `src/site.ts` holds the name, links, email, visit counter code and the projects selected for the home page.

## Run it on your computer

You need Node 24.

```sh
npm ci
npm run dev
```

This checks and builds the site, then serves it at the address it prints. It does not rebuild when you save, so run it again after a change. `npm test` runs only the tests.

The commit squares need a `commits.json` file, which GitHub creates when it builds the site. Without it, the row is hidden.

## Publishing

Every push to `main` checks, builds and publishes the site. If a check fails, the live site stays as it was and the run in the **Actions** tab says why.

**To roll back**, revert the commit and push:

```sh
git revert <commit>
git push
```

**If the commit squares disappear**, look in the **Actions** tab:

- If the last **Site** run failed at "Fetch activity", choose **Run workflow** to try again.
- If the schedule is switched off, choose **Site**, then **Enable workflow**, then **Run workflow**. GitHub switches it off after 60 days without activity in this repository.
