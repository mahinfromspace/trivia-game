export default function Intro({ startGame }) {
  return (
    <section className="intro" aria-labelledby="intro-title">
      <h1 id="intro-title">Quizzical</h1>
      <p>A trivia game to prevent boredom.</p>
      <button className="primary-btn" onClick={startGame}>
        Start quiz
      </button>
    </section>
  )
}
