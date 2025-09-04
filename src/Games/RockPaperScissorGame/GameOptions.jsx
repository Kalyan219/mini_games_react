import {OptionImage, OptionListItem, GameOptionButton} from './StyledComponents'

const GameOptions = props => {
  const {eachOption, onClickSetUserChoice} = props
  const {imageUrl, id} = eachOption
  const userChoice = () => {
    onClickSetUserChoice(id)
    console.log(id)
  }

  return (
    <OptionListItem>
      <GameOptionButton
        type="button"
        onClick={userChoice}
        data-testid={`${id.toLowerCase()}Button`}
      >
        <OptionImage src={imageUrl} alt={id} />
      </GameOptionButton>
    </OptionListItem>
  )
}
export default GameOptions
