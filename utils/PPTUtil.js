import { GameResultVO, GameStateVO, CHOICES, RESULTS } from '../valueobjects/PPTVO';

const GameUtil = () => {
  const choices = [CHOICES.ROCK, CHOICES.PAPER, CHOICES.SCISSORS];

  function getRandomChoice(rng = Math.random) {
    const randomIndex = Math.floor(rng() * choices.length);
    return choices[randomIndex];
  }

  function decideWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
      return new GameResultVO(RESULTS.DRAW, playerChoice, computerChoice);
    }
    const playerWins =
      (playerChoice === CHOICES.ROCK && computerChoice === CHOICES.SCISSORS) ||
      (playerChoice === CHOICES.SCISSORS && computerChoice === CHOICES.PAPER) ||
      (playerChoice === CHOICES.PAPER && computerChoice === CHOICES.ROCK);

    return playerWins
      ? new GameResultVO(RESULTS.WIN, playerChoice, computerChoice)
      : new GameResultVO(RESULTS.LOSE, playerChoice, computerChoice);
  }

  const getWinner = decideWinner;

  /**
   * 
   * @param {GameStateVO} prevState  
   * @param {string} playerChoice   
   * @param {Object} [opts]
   * @param {() => number} [opts.rng]  
   * @returns {{ newState: GameStateVO, snapshot: { player: string, cpu: string, result: string } }}
   */
  function applyRound(prevState, playerChoice, opts = {}) {
    const rng = opts.rng ?? Math.random;

    const cpuChoice = getRandomChoice(rng);

    const resultVO = decideWinner(playerChoice, cpuChoice);

    let p = prevState.playerScore;
    let c = prevState.computerScore;

    if (resultVO.result === RESULTS.WIN) p += 1;
    else if (resultVO.result === RESULTS.LOSE) c += 1;

    const rounds = (prevState.rounds ?? 0) + 1;

    const newState = new GameStateVO({
      playerScore: p,
      computerScore: c,
      rounds
    });

    const snapshot = {
      player: playerChoice,
      cpu: cpuChoice,
      result: resultVO.result
    };

    return { newState, snapshot };
  }

  function resetState() {
    return new GameStateVO({
      playerScore: 0,
      computerScore: 0,
      rounds: 0
    });
  }

  return { getRandomChoice, decideWinner, getWinner, applyRound, resetState };
};

export default GameUtil;
