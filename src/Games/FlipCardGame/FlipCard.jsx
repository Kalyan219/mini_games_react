import React from 'react'
import {RiCloseLine} from 'react-icons/ri'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import './index.css'
import { Link } from 'react-router-dom'
import { LuArrowLeft } from "react-icons/lu";
import FlipGame from './FlipGame'



const FlipCard = () => {
  return (
    <div className='flip-card-container'>
        <div className='top-container-flip'>
                <Link to="/" style={{ textDecoration: 'none' }}>
                   <div className="back-button-flip" >
                    <LuArrowLeft className="back-icon" />
                    <p className="back-text" >
                     Back
                   </p>
                   </div>
                </Link>
                <div className='popup-container'>
                        
                        <Popup
                          modal
                          trigger={<button className='trigger-button-flip'>Rules</button>}
                          closeOnEscape
                          window
                          
                        >
                          {close => (
                            <div className="popup-body">
                
                              <div className='rules-container'>
                                <h1 className='rules-heading'  >Rules</h1 >
                                <ul className='rules-list-container'>  
                                  <li className="rules-list-item">When the game is started, the user should be able to see the list of cards that are shuffled and turned face down.</li>
                                  <li className="rules-list-item">Users should be able to compare only two cards at a time.</li>
                                  <li className="rules-list-item">When a user starts the game, the user should be able to see the timer running.</li>
                                  <li className="rules-list-item">The timer starts from 2 minutes.</li>
                                  <li className="rules-list-item">If the two cards have the same image, they remain face up; if not, they should be flipped face down again after a short 2 seconds.</li>
                                  <li className="rules-list-item">When the user is not able to find all the cards before the timer ends, the game should end and redirect to the "Time Up" page.</li>
                                  <li className="rules-list-item">If the user finds all the matching cards before the timer ends, the user should be redirected to the results page.</li>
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
        
        <FlipGame />
        
    </div>
  )
}

export default FlipCard