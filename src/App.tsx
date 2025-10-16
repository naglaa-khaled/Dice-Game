import { useState } from "react";
import StartGame from "./pages/StartGame";
import GamePlay from "./pages/GamePlay"

function App() {
  //state
  const [isGameStarted, setIsGameStarted] = useState(false);
  //functions
  const toggleGamePlay = () => {
    setIsGameStarted((prev) => !prev);
  }
  return <>{isGameStarted ? <GamePlay /> : <StartGame toggle={toggleGamePlay } />}</>;
}

export default App;
