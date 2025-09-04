import { useState } from 'react'
import {RiCloseLine} from 'react-icons/ri'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import EmojiCard from './EmojiCard'
import NavBar from './NavBar'
import WinOrLoseCard from './WinOrLoseCard'

import './index.css'
import { Link } from 'react-router-dom'
import { LuArrowLeft } from "react-icons/lu";

const EmojiGame = ({ emojisList }) => {
  const [clickedEmojisList, setClickedEmojisList] = useState([])
  const [isGameInProgress, setIsGameInProgress] = useState(true)
  const [topScore, setTopScore] = useState(0)

  const resetGame = () => {
    setClickedEmojisList([])
    setIsGameInProgress(true)
  }

  const finishGameAndSetTopScore = currentScore => {
    setTopScore(prevTopScore => (currentScore > prevTopScore ? currentScore : prevTopScore))
    setIsGameInProgress(false)
  }

  const clickEmoji = id => {
    const isEmojiPresent = clickedEmojisList.includes(id)
    const clickedEmojisLength = clickedEmojisList.length

    if (isEmojiPresent) {
      finishGameAndSetTopScore(clickedEmojisLength)
    } else {
      if (emojisList.length - 1 === clickedEmojisLength) {
        finishGameAndSetTopScore(emojisList.length)
      }
      setClickedEmojisList(prevList => [...prevList, id])
    }
  }

  const getShuffledEmojisList = () => {
    return [...emojisList].sort(() => Math.random() - 0.5) // copy to avoid mutating props
  }

  const renderEmojisList = () => {
    const shuffledEmojisList = getShuffledEmojisList()
    return (
      <ul className="emojis-list-container">
        {shuffledEmojisList.map(emojiObject => (
          <EmojiCard
            key={emojiObject.id}
            emojiDetails={emojiObject}
            clickEmoji={clickEmoji}
          />
        ))}
      </ul>
    )
  }

  const renderScoreCard = () => {
    const isWon = clickedEmojisList.length === emojisList.length
    return (
      <WinOrLoseCard
        isWon={isWon}
        onClickPlayAgain={resetGame}
        score={clickedEmojisList.length}
      />
    )
  }

  return (
    <div className="app-container">
      <NavBar
        currentScore={clickedEmojisList.length}
        isGameInProgress={isGameInProgress}
        topScore={topScore}
      />
      <div className='top-container'>
        <Link to="/" style={{ textDecoration: 'none' }}>
           <div className="back-button-emoji" >
            <LuArrowLeft className="back-icon" />
            <p className="back-text" >
             Back
           </p>
           </div>
        </Link>
        <div className='popup-container'>
                
                <Popup
                  modal
                  trigger={<button className='trigger-button-emoji'>Rules</button>}
                  closeOnEscape
                  window
                  
                >
                  {close => (
                    <div className="popup-body">
        
                      <div className='rules-container'>
                        <h1 className='rules-heading'  >Rules</h1 >
                        <ul className='rules-list-container'>  
                          <li className="rules-list-item">User should be able to see the list of Emojis</li>
                          <li className="rules-list-item">When the user clicks any one of the Emojis for the first time, then the count of the score should be incremented by 1 and the list of emoji cards should be shuffled.</li>
                          <li className="rules-list-item">This process should be repeated every time the user clicks on an emoji card.</li>
                          <li className="rules-list-item">When the user clicks all Emoji cards without clicking any of it twice, then the user will win the game.</li>
                          <li className="rules-list-item">When the user clicks on the same Emoji for the second time, then the user will lose the game.</li>
                          <li className="rules-list-item">Once the game is over, the user will be redirected to the results page.</li>
                        </ul >
                      </div>
                      <button className='close-button' type="button" onClick={() => close()}>
                        <RiCloseLine />
                      </button>
                      
                    </div>
                  )}
                </Popup>
            </div>
      </div>

      <div className="emoji-game-body">
        {isGameInProgress ? renderEmojisList() : renderScoreCard()}
      </div>
    </div>
  )
}

export default EmojiGame
