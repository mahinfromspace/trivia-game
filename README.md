# Trivia Game

A simple React trivia game built with Vite. The app loads multiple-choice questions from the Open Trivia Database API, lets the user choose answers, checks the result, and shows the final score.

## Live Demo

```text
https://mahinfromspace.github.io/trivia-game/
```

## API Used

This project uses the Open Trivia Database API to fetch trivia questions.

API website:

```text
https://opentdb.com/
```

API endpoint used in this project:

```text
https://opentdb.com/api.php?amount=4&type=multiple
```

The API returns multiple-choice trivia questions, including the correct answer and incorrect answers. The app then mixes the answers and displays them as quiz options.

## Features

- Start screen and quiz screen
- 4 multiple-choice trivia questions
- Answer selection before submitting
- Correct and wrong answer highlighting
- Final score display
- Play again option
- Responsive layout
- Clean React component structure
- Questions loaded from an external trivia API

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

## Updating the Project on GitHub

After making changes to the code or README file, check the changed files:

```bash
git status
```

Add the changed files:

```bash
git add .
```

Commit the update:

```bash
git commit -m "update README and project details"
```

Push the update to GitHub:

```bash
git push
```

If the change affects the live website, deploy again:

```bash
npm run deploy
```

For only README changes, `npm run deploy` is not necessary because the README is shown on the GitHub repository page, not inside the live website.

## Notes

This project was cleaned for portfolio and GitHub use while keeping the original quiz idea and visual style close to the first version.
