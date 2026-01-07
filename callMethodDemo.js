//call method
const productInfo = {
  productDetails: function (rating, price) {
    return this.pid + " " + this.pName + " " + rating + " " + price;
  },
};
const product = {
  pid: 1001,
  pName: "realme",
};
console.log(productInfo.productDetails.call(product, 4, 30000));
