let num1: string
let num2: number
const checkChuyenSo = (value: string | number): boolean => {
    return !isNaN(Number(value))
}
const toNumber = (value: string|number):number=>{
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
        if(toNumber(n2)==0){
            return `khong chia duoc`
        }
        return toNumber(n1) / toNumber(n2)
    }
    return `gia tri khong hop le`
}
console.log(chia("3",2));

