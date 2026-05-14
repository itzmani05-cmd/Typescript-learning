//union -OR |
//intersection - AND &

// let value:string | number| boolean=true;
let inputVar: string | number = 45;

let value:{name:string,age:number}={
    name:"Manikandan",
    age:20
}

// or

let value1:{name:string}&{age:number}={
    name:"Manikandan",
    age:20
}
console.log(value);
console.log(value1);
console.log(inputVar);


