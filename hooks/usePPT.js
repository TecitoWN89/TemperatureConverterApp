import { useState } from 'react';
import GameUtil from '../utils/PPTUtil';
import { GameVO, GameStateVO } from '../valueobjects/PPTVO';

const useGame = () => {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);

  const [gameState, setGameState] = useState(
    new GameStateVO({
      playerScore: 0,
      computerScore: 0,
      rounds: 0
    })
  );

  const { applyRound, resetState } = GameUtil();

  function playGame(choice) {
    const playerSelection = new GameVO(choice); 
    const { newState, snapshot } = applyRound(gameState, playerSelection.choice);

    setPlayerChoice(snapshot.player);
    setComputerChoice(snapshot.cpu);
    setResult(snapshot.result);

    setGameState(newState);
  }

  function restart() {
    setGameState(resetState());
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult(null);
  }

  return {
    playerChoice,
    computerChoice,
    result,
    playGame,
    gameState,
    restart, 
  };
};

export default useGame;
