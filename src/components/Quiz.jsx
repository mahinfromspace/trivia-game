import Question from './Question.jsx'

export default function Quiz({
  questions,
  score,
  error,
  isLoading,
  isSubmitted,
  allAnswered,
  selectAnswer,
  submitAnswers,
  playAgain,
}) {
  if (isLoading) {
    return <p className="status-message">Loading questions...</p>
  }

  if (error) {
    return (
      <section className="quiz-screen" aria-live="polite">
        <p className="status-message">{error}</p>
        <button className="primary-btn" onClick={playAgain}>
          Try again
        </button>
      </section>
    )
  }

  return (
    <section className="quiz-screen" aria-labelledby="quiz-title">
      <h1 id="quiz-title" className="sr-only">
        Trivia quiz
      </h1>

      <div className="question-wrap">
        {questions.map((question) => (
          <Question
            key={question.id}
            question={question}
            isSubmitted={isSubmitted}
            selectAnswer={selectAnswer}
          />
        ))}
      </div>

      <div className="quiz-footer">
        {isSubmitted && (
          <p className="result" aria-live="polite">
            You scored {score}/{questions.length} correct answers
          </p>
        )}

        {!isSubmitted && !allAnswered && (
          <p className="hint">Choose one answer for each question.</p>
        )}

        <button
          className="primary-btn answer-btn"
          onClick={isSubmitted ? playAgain : submitAnswers}
          disabled={!isSubmitted && !allAnswered}
        >
          {isSubmitted ? 'Play again' : 'Check answers'}
        </button>
      </div>
    </section>
  )
}
