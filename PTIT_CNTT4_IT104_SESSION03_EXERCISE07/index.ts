let cau: string = "banana"
const locTrung = (str:string):string=>{
     let result = "";
     for(let i = 0 ; i< str.length; i++){
        if(!result.includes(str[i])){
            result+= str[i]
        }
     }
     return result;
}
console.log(locTrung(cau));
