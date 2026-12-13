# MERN Learning Journey

A structured record of my Full-Stack Web Development learning using the MERN stack.

## Current React practice

I'm building two small apps to practice deciding where state belongs and how data moves through a React app.

| Project | What I'm building | What I'm practicing |
| --- | --- | --- |
| [Doodle Storefront](01-Frontend/05-React/15-useEffect-and-ContextAPI-Project/Learning/api_call_project/README.md) | A product catalog backed by Fake Store API and a shared shopping cart | Fetching with Axios in `useEffect`, cancelling requests during cleanup, sharing cart state with Context, and deriving item counts and subtotals |
| [LifeHub](03-Projects/02-Frontend-Projects/LifeHub/LifeHub/README.md) | A personal dashboard with a task form and task cards | Lifting state to `App`, validating input with React Hook Form, rendering lists with stable keys, and deriving dashboard counts |
| [LifeHub React Practice Workbook](03-Projects/02-Frontend-Projects/LifeHub/LifeHub_React_Practice_Workbook.html) | A companion with 24 exercises, implementation steps, hints, and checks | Download the HTML or open the local copy in a browser to follow the exercises offline |

In Doodle, the catalog is a snapshot from an external API and the cart is local state shared by the product cards and cart view. In LifeHub, the task form owns the draft, `App` owns the saved tasks, and Dashboard calculates its totals from those same records. Both apps gave me practice keeping one source of truth and deriving what each screen needs during render.

## Run the current projects

Clone the repository and open either of the project folders below in a terminal with Node.js 22.12+ or a newer LTS release and npm installed. Run the commands beside that project's `package.json`, then open the URL Vite prints.

- Doodle: `01-Frontend/05-React/15-useEffect-and-ContextAPI-Project/Learning/api_call_project`
- LifeHub: `03-Projects/02-Frontend-Projects/LifeHub/LifeHub`

```bash
npm ci
npm run dev
```

Use `npm run lint` to check the source and `npm run build` to create the production bundle. Doodle needs internet access for its catalog and product images. LifeHub's current tasks stay in memory until the page is refreshed.

## What I plan to practice next

1. **LifeHub task actions.** Work through workbook exercise 05. Toggle completion with `map()` and delete with `filter()`, using the task ID in each handler. Verify the dashboard updates after each change. Follow with search and filters, then editing and browser storage in the later exercises.
2. **Doodle request states.** Add loading, error, empty, and retry UI around the catalog request. Check each state in the browser using network throttling and offline mode, then return online and verify that retry loads a single copy of the catalog.

## What I Am Learning

- **HTML** — Structure and semantics
- **CSS** — Styling, Grid, Responsiveness, Animations, Tailwind
- **JavaScript** — Fundamentals, Functions, Arrays, Objects, OOPs, Async JS
- **DOM** — Manipulation, Events, Event Delegation, Projects
- **React** — Components, Props, State, Hooks, Router, Redux, TanStack Query
- **TypeScript** — Essentials, Working with React
- **Node.js & Express.js** — Backend, CRUD, Protocols
- **MongoDB** — Database, Cluster, CRUD, Integration
- **Git & GitHub** — Version control and collaboration

## Repository Structure

```
├── 01-Frontend/
│   ├── 01-HTML/
│   ├── 02-CSS/
│   ├── 03-JavaScript/
│   ├── 04-DOM/
│   ├── 05-React/
│   └── 06-Practice-Sessions/
│
├── 02-Backend/
│   ├── 01-Backend-Introduction/
│   ├── 02-Backend-ExpressJS-and-Protocols/
│   ├── 03-CRUD-Operations/
│   ├── 04-Introduction-to-Database/
│   ├── 05-Connecting-Project-with-MongoDB-Cluster/
│   ├── 06-Notes-Application-CRUD/
│   └── 07-Notes-Application-Integration/
│
├── 03-Projects/
│   ├── 01-Mini-Projects/
│   ├── 02-Frontend-Projects/
│   ├── 03-React-Projects/
│   ├── 04-Full-Stack-Projects/
│   └── 05-Final-Projects/
│
├── .gitignore
└── README.md
```

## Learning Flow

```
FRONTEND
  HTML → CSS → JavaScript → DOM → React → TypeScript

BACKEND
  Node.js → Express.js → Database → MongoDB → API → Authentication

PROJECTS
  Mini Projects → Frontend Projects → React Projects → Full-Stack Projects → Final Project
```

## How Each Lesson Is Organized

Lessons use the following structure as exercises are added. Later frontend topics and the backend track include folders reserved for future work.

- **Learning/** — Code written while following the course
- **Practice/** — Code independently written after learning
- **README.md** — Topic summary, concepts learned, and notes

## Git Workflow

```bash
# Stage changes
git add .

# Commit with meaningful message
git commit -m "Add [topic] learning"

# Push to GitHub
git push
```

## Technologies

| Technology | Purpose |
|---|---|
| HTML | Page structure |
| CSS | Styling and layout |
| JavaScript | Programming logic |
| DOM | Web page manipulation |
| React | Frontend UI library |
| TypeScript | Type-safe JavaScript |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Git | Version control |
