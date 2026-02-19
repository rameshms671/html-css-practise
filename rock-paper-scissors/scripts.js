const score = JSON.parse(localStorage.getItem('score')) || { win: 0, lose: 0, tie: 0 };

const playGame = (userMove) => {
  const computerMove = getComputerMove();
  let result = '';
  if (userMove === 'Rock') {
    if (computerMove === 'Rock') {
      result = 'tie';
    } else if (computerMove === 'Paper') {
      result = 'lose';
    } else if (computerMove === 'Scissors') {
      result = 'win';
    }
  } else if (userMove === 'Paper') {
    if (computerMove === 'Rock') {
      result = 'win';
    } else if (computerMove === 'Paper') {
      result = 'lose';
    } else if (computerMove === 'Scissors') {
      result = 'lose';
    }
  } else if (userMove === 'Scissors') {
    if (computerMove === 'Rock') {
      result = 'lose';
    } else if (computerMove === 'Paper') {
      result = 'win';
    } else if (computerMove === 'Scissors') {
      result = 'tie';
    }
  }

  if (result === 'win') {
    score.win++;
  } else if (result === 'lose') {
    score.lose++;
  } else if (result === 'tie') {
    score.tie++;
  }

  localStorage.setItem('score', JSON.stringify(score));

  document.querySelector('.js-result')
    .innerHTML = result === 'tie' ? `Tie.` : `You ${result}.`;

  document.querySelector('.js-moves')
    .innerHTML = `You ${getImageElement(userMove)} - ${getImageElement(computerMove)} Computer`;

  updateResult();
}

const getComputerMove = () => {
  const randomNumber = Math.random();
  let computerMove = '';
  if (randomNumber > 0 && randomNumber <= 1 / 3) {
    computerMove = 'Rock';
  } else if (randomNumber <= 2 / 3) {
    computerMove = 'Paper';
  } else {
    computerMove = 'Scissors';
  }

  return computerMove;
}

const reset = () => {
  score.win = 0;
  score.lose = 0;
  score.tie = 0;
  localStorage.removeItem('score');
  updateResult();
}

const updateResult = () => {
  document.querySelector('.js-score')
    .innerHTML = `Wins: ${score.win}, Losses: ${score.lose}, Ties: ${score.tie}`;
}

const getImageElement = (move) => {
  let imageElement = '';
  if (move === 'Rock') {
    imageElement = '<img src="images/rock-emoji.png" >';
  } else if (move === 'Paper') {
    imageElement = '<img src="images/paper-emoji.png" >';
  } else if (move === 'Scissors') {
    imageElement = '<img src="images/scissors-emoji.png" >';
  }
  return imageElement;
}