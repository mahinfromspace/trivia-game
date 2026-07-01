import clsx from 'clsx'

export default function Question({ question, isSubmitted, selectAnswer }) {
  return (
    <article className="question">
      <h2>{question.question}</h2>

      <div className="options" aria-label={`Answers for ${question.question}`}>
        {question.options.map((option) => {
          const isSelected = question.selectedAnswer === option
          const isCorrect = question.correctAnswer === option

          const classes = clsx('option', {
            'option-marked': isSelected,
            'correct-answer': isSubmitted && isCorrect,
            'wrong-answer': isSubmitted && isSelected && !isCorrect,
          })

          return (
            <button
              key={option}
              className={classes}
              onClick={() => selectAnswer(question.id, option)}
              disabled={isSubmitted}
              aria-pressed={isSelected}
            >
              {option}
            </button>
          )
        })}
      </div>
    </article>
  )
}
