import styled from "styled-components";
interface IProp {
  currentDice: number;
  rollDice:()=>void
}
const RollDice = ({ currentDice, rollDice }: IProp) => {
  return (
    <DiceContainer>
      <div className="dice" onClick={rollDice}>
        <img src={`/public/imgs/dice_${currentDice}.png`} alt="" />
      </div>
      <p>Click on Dice to roll</p>
    </DiceContainer>
  );
};

export default RollDice;
const DiceContainer = styled.div`
  margin-top: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  .dice {
    cursor: pointer;
  }
  p {
    font-weight: 500;
    font-size: 24px;
  }
`;
