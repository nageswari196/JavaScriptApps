const bubbleGame = new Promise((resolve, reject) => {
  let num = Math.floor(Math.random() * 10) + 1;
  console.log(num);
  if (num >= 5) {
    resolve("High score");
  } else {
    reject("Low score");
  }
});
//call
bubbleGame
  .then((result) => {
    console.log(result);
  })
  .catch((res) => {
    console.log(res);
  });
