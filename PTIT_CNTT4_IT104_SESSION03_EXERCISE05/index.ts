let fistName:string = "vu"
let lastName:string = "tien"
let fullName:string 
const chuCaiDau = (str:string):string =>{
    return str.charAt(0).toUpperCase()+ str.slice(1)
}
fullName = chuCaiDau(fistName)+ " "+ chuCaiDau(lastName);
console.log(fullName);
