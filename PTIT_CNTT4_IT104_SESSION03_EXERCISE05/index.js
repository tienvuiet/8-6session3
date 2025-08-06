"use strict";
let fistName = "vu";
let lastName = "tien";
let fullName;
const chuCaiDau = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
};
fullName = chuCaiDau(fistName) + " " + chuCaiDau(lastName);
console.log(fullName);
