import { log } from "node:console";

let Username: string="Manikandan";

let age: number =20;

let isActive: boolean= true;

let empty: null = null;
let notAssigned: undefined = undefined;

let fruits:string[] = ["Apple","Orange","Grapes"];
let nums:number[]=[1,2,3,4];

//tuples
let person:[string,number]=["Manikandan",20];

//special types
let value:any="Hello";
console.log(value);
value=3;
console.log(value);
value=false;
console.log(value);

let input: unknown="Hey";
if(typeof input =='string'){
    input.toLowerCase();
}
input=3;
input=true;
console.log(input);

console.log(person);
console.log(nums);
console.log(fruits);
console.log(empty);
console.log(age);
console.log(isActive);
console.log(notAssigned);
console.log(Username);

function add(num1:number,num2:number):void{
    console.log(num1+num2);
}

function multiple(num1:number,num2:number):number{
    return num1*num2;
}

function throwError(message:string):never{
    throw new Error(message);

}

function infiniteLoop():never{
    while(true){}
}