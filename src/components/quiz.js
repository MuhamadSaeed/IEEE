import { useEffect, useState } from "react"
import Question from "./question"
import Congratulations from "./congratulations"
import "../App.css"

function Quiz() {

  const [qs, setQs] = useState([])
  // the selected answer of the user
  const [selAns, setSelAns] = useState(null)
  // the current showen question
  const [curQ, setCurQ] = useState(0)
  const [points, setPoints] = useState(0)
  const [showRes, setShowRes] = useState(false)

  function shuffle(arr) {
    return [...arr].sort(() => Math.random() - 0.5)
  }

  useEffect(() => {

    fetch("https://restcountries.com/v3.1/all?fields=name,flags,capital,region")
      .then(r => r.json())
      .then(data => {

        console.log(data)

        // pick 10 random countries
        let pick10 = []
        for (let i = 0; i < 10; i++) {
          // random number from 1 to 250
          let rnd = Math.floor(Math.random() * data.length)
          // console.log(Math.random() * data.length);          
          pick10.push(data[rnd])
        }

        let readyQs = pick10.map(cnt => {
          // the capital is in array so get the first item
          let right = cnt.capital[0]

          // it will contains the three wrong answers
          let wrongs = []
          for (let i = 0; i < 3; i++) {
            let r = Math.floor(Math.random() * data.length)
            // random cuntry and get the capital of it
            let w = data[r].capital[0] 
            wrongs.push(w)
          }

          let opts = [right, ...wrongs]
          opts = shuffle(opts)

          return {
            // cnt.name.common => name iof the country
            qTxt: "what is the capital of " + cnt.name.common + "?",
            rightAns: right,
            opts: opts, // contains the four answers => the right one + the wrongs
            flag: cnt.flags.png // the flag
          }
        })
        // now we have the 10 random questions
        setQs(readyQs)
      })

  }, [])


  
  // if user finished
  if (showRes) {
    return (
      <Congratulations score={points} total={qs.length} playAgain={() => window.location.reload()}/>
    )
  }


  return (
    <div className="quiz-cont">

      <h2>country quiz</h2>

      {/* if there is questions */}
      {qs.length > 0 && (
        <>
          <div className="q-dots">

            {qs.map((q, i) => (
              <div key={i} className={`dot ${i === curQ ? "dot-active" : ""}`} // we want to meke the current q dot with another color
                onClick={() => {
                  setSelAns(null)  // delete the answer that user clciked on it
                  setCurQ(i)       // show the q that user clciked on it
                }}
              ></div>
            ))}

          </div>

          <p className="prog-txt">q {curQ + 1} / {qs.length}</p>
        </>
      )}


      {qs.length === 0 ? ( <p>...</p> ) : (
        <Question
          questionData={qs[curQ]} // get the right now question
          selectedAnswer={selAns} 
          onSelectAnswer={(opt) => {
            if (selAns) return // to dont let him send another answer after he clicked on one
            setSelAns(opt)

            // if it si the right one => add him a point
            if (opt === qs[curQ].rightAns) {
              setPoints(points + 1)
            }
          }}
        />
      )}

      {/* dont show the next btn if there is no selected ans*/}
      {/* and also we dont show it in the final question */}
      {selAns && curQ < qs.length - 1 && (
        <button className="quiz-btn"
          onClick={() => {
            // add one to the cuureent question
            setCurQ(curQ + 1)
            setSelAns(null)
          }}
        > next </button>
      )}

      {/* show finsh btn in the final q */}
      {selAns && curQ === qs.length - 1 && (
        <button className="quiz-btn" style={{ background: "green" }} onClick={() => setShowRes(true)}>finish</button>
      )}

    </div>
  )
}

export default Quiz
