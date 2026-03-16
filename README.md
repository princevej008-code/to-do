# My Tasks — Personal To-Do List

A clean, responsive personal to-do list app. Works offline using localStorage.

## Features
- Add tasks with category (Work, Personal, Health, Other) and priority (High, Normal, Low)
- Mark tasks as complete / incomplete
- Filter by All, Active, Completed, or Category
- Progress bar and stats
- Dark mode (follows system preference)
- Data persists in browser localStorage
- Fully responsive (mobile-friendly)

## Files
```
todo-app/
├── index.html    ← Main page
├── style.css     ← All styles
├── app.js        ← All JavaScript logic
├── vercel.json   ← Vercel deploy config
└── README.md     ← This file
```

## Deploy to Vercel

### Option 1 — Vercel CLI (fastest)
```bash
npm install -g vercel
cd todo-app
vercel
```
Follow the prompts — your site will be live in seconds!

### Option 2 — Vercel Dashboard (drag & drop)
1. Go to https://vercel.com/new
2. Click **"Deploy from your computer"** → drag the entire `todo-app` folder
3. Click **Deploy** — done!

### Option 3 — GitHub
1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new
3. Import your GitHub repo
4. Click **Deploy**

---
Built with vanilla HTML, CSS, and JavaScript. No frameworks, no build step needed.
