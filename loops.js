// //
// // //loops in js
// // //for loop

// // for (i = 1; i <= 10; i++) {
// //   console.log("i value:" + i);
// // }
// // //while loop to print 1-10 numbers
// // //intialization
// // let j = 1;
// // while (j <= 10) {
// //   console.log("i value is:" + j);
// //   j++;
// // }
// // //do-while loop
// // let k = 1;
// /do {
// //   console.log("i value:" + k);
// //   k++;
// // } while (k <= 10);
// //
// // //looops in advanced javascript(ES-6)
// //for-in and for-of
// //these loops are used to get data from iterables(array,object,string)
//let productNames = ["realme", "vivo", "infinix", "iphone"];

//for (let names of productNames) {
//for-of  to retrieve array
//console.log(names);
//}
// let empInfo = {
//   eId: 1001,
//   ename: "Nagi",
//   esal: 50000,
// };
// for (let info in empInfo) {
//   //for-in   to retrieve object elements
//   console.log(empInfo[info]);
let clg = "Vignan";
for (let char of clg) {
  console.log(char);
}
let clg1 = "Vignan";
for (let char in clg) {
  console.log(clg[char]);
}
