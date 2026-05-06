const count = document.querySelector(".count > span");
const gamefield = document.querySelector("#gamefield");
const gamectx = gamefield.getContext("2d");
const startBtn = document.querySelector(".start");
const countInfo = document.querySelector(".count__info");

const grid_size = 10;
const grid_width = 30;
const grid_height = grid_width;
let game_speed = 250;
let counter = 0;

let food_tiles = {
  x: Math.floor(Math.random() * grid_width),
  y: Math.floor(Math.random() * grid_height),
};

const snake = [
  { x: 2, y: 0 },
  { x: 1, y: 0 },
  { x: 0, y: 0 },
];

const snake_movement_vector = { x: 1, y: 0 };

gamefield.width = grid_width * grid_size;
gamefield.height = grid_width * grid_size;

let tickInterval;

function reset() {
  counter = 0;
  count.textContent = 0;
  game_speed = 250;
  snake.length = 0;
  snake.push({ x: 2, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 0 });

  snake_movement_vector.x = 1;
  snake_movement_vector.y = 0;
  spownFood();
}

function spownFood() {
  food_tiles.x = Math.floor(Math.random() * grid_width);
  food_tiles.y = Math.floor(Math.random() * grid_height);
}
window.onkeydown = keyDownHandler;

function keyDownHandler(e) {
  switch (e.keyCode) {
    case 37:
      if (snake_movement_vector.x !== 1) {
        snake_movement_vector.x = -1;
        snake_movement_vector.y = 0;
      }
      break;
    case 38:
      if (snake_movement_vector.y !== 1) {
        snake_movement_vector.x = 0;
        snake_movement_vector.y = -1;
      }
      break;
    case 39:
      if (snake_movement_vector.x !== -1) {
        snake_movement_vector.x = 1;
        snake_movement_vector.y = 0;
      }
      break;
    case 40:
      if (snake_movement_vector.y !== -1) {
        snake_movement_vector.x = 0;
        snake_movement_vector.y = 1;
      }
      break;
    case 80:
      if (tickInterval) {
        clearInterval(tickInterval);
        tickInterval = null;
      } else {
        tickInterval = setInterval(tick, game_speed);
      }
  }
}

function renderFood() {
  gamectx.fillStyle = "#ff0040";
  gamectx.fillRect(
    food_tiles.x * grid_size,
    food_tiles.y * grid_size,
    grid_size - 1,
    grid_size - 1,
  );
}

function renderSnake() {
  gamectx.fillStyle = "#00ff6a";
  snake.forEach((pixel) => {
    gamectx.fillRect(
      pixel.x * grid_size,
      pixel.y * grid_size,
      grid_size - 1,
      grid_size - 1,
    );
  });
}

function snakeMove() {
  let next_position = {
    x: snake[0].x + snake_movement_vector.x,
    y: snake[0].y + snake_movement_vector.y,
  };

  snake.unshift(next_position);

  if (next_position.x == food_tiles.x && next_position.y == food_tiles.y) {
    spownFood();
    counter++;
    count.textContent = counter;
    if (counter % 3 === 0 && game_speed > 50) {
      game_speed -= 50;
      clearInterval(tickInterval);
      tickInterval = setInterval(tick, game_speed);
    }
  } else {
    snake.pop();
  }
  if (checkWallCollision()) {
    clearInterval(tickInterval);
    countInfo.classList.remove("hidden");
    countInfo.textContent = `Вы набрали ${counter} очков.`;
    countInfo.onclick = () => {
      countInfo.classList.add("hidden");
    };
  }
}

function checkWallCollision() {
  const head = snake[0];
  return (
    head.x >= grid_width || head.x < 0 || head.y >= grid_height || head.y < 0
  );
}

function tick() {
  gamectx.clearRect(0, 0, grid_width * grid_size, grid_height * grid_size);
  snakeMove();
  renderSnake();
  renderFood();
}

startBtn.addEventListener("click", () => {
  counter = 0;
  clearInterval(tickInterval);
  reset();
  tickInterval = setInterval(tick, game_speed);
  countInfo.classList.add("hidden");
});
