//bind method
const movieInfo = {
  heroineName: "Eleven",
  villanName: "Vecna",
  movieDetails: function () {
    return this.heroineName + " " + this.villanName;
  },
};
const friends = {
  heroineName: "MadMax",
  villanName: "Henry",
};
const movieCharacters = movieInfo.movieDetails.bind(friends);
console.log(movieCharacters());
