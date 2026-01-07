//this keyword-used to represent current object
const empInfo = {
  firstName: "Nageswari",
  lastName: "Kondru",
  empDetails: function () {
    return this.firstName + " " + this.lastName;
  },
};
console.log(empInfo.empDetails());
