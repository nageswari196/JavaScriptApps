//promises demo
const movieRating = new Promise((resolve, reject) => {
  let rating = 3;
  if (rating > 4) {
    resolve("good movie");
  } else {
    reject("waste of our time");
  }
});
//to call promise(execute)
movieRating
  .then((result) => {
    console.log(result);
  })
  .catch((res) => {
    console.log(res);
  });
