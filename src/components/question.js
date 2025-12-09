import "../App.css"

function Question({ questionData, selectedAnswer, onSelectAnswer }) {
  return (
    <div>
      <h3 className="q-title">{questionData.qTxt}</h3>

      {questionData.flag && (
        <img src={questionData.flag} className="q-flag" />
      )}

      <ul className="q-list">

        {questionData.opts.map((op, i) => (
          <li key={i} onClick={() => onSelectAnswer(op)} 
            className={`q-item ${
              // if no seleted ans => no thing
              !selectedAnswer ? ""
              // if the selected ans is the right ans => add correct
                : op === questionData.rightAns ? "correct"
              // if wrong add wrong
                : selectedAnswer === op ? "wrong"
                : ""
            }`}
          >
            {op}
          </li>
        ))}

      </ul>

    </div>
  )
}

export default Question
