import React, { useRef } from 'react'

import circle_icon from './Assets/circle.png'
import cross_icon from './Assets/cross.png'

let data = ["", "", "", "", "", "", "", "", ""]

const TicGame = () => {
  let [lock, setLock] = React.useState(false)
  let titleRef = useRef(null)
  let box1 = useRef(null)
  let box2 = useRef(null)
  let box3 = useRef(null)
  let box4 = useRef(null)
  let box5 = useRef(null)
  let box6 = useRef(null)
  let box7 = useRef(null)
  let box8 = useRef(null)
  let box9 = useRef(null)

  let box_array = [box1, box2, box3, box4, box5, box6, box7, box8, box9]

  // Player move
  const playerMove = (e, num) => {
    if (lock || data[num] !== "") return

    e.target.innerHTML = `<img className='icon' src=${cross_icon} alt="cross" />`
    data[num] = "X"
    checkWin()

    if (!lock) {
      setTimeout(() => computerMove(), 500) // computer moves after short delay
    }
  }

  // Computer move (random available cell)
  const computerMove = () => {
    let available = data
      .map((val, idx) => (val === "" ? idx : null))
      .filter((val) => val !== null)

    if (available.length === 0) return // no moves left

    let randomIndex = available[Math.floor(Math.random() * available.length)]
    data[randomIndex] = "O"
    box_array[randomIndex].current.innerHTML = `<img className='icon' src=${circle_icon} alt="circle" />`

    checkWin()
  }

  const checkWin = () => {
    if (data[0] === data[1] && data[1] === data[2] && data[2] !== "") {
      won(data[2])
    } else if (data[3] === data[4] && data[4] === data[5] && data[5] !== "") {
      won(data[5])
    } else if (data[6] === data[7] && data[7] === data[8] && data[8] !== "") {
      won(data[8])
    } else if (data[0] === data[3] && data[3] === data[6] && data[6] !== "") {
      won(data[6])
    } else if (data[1] === data[4] && data[4] === data[7] && data[7] !== "") {
      won(data[7])
    } else if (data[2] === data[5] && data[5] === data[8] && data[8] !== "") {
      won(data[8])
    } else if (data[0] === data[4] && data[4] === data[8] && data[8] !== "") {
      won(data[8])
    } else if (data[2] === data[4] && data[4] === data[6] && data[6] !== "") {
      won(data[6])
    } else if (!data.includes("")) {
      titleRef.current.innerHTML = "It's a Draw!"
      setLock(true)
    }
  }

  const won = (winner) => {
    setLock(true)
    if (winner === "X") {
      titleRef.current.innerHTML = `Congratulations 🎉: <img src=${cross_icon} alt="cross"/> wins`
    } else {
      titleRef.current.innerHTML = `Computer 🤖 wins: <img src=${circle_icon} alt="circle"/>`
    }
  }

  const reset = () => {
    setLock(false)
    data = ["", "", "", "", "", "", "", "", ""]
    titleRef.current.innerHTML = 'Tic Tac Toe In <span>React</span>'
    box_array.map((e) => {
      e.current.innerHTML = ""
    })
  }

  return (
    <div className="container">
      <h1 className="title" ref={titleRef}>
        Tic Tac Toe In <span>React</span>
      </h1>
      <div className="board">
        <div className="row1">
          <div className="boxes" ref={box1} onClick={(e) => playerMove(e, 0)}></div>
          <div className="boxes" ref={box2} onClick={(e) => playerMove(e, 1)}></div>
          <div className="boxes" ref={box3} onClick={(e) => playerMove(e, 2)}></div>
        </div>
        <div className="row2">
          <div className="boxes" ref={box4} onClick={(e) => playerMove(e, 3)}></div>
          <div className="boxes" ref={box5} onClick={(e) => playerMove(e, 4)}></div>
          <div className="boxes" ref={box6} onClick={(e) => playerMove(e, 5)}></div>
        </div>
        <div className="row3">
          <div className="boxes" ref={box7} onClick={(e) => playerMove(e, 6)}></div>
          <div className="boxes" ref={box8} onClick={(e) => playerMove(e, 7)}></div>
          <div className="boxes" ref={box9} onClick={(e) => playerMove(e, 8)}></div>
        </div>
      </div>
      <button className="reset" type="button" onClick={() => reset()}>
        Reset
      </button>
    </div>
  )
}

export default TicGame
