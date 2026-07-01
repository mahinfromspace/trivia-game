import { useState } from 'react'
import './App.css'
import topBlob from './assets/blob1.png'
import bottomBlob from './assets/blob2.png'
import Intro from './components/Intro.jsx'
import Quiz from './components/Quiz.jsx'

const API_URL = 'https://opentdb.com/api.php?amount=4&type=multiple'

function decodeHtml(text) {
  const textarea = document.createElement('textarea')
  textarea.innerHTML = text
  return textarea.value
}

function shuffleArray(items) {
  const array = [...items]

  for (let i = array.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1))
    ;[array[i], array[randomIndex]] = [array[randomIndex], array[i]]
  }

  return array
}

function formatQuestion(question, index) {
  const answers = shuffleArray([...question.incorrect_answers, question.correct_answer])

  return {
    id: `${index}-${question.correct_answer}`,
    question: decodeHtml(question.question),
    correctAnswer: decodeHtml(question.correct_answer),
    selectedAnswer: null,
    options: answers.map((answer) => decodeHtml(answer)),
  }
}

export default function App() {
  const [questions, setQuestions] = useState([])
  const [isPlaying, setIsPlaying] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const score = questions.reduce((total, question) => {
    return question.selectedAnswer === question.correctAnswer ? total + 1 : total
  }, 0)

  const allAnswered = questions.length > 0 && questions.every((question) => question.selectedAnswer)

  async function getQuestions() {
    setIsLoading(true)
    setError('')
    setIsSubmitted(false)

    try {
      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Could not load questions.')
      }

      const data = await response.json()

      if (!data.results || data.results.length === 0) {
        throw new Error('No questions were found.')
      }

      setQuestions(data.results.map(formatQuestion))
    } catch {
      setQuestions([])
      setError('Sorry, the questions could not be loaded. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  function startGame() {
    setIsPlaying(true)
    getQuestions()
  }

  function playAgain() {
    getQuestions()
  }

  function selectAnswer(questionId, option) {
    if (isSubmitted) return

    setQuestions((oldQuestions) =>
      oldQuestions.map((question) => {
        if (question.id !== questionId) return question
        return { ...question, selectedAnswer: option }
      }),
    )
  }

  function submitAnswers() {
    if (!allAnswered) return
    setIsSubmitted(true)
  }

  return (
    <main className="game-card">
      <img src={topBlob} className="top-img" alt="" />
      <img src={bottomBlob} className="bottom-img" alt="" />

      {!isPlaying ? (
        <Intro startGame={startGame} />
      ) : (
        <Quiz
          questions={questions}
          score={score}
          error={error}
          isLoading={isLoading}
          isSubmitted={isSubmitted}
          allAnswered={allAnswered}
          selectAnswer={selectAnswer}
          submitAnswers={submitAnswers}
          playAgain={playAgain}
        />
      )}
    </main>
  )
}
