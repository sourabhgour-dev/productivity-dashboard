# Productivity Dashboard

A personal productivity dashboard built with vanilla HTML, CSS and JavaScript — no frameworks. It brings the things I check every day into one screen: time, weather, tasks, my day plan, focus timer and goals.

**Live demo:** https://sourabhgour-dev.github.io/productivity-dashboard/

## Features

- **Live clock and date** that update every second
- **Live weather** for Bhopal using the Open-Meteo API (temperature and humidity)
- **To-do list** with important-task marking, saved in `localStorage`
- **Daily planner** with an input for every hour of the day, auto-saved
- **Pomodoro focus timer** with start, pause and reset
- **Daily goals** list, also persisted in `localStorage`
- **Motivational quote** section

## Tech stack

- HTML5
- CSS3 (compiled from SCSS)
- Vanilla JavaScript (DOM manipulation, `fetch`, `localStorage`)
- [Open-Meteo API](https://open-meteo.com/) for weather data

## What I learned

- Working with a real REST API and handling asynchronous data with `fetch`
- Persisting app state in `localStorage` so tasks, plans and goals survive a refresh
- Building timers with `setInterval` and managing start/pause/reset state
- Escaping user input before rendering it, to avoid broken markup and XSS

## Run locally

Clone the repo and open `index.html` in a browser — no build step needed.

```bash
git clone https://github.com/sourabhgour-dev/productivity-dashboard.git
```

## Author

**Sourabh Gour** — 3rd-year CSE student at OIST, Bhopal, learning MERN full-stack development.
[GitHub](https://github.com/sourabhgour-dev) · [LinkedIn](https://www.linkedin.com/in/sourabh-gour-b2a1b8331/) · [LeetCode](https://leetcode.com/u/Sourabh_gour007/)
