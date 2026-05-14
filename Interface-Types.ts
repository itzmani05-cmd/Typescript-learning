// interface User{
//     name:string;
//     ids:number;
// }

interface User{
    name:string;
    ids?:number;
}

const user:User={
    name:"Manikandan",
    ids:0,
}

console.log(user);

// type Data={
//     name:string,
//     age:number
// }


//here, the age is optional, if the field is optional then we use ?before the :
type Data={
    name:string,
    age?:number
}

const user2:Data={name:"Manikandan",age:20};
const user3:Data={name:"Premkumar"};
user3.name="Manikandan";

console.log(user2);
console.log(user3);

//readonly is once we assign the value for the field, then we dont change that value.
interface UserAccount{
    readonly name:string,
    age:number
}

const userAcc: UserAccount={
    name:"Manikandan",
    age:25
}

console.log(userAcc);

// userAcc.name="Divyesh";

type UserAcc={
    readonly name:string,
    age:number
}

const userAccount: UserAcc={
    name:"Manikandan",
    age:25
}

console.log(userAccount);

//extend in interface
interface Person{
    name:string;
}
interface Employee extends Person{
    employeeId:number;
}
const emp: Employee={
    employeeId:2,
    name:"Manikandan"
}

console.log(emp);

//here extends is not used, instead we use Union-intersection,
type Persons={
    name:string;
}

type Employees={
    employeeId:number;
}

//whether we use & or | based on the needs.
const employee:Persons & Employees={
    employeeId:3,
    name:"Manikandan"
};
console.log(employee);


