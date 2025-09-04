import React from 'react'
import {RiCloseLine} from 'react-icons/ri'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import './game.css'
import { Link } from 'react-router-dom'
import { LuArrowLeft } from "react-icons/lu";
import Game from './Game'

const MemoryMatrix = () => {
  return (
    <div className='game-container'>
        <div className='top-container'>
                        <Link to="/" style={{ textDecoration: 'none' }}>
                           <div className="back-button" type>
                            <LuArrowLeft className="back-icon" />
                            <p className="back-text" >
                             Back
                           </p>
                           </div>
                        </Link>
                        <div className='popup-container'>
                                
                                <Popup
                                  modal
                                  trigger={<button className='trigger-button'>Rules</button>}
                                  closeOnEscape
                                  window
                                  
                                >
                                  {close => (
                                    <div className="popup-body">
                        
                                      <div className='rules-container'>
                                        <h1 className='rules-heading'  >Rules</h1 >
                                        <ul className='rules-list-container'>  
                                          <li className="rules-list-item">In each level of the game, users should be able to see the grid with (N × N) size starting from 3, and the grid will highlight N cells in blue.</li>
                                          <li className="rules-list-item">The N highlighted cells will be picked randomly.</li>
                                          <li className="rules-list-item">The highlighted cells will remain N seconds for the user to memorize them.</li>
                                          <li className="rules-list-item">At this point, the user should not be able to perform any action.</li>
                                          <li className="rules-list-item">After N seconds, the grid will clear the N highlighted cells.</li>
                                          <li className="rules-list-item">At N seconds, the user can click on any cell.</li>
                                          <li className="rules-list-item">Clicking on a cell that was highlighted before will turn blue.</li>
                                          <li className="rules-list-item">Clicking on the other cells that were not highlighted before will turn red.</li>
                                          <li className="rules-list-item">The user should be promoted to the next level if they guess all N cells correctly in one attempt.</li>
                                          <li className="rules-list-item">The user should be taken to the results page if the user clicks on the wrong cell.</li>
                                          <li className="rules-list-item">If the user completed all the levels, then the user should be taken to the results page.</li>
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
        
        
        <Game />
        
    </div>
  )
}

export default MemoryMatrix