function Congratulations({ score, total, playAgain }) {
  return (
    <div className="quiz-cont">
      <h3>your score: {score} / {total}</h3>

      <button onClick={playAgain} className="quiz-btn">play again</button>
    </div>
  )
}

export default Congratulations
