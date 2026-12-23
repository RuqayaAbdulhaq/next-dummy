# Little Wins

A Next.js App Router + TypeScript demo for testing Railway deployment. No database, API keys, authentication, or separate backend required.

## Features

- Add, complete, and delete tasks with Work, Personal, and Learning categories.
- Search tasks, filter by completion, and clear completed tasks.
- See completion totals and a progress ring.
- Open `/insights` for totals, category completion bars, and recently added tasks.
- Open `/ideas` to add suggested tasks in one click.
- Navigate between Tasks, Insights, and Ideas with shared browser storage.
- Persist tasks in browser localStorage, including synchronization across tabs.
- Responsive layout, labeled controls, and keyboard focus indicators.

Data stays in each browser for the current origin; localhost and your Railway domain have separate task lists. Clearing browser storage restores the sample tasks.

## Dependencies

| Package | Used for |
| --- | --- |
| `next`, `react`, `react-dom` | App Router and interactive UI |
| `lucide-react` | SVG icons |
| `date-fns` | Parsing and formatting task dates |
| `clsx` | Conditional CSS classes |

Uses system fonts and requires no external services at runtime.

## Run locally

Use Node.js 22 or newer and Yarn 1.22.22 (the version declared in package.json).

```sh
yarn install --frozen-lockfile
yarn dev
```

Open http://localhost:3000.

```sh
yarn lint
yarn typecheck
yarn build
yarn start
```

The production server binds to `0.0.0.0` and respects the `PORT` environment variable supplied by Railway. Locally it defaults to port 3000.

## Deploy on Railway

1. Push this app, including `yarn.lock` and `railway.json`, to a GitHub repository.
2. In Railway, create a project and select **Deploy from GitHub repo**.
3. Select the repository. If the app is inside a larger repository, set the service's **Root Directory** to this app's folder.
4. Railway reads `railway.json`: Railpack installs dependencies, `yarn build` builds the app, and `yarn start` runs it. No app environment variables are required.
5. Under the service's networking settings, choose **Generate Domain** and open the resulting URL.
6. Add a task, complete it, refresh, and confirm it persists. Open the app on your phone to check the responsive layout.

This uses the standard Next.js Node server, with `/` as Railway's startup health check. No database or volume is needed; task data is stored in the visitor's browser.

References: [Railway quick start](https://docs.railway.com/quick-start), [Railway Node start commands](https://docs.railway.com/deployments/troubleshooting/no-start-command-could-be-found).
