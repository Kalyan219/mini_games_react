import styled from 'styled-components'

export const OptionImage = styled.img`
  width: 170px;
  height: 170px;
`

export const OptionListItem = styled.li`
  list-style-type: none;
  display: flex;
`

export const GameOptionButton = styled.button`
  outline: none;
  cursor: pointer;
  background-color: transparent;
  border: none;
`

export const Appcontainer = styled.div`
  background-color: #223a5f;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  
`


export const ResultContainer = styled.div`
  padding: 20px;
  border: 2px solid #ffffff;
  border-radius: 10px;
  width: 55%;
  height: 160px;
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  align-items: center;
  
`
export const OptionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  
  
`
export const Option = styled.h1`
  font-size: 16px;
  font-family: 'Roboto';
  font-weight: 700;
  color: #ffffff;
`
export const ScoreContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 130px;
  background-color: #ffffff;
  padding-left: 30px;
  padding-right: 30px;
  border-radius: 10px;
`
export const ScorePhrase = styled.p`
  font-size: 16px;
  font-family: 'Roboto';
  font-weight: 700;
  color: #223a5f;
`
export const ScoreNumber = styled.p`
  font-size: 28px;
  font-family: 'Roboto';
  font-weight: 700;
  color: #223a5f;
`
export const GameViewContainer = styled.div`
  width: 45%;
  height: 100vh;
  display: felx;
  justify-content: center;
  align-items: center;
  
`
export const GameOptionsList = styled.ul`
  padding-left: 0px;
  margin-left: 0px;
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  max-width: 480px;
  flex-wrap: wrap;
`
export const PopupContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  
  
  
`
export const TriggerButton = styled.button`
  font-size: 16px;
  font-family: 'Roboto';
  font-weight: 400;
  color: #223a5f;
  padding: 8px 15px;
  margin: 8px;
  background-color: #ffffff;
  border: none;
  border-radius: 8px;
  outline: none;
  cursor: pointer;
`
export const CloseButton = styled.button`
  border: none;
  cursor: pointer;
  outline: none;
  background-color: transparent;
`
export const PopupImage = styled.img`
  width: 40%;
  align-self: center;
`
export const PopupBody = styled.div`
  
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px;
  border-radius: 10px;
  position: fixed;
  top: 20px;
  left: 20px;
  width: 80vw;   /* full window width */
  height: 70vh;  /* full window height */
  background: #fff; /* background color */
  z-index: 9999;
  padding: 20px;
  overflow-y: auto; /* enable scroll if content is long */
`
export const GameResultViewConatainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  max-width: 600px;
  height: 60vh;
`
export const SelectedOptionsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 80%
  max-width: 600px;
`
export const GameUserOptionContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
export const GameParticipantText = styled.p`
  font-size: 20px;
  font-family: 'Roboto';
  font-weight: 700;
  color: #ffffff;
`
export const GameParticipantChoiceImage = styled.img`
  width: 170px;
  height: 170px;
`
export const ResultText = styled.p`
  font-size: 24px;
  font-family: 'Roboto';
  font-weight: 700;
  color: #ffffff;
  text-align: center;
`
export const PlayAgainButton = styled.button`
  font-size: 16px;
  width: 30%;
  
  font-family: 'Roboto';
  font-weight: 600;
  color: #223a5f;
  padding: 6px 7px;
  margin: 8px;
  background-color: #ffffff;
  border: none;
  border-radius: 6px;
  outline: none;
  cursor: pointer;
`
export const TopContainer = styled.div`
  padding: 4px;
  border-bottom: 1px solid #ffffff;
  
  width: 55%;
  height: 60px;
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  align-items: center;
  
`
export const BackButton = styled.div`
  display: flex;
  align-items: center;
  
  
  cursor: pointer;
  border-radius: 5px;
  
  
  height: 50px;
  width: 90px;
`

export const BackText = styled.p`
  font-size: 13px;  
  font-family: 'Roboto';
  font-weight: 400;
  color: #ffffff;
  align-self: flex-start;
  
  cursor: pointer;
`

export const BackIcon = styled.div`
  width: 24px;
  height: 24px;
  color: white;
  
`

export const RulesContainer = styled.div`
  display: flex;  
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  margin-left: 20px;  
  font-family: 'Roboto';
  color: #223a5f; 
  font-size: 16px;
  font-weight: 400; 
  line-height: 1.5;
  
  padding-left: 20px;
  border-radius: 10px;
  border: 2px solid #223a5f;
  width: 100%;
`
export const RulesHeading = styled.h1`
  font-size: 24px;  
  font-family: 'Roboto';
  font-weight: 700;
  color: #223a5f; 
  text-align:end;
  margin-bottom: 10px;
`

export const ListContainer = styled.ul`  
  padding-left: 20px; 
  margin-top: 0px;
`
export const RulesListItem = styled.li`
  margin-bottom: 8px;
  font-size: 20px;
`