import React from 'react'
import {RiCloseLine} from 'react-icons/ri'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import './index.css'
import { Link } from 'react-router-dom'
import { LuArrowLeft } from "react-icons/lu";
import TicGame from './TicGame'




const TicTacToe = () => {
  return (
    <div>
      
        <div className='top-container'>
                <Link to="/" style={{ textDecoration: 'none' }}>
                   <div className="back-button-tic" >
                    <LuArrowLeft className="back-icon" />
                    <p className="back-text" >
                     Back
                   </p>
                   </div>
                </Link>
                <div className='popup-container'>
                        
                        <Popup
                          modal
                          trigger={<button className='trigger-button-tic'>Rules</button>}
                          closeOnEscape
                          window
                          
                        >
                          {close => (
                            <div className="popup-body">
                
                              <div className='rules-container'>
                                <h1 className='rules-heading'  >Rules</h1 >
                                <ul className='rules-list-container'>  
                                  <li className="rules-list-item strong">Game Board:</li>
                                  <li className="rules-list-item">The game is played on a 3 × 3 grid.</li>
                                  <li className="rules-list-item strong">Players:</li>
                                  <li className="rules-list-item">Two players take turns: One uses X , The other uses O</li>
                                  <li className="rules-list-item strong">Starting Move:</li>
                                  <li className="rules-list-item">Usually, Player X goes first (but players can agree who starts).</li>
                                  <li className="rules-list-item strong">Turns:</li>
                                  <li className="rules-list-item">Players take turns placing their mark (X or O) in an empty square.</li>
                                  <li className="rules-list-item">A square cannot be changed once marked.</li>
                                  <li className="rules-list-item strong">Winning the Game:</li>
                                    <li className="rules-list-item">The first player to get 3 of their marks in a row (up, down, across, or diagonally) is the winner.</li>
                                    <li className="rules-list-item">If all 9 squares are filled and neither player has 3 in a row, the game is a draw.</li>
                                    <li className="rules-list-item strong">Game End:</li>
                                    <li className="rules-list-item">The game ends when there is a winner or a draw.</li>
                                    <li className="rules-list-item">Players can then choose to start a new game.</li>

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
        <TicGame />
    </div>
  )
}

export default TicTacToe