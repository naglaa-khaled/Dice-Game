import styled from "styled-components";
import Button from "../components/Button";

interface IGameProp {
  toggle: () => void;
}
const StartGame = ({ toggle }: IGameProp) => {
  return (
    <Container>
      <div>
        <img src="/public/imgs/dices 1.png" alt="" />
      </div>
      <div className="content">
        <h1>DICE GAME</h1>
        <Button text="Play Now" onClick={toggle} />
      </div>
    </Container>
  );
};

export default StartGame;

const Container = styled.div`
  max-width: 1180px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 5px;
  height: 100vh;
  .content h1 {
    font-weight: 700;
    font-style: Bold;
    font-size: 96px;
    white-space: nowrap;
  }
`;

