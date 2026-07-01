# Trivia Game

A simple React trivia game built with Vite. The app loads multiple-choice questions from the Open Trivia Database API, lets the user choose answers, checks the result, and shows the final score.

## Live Demo

Add your GitHub Pages link here after deployment:

```text
https://mahinfromspace.github.io/trivia-game/
```

## Features

- Start screen and quiz screen
- 4 multiple-choice trivia questions
- Answer selection before submitting
- Correct and wrong answer highlighting
- Final score display
- Play again option
- Responsive layout
- Clean React component structure

## Technologies Used

- React
- Vite
- JavaScript
- CSS
- Open Trivia Database API

## Project Structure

```text
trivia-game/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── blob1.png
│   │   └── blob2.png
│   ├── components/
│   │   ├── Intro.jsx
│   │   ├── Question.jsx
│   │   └── Quiz.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## GitHub Pages Deployment

This project is prepared for a GitHub repository named `trivia-game`.

Deploy with:

```bash
npm run deploy
```

Then go to GitHub repository settings:

```text
Settings → Pages → Source: Deploy from a branch → Branch: gh-pages → /root
```

The final link should be:

```text
https://mahinfromspace.github.io/trivia-game/
```

If your repository name is different, update the `base` value in `vite.config.js`.

## Notes

This project was cleaned for portfolio/GitHub use while keeping the original quiz idea and visual style close to the first version.
