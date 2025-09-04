import {useState} from 'react'
import {RiCloseLine} from 'react-icons/ri'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import {Link} from 'react-router-dom'
import { LuArrowLeft } from "react-icons/lu";

import GameOptions from './GameOptions'


import {
  Appcontainer,
  BackText,
  ResultContainer,
  OptionsContainer,
  Option,
  ScoreContainer,
  ScorePhrase,
  ScoreNumber,
  GameViewContainer,
  GameOptionsList,
  PopupContainer,
  TriggerButton,
  CloseButton,
  PopupBody,
  GameResultViewConatainer,
  SelectedOptionsContainer,
  GameUserOptionContainer,
  GameParticipantText,
  GameParticipantChoiceImage,
  ResultText,
  PlayAgainButton,
  BackIcon,
  BackButton,
  TopContainer,
  RulesContainer,
  RulesHeading,
  ListContainer,
  RulesListItem
} from './StyledComponents'

const gameStatusConstants = {
  inProgress: 'IN_PROGRESS',
  win: 'WIN',
  lost: 'LOST',
  draw: 'DRAW',
}

const RockPaperScissors = ({choicesList}) => {
  const [score, setScore] = useState(0)
  const [gameStatus, setGameStatus] = useState(gameStatusConstants.inProgress)
  const [userChoice, setUserChoice] = useState('')
  const [gameChoice, setGameChoice] = useState('')

  const getGameChoice = () => {
    const gameChoicesList = choicesList.map(choice => choice.id)
    const randomIndex = Math.floor(Math.random() * 3)
    return gameChoicesList[randomIndex]
  }

  const evaluteGame = (user, game) => {
    if (user === game) {
      setGameStatus(gameStatusConstants.draw)
    } else if (user === 'ROCK') {
      if (game === 'SCISSORS') {
        setGameStatus(gameStatusConstants.win)
        setScore(prev => prev + 1)
      } else {
        setGameStatus(gameStatusConstants.lost)
        setScore(prev => prev - 1)
      }
    } else if (user === 'PAPER') {
      if (game === 'ROCK') {
        setGameStatus(gameStatusConstants.win)
        setScore(prev => prev + 1)
      } else {
        setGameStatus(gameStatusConstants.lost)
        setScore(prev => prev - 1)
      }
    } else if (user === 'SCISSORS') {
      if (game === 'PAPER') {
        setGameStatus(gameStatusConstants.win)
        setScore(prev => prev + 1)
      } else {
        setGameStatus(gameStatusConstants.lost)
        setScore(prev => prev - 1)
      }
    }
  }

  const onClickSetUserChoice = id => {
    const game = getGameChoice()
    setUserChoice(id)
    setGameChoice(game)
    evaluteGame(id, game)
  }

  const onClickGoToGameView = () => {
    setGameStatus(gameStatusConstants.inProgress)
  }

  const renderGameInProgress = () => (
    <GameOptionsList>
      {choicesList.map(eachOption => (
        <GameOptions
          key={eachOption.id}
          eachOption={eachOption}
          onClickSetUserChoice={onClickSetUserChoice}
        />
      ))}
    </GameOptionsList>
  )

  const renderGameResultView = (resultText) => {
    const userChoiceObject = choicesList.find(choice => choice.id === userChoice)
    const gameChoiceObject = choicesList.find(choice => choice.id === gameChoice)

    return (
      <GameResultViewConatainer>
        <SelectedOptionsContainer>
          <GameUserOptionContainer>
            <GameParticipantText>You</GameParticipantText>
            <GameParticipantChoiceImage
              src={userChoiceObject.imageUrl}
              alt="your choice"
            />
          </GameUserOptionContainer>
          <GameUserOptionContainer>
            <GameParticipantText>Opponent</GameParticipantText>
            <GameParticipantChoiceImage
              src={gameChoiceObject.imageUrl}
              alt="opponent choice"
            />
          </GameUserOptionContainer>
        </SelectedOptionsContainer>
        <ResultText>{resultText}</ResultText>
        <PlayAgainButton type="button" onClick={onClickGoToGameView}>
          PLAY AGAIN
        </PlayAgainButton>
      </GameResultViewConatainer>
    )
  }

  const renderGameView = () => {
    switch (gameStatus) {
      case gameStatusConstants.inProgress:
        return renderGameInProgress()
      case gameStatusConstants.win:
        return renderGameResultView('YOU WON')
      case gameStatusConstants.lost:
        return renderGameResultView('YOU LOSE')
      case gameStatusConstants.draw:
        return renderGameResultView('IT IS DRAW')
      default:
        return null
    }
  }

  return (
    <>
    <Appcontainer>
      <TopContainer>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <BackButton>
          <BackIcon>
            <LuArrowLeft />
          </BackIcon>
        <BackText>Back</BackText>
        </BackButton>
      </Link>
      <PopupContainer>
        
        <Popup
          modal
          trigger={<TriggerButton type="button">Rules</TriggerButton>}
          closeOnEscape
          window

        >
         
          {close => (
            <PopupBody>

              
              <RulesContainer>
                <RulesHeading  >Rules</RulesHeading>
                <ListContainer>  
                  <RulesListItem>The game result should be based on user and user opponent choices</RulesListItem>
                  <RulesListItem>When the user choice is rock and his opponent choice is rock then the result will be IT IS DRAW</RulesListItem>
                  <RulesListItem>When the user choice is rock and his opponent choice is rock then the result will be YOU WON</RulesListItem>
                  <RulesListItem>When the user choice is Paper and his opponent choice is rock then the result will be YOU LOSE</RulesListItem>
                  <RulesListItem>When the user choice is paper and his opponent choice is paper then the result will be IT IS DRAW</RulesListItem>
                  <RulesListItem>When the user choice is scissors and his opponent choice is paper then the result will be YOU WON</RulesListItem>
                  <RulesListItem>When the user choice is rock and his opponent choice is scissors then the result will be YOU WON</RulesListItem>
                  <RulesListItem>When the user choice is paper and his opponent choice is scissors then the result will be YOU LOSE</RulesListItem>
                  <RulesListItem>When the user choice is paper and his opponent choice is paper then the result will be IT IS DRAW</RulesListItem>
                  <RulesListItem>When the result is YOU WON, then the count of the score should be incremented by 1</RulesListItem>
                  <RulesListItem>When the result is IT IS DRAW, then the count of the score should be the same</RulesListItem>
                  <RulesListItem>When the result is YOU LOSE, then the count of the score should be decremented by 1</RulesListItem>
                </ListContainer>
              </RulesContainer>
              <CloseButton type="button" onClick={() => close()}>
                <RiCloseLine />
              </CloseButton>
              
            </PopupBody>
          )}
        </Popup>
    </PopupContainer>
      </TopContainer>
      <ResultContainer>
        <OptionsContainer>
          <Option>
            ROCK
            <br />
            <br />
            PAPER
            <br />
            <br />
            SCISSORS
          </Option>
        </OptionsContainer>
        <ScoreContainer>
          <ScorePhrase>Score</ScorePhrase>
          <ScoreNumber>{score}</ScoreNumber>
        </ScoreContainer>
      </ResultContainer>

      <GameViewContainer>{renderGameView()}</GameViewContainer>
      
      
    </Appcontainer>
    
    </>
  )
}

export default RockPaperScissors
