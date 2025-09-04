import React from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

const Home = () => {
  return (
    <div className='home-container'>
        <h1 className="home-heading">Games</h1>
        <div className="cards-container">
            <Link to="/emoji-game"  style={{ textDecoration: 'none' }} >
            <div className='cards'>
                <img src='https://res.cloudinary.com/do6gfsc8z/image/upload/v1756709815/f44fa4e27d470d3b6a41ca34dd87685e7465f380_fd05wv.png'
                     className='game-image'
                />
                <h1 className='cards-heading'>Emoji Game</h1>
            </div>
        </Link>
        <Link to="/rock-paper-scissors"  style={{ textDecoration: 'none' }} >
            <div className='cards'>
                <h1 className='cards-heading-rock'>ROCK PAPER SCISSOR</h1>
                <img src='https://res.cloudinary.com/do6gfsc8z/image/upload/v1756712979/Group_7469_i1yb6r.png'
                      className='game-image'
                />
            </div>
        </Link>
        <Link to="/memory-matrix"  style={{ textDecoration: 'none' }}>
            <div className='cards'>
                <h1 className='cards-heading-rock'>Memory Matrix</h1>
                <img src='https://res.cloudinary.com/do6gfsc8z/image/upload/v1756713229/memory_gde2je.png'
                      className='game-image'
                />
            </div>
        </Link>
        <Link to="/flip-card"  style={{ textDecoration: 'none' }}>
            <div className='cards'>
                <img src='https://res.cloudinary.com/do6gfsc8z/image/upload/v1756713444/animals_yfkoy3.png'
                        className='game-image'
                />
                <h1 className='cards-heading'>Card-Flip Memory game</h1>
            </div>
        </Link>
        <Link to="/tic-tac-toe"  style={{ textDecoration: 'none' }}>
            <div className='cards'>
                <h1 className='cards-heading'>Tic Tac Toe </h1>
                <img src='https://res.cloudinary.com/do6gfsc8z/image/upload/v1756808531/tic_e6tcbc.webp'
                        className='game-image'
                />
                
            </div>
        </Link>
        </div>
    </div>
  )
}

export default Home