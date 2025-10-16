import NumberSelector from "../components/NumberSelector";
import TotalScore from "../components/TotalScore";
import styled from "styled-components";
import RollDice from "../components/RollDice";
import { useState } from "react";
import Button from "../components/Button";
import Rules from "../components/Rules";

const GamePlay = () => {
  // State
  const [score, setScore] = useState(0);
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);
  const [currentDice, setCurrentDice] = useState(1);
  const [error, setError] = useState("");
  const [showRules,setShowRules]=useState(false)

  const generateRondomNumber = (max: number, min: number) => {
    return Math.floor(Math.random() * (max - min)) + min;
  };
  const rollDice = () => {
    if (!selectedNumber) {
      setError("You have not selected any number ");
      return;
    }
    setError("");
    const rondomNumber = generateRondomNumber(7, 1);
    setCurrentDice(() => rondomNumber);

    if (selectedNumber === rondomNumber) {
      setScore((prev) => prev + rondomNumber);
    } else {
      setScore((prev) => prev - 2);
    }
    setSelectedNumber(null);
  };
  const resetScore = () => {
    setScore(0);
  };
  return (
    <MainContainer>
      <div className="top_section">
        <TotalScore score={score} />
        <NumberSelector
          setError={setError}
          error={error}
          selectedNumber={selectedNumber}
          setSelectedNumber={setSelectedNumber}
        />
      </div>
      <RollDice currentDice={currentDice} rollDice={rollDice} />
      <div className="btn">
        <Button text="Reset Score" isOutline={true} onClick={resetScore} />
        <Button onClick={()=>setShowRules((prev)=>!prev)} text={showRules?"Hide Rules":"Show Rules"}  />
      </div>
      {showRules&&<Rules/>}
    </MainContainer>
  );
};

export default GamePlay;
const MainContainer = styled.main`
  padding-top: 70px;
  margin-bottom:40px;
  .top_section {
    display: flex;
    align-items: end;
    justify-content: space-around;
  }
  .btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 40px;
  }
`;
