exports.GameVO = function (choice) {
  this.choice = choice;
};

exports.CHOICES = {
  ROCK: 'Piedra',
  PAPER: 'Papel',
  SCISSORS: 'Tijeras'
};

exports.GameResultVO = function (result, playerChoice, computerChoice) {
  this.result = result;
  this.playerChoice = playerChoice;
  this.computerChoice = computerChoice;
};

exports.RESULTS = {
  WIN: 'Ganaste',
  LOSE: 'Perdiste',
  DRAW: 'Empate'
};

exports.GameStateVO = function ({ playerScore, computerScore, rounds }) {
  this.playerScore = playerScore;
  this.computerScore = computerScore;
  this.rounds = rounds;
};
