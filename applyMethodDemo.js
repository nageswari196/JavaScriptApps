//apply method
const studentInfo = {
  studentDetails: function (qualification, branch) {
    return this.rollno + " " + this.sName + " " + qualification + " " + branch;
  },
};
const student = {
  rollno: 1001,
  sName: "Nageswari",
};
console.log(studentInfo.studentDetails.apply(student, ["BTech", "CSE"]));
