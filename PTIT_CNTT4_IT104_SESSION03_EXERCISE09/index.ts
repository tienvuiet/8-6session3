let num1: string
let num2: number
const checkChuyenSo = (value: string | number): boolean => {
    return !isNaN(Number(value))
}
const toNumber = (value: string | number): number => {
    return Number(value);
}
const cong = (n1: number | string, n2: number | string): number | string => {
    if (checkChuyenSo(n1) && checkChuyenSo(n2)) {
        return toNumber(n1) + toNumber(n2)
    }
    return `gia tri khong hop le`
}
const tru = (n1: number | string, n2: number | string): number | string => {
    if (checkChuyenSo(n1) && checkChuyenSo(n2)) {
        return toNumber(n1) - toNumber(n2)
    }
    return `gia tri khong hop le`
}
const nhan = (n1: number | string, n2: number | string): number | string => {
    if (checkChuyenSo(n1) && checkChuyenSo(n2)) {
        return toNumber(n1) * toNumber(n2)
    }
    return `gia tri khong hop le`
}
const chia = (n1: number | string, n2: number | string): number | string => {
    if (checkChuyenSo(n1) && checkChuyenSo(n2)) {
        if (toNumber(n2) == 0) {
            return `khong chia duoc`
        }
        return toNumber(n1) / toNumber(n2)
    }
    return `gia tri khong hop le`
}

const luyThua = (n1: number | string, n2: number | string): number | string => {
    if (checkChuyenSo(n1) && checkChuyenSo(n2)) {
        return Math.pow(toNumber(n1), toNumber(n2))
    }
    return `gia tri khong hop le`
}
const sqrt = (n1: number | string, n2: number | string): number | string => {
    if (checkChuyenSo(n1) && checkChuyenSo(n2)) {
        return Math.pow(toNumber(n1), 1 / toNumber(n2))
    }
    return `gia tri khong hop le`
}
const factorial = (n1: number | string): number | string => {
    if (checkChuyenSo(n1)) {
        if (toNumber(n1) === 0 || toNumber(n1) === 1) {
            return 1;
        }
        return toNumber(n1) * (factorial(toNumber(n1) - 1) as number);
    }
    return `gia tri khong hop le`;
}

const Click = (operator: string) => {
  const input1 = (document.getElementById("input1") as HTMLInputElement).value;
  const input2 = (document.getElementById("input2") as HTMLInputElement).value;
  const resultDiv = document.getElementById("result")!;

  let result: number | string;

  switch (operator) {
    case "+": result = cong(input1, input2); break;
    case "-": result = tru(input1, input2); break;
    case "*": result = nhan(input1, input2); break;
    case "/": result = chia(input1, input2); break;
    case "^": result = luyThua(input1, input2); break;
    case "√": result = sqrt(input1, input2); break;
    case "!": result = factorial(input1); break;
    default:
      resultDiv.innerText = "Phép toán không hỗ trợ.";
      return;
  }

  resultDiv.innerText = `Kết quả: ${result}`;
}