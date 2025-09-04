import React from 'react'
import './index.css'

const Card = ({id, cardData, onCardFlip}) => {
  return (
    <div className={`card ${cardData?.status && 'flipped'} ${cardData?.status}`} 
         onClick={() => !cardData?.status && onCardFlip(id)}>
        <img src={cardData?.image} alt="pokemon" className='card-image'/>
    </div>
  )
}

export default Card