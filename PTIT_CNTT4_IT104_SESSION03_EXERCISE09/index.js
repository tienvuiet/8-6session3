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
const luyThua = (n1, n2) => {
    if (checkChuyenSo(n1) && checkChuyenSo(n2)) {
        return Math.pow(toNumber(n1), toNumber(n2));
    }
    return `gia tri khong hop le`;
};
const sqrt = (n1, n2) => {
    if (checkChuyenSo(n1) && checkChuyenSo(n2)) {
        return Math.pow(toNumber(n1), 1 / toNumber(n2));
    }
    return `gia tri khong hop le`;
};
const factorial = (n1) => {
    if (checkChuyenSo(n1)) {
        if (toNumber(n1) === 0 || toNumber(n1) === 1) {
            return 1;
        }
        return toNumber(n1) * factorial(toNumber(n1) - 1);
    }
    return `gia tri khong hop le`;
};
const Click = (operator) => {
    const input1 = document.getElementById("input1").value;
    const input2 = document.getElementById("input2").value;
    const resultDiv = document.getElementById("result");
    let result;
    switch (operator) {
        case "+":
            result = cong(input1, input2);
            break;
        case "-":
            result = tru(input1, input2);
            break;
        case "*":
            result = nhan(input1, input2);
            break;
        case "/":
            result = chia(input1, input2);
            break;
        case "^":
            result = luyThua(input1, input2);
            break;
        case "√":
            result = sqrt(input1, input2);
            break;
        case "!":
            result = factorial(input1);
            break;
        default:
            resultDiv.innerText = "Phép toán không hỗ trợ.";
            return;
    }
    resultDiv.innerText = `Kết quả: ${result}`;
};
