"use strict";
let num1;
let num2;
const checkChuyenSo = (value) => {
    return !isNaN(Number(value));
};
const toNumber = (value) => {
    return Number(value);
};
const cong = (n1, n2) => {
    if (checkChuyenSo(n1) && checkChuyenSo(n2)) {
        return toNumber(n1) + toNumber(n2);
    }
    return `gia tri khong hop le`;
};
const tru = (n1, n2) => {
    if (checkChuyenSo(n1) && checkChuyenSo(n2)) {
        return toNumber(n1) - toNumber(n2);
    }
    return `gia tri khong hop le`;
};
const nhan = (n1, n2) => {
    if (checkChuyenSo(n1) && checkChuyenSo(n2)) {
        return toNumber(n1) * toNumber(n2);
    }
    return `gia tri khong hop le`;
};
const chia = (n1, n2) => {
    if (checkChuyenSo(n1) && checkChuyenSo(n2)) {
        if (toNumber(n2) == 0) {
            return `khong chia duoc`;
        }
        return toNumber(n1) / toNumber(n2);
    }
    return `gia tri khong hop le`;
};
console.log(chia("3", 2));
