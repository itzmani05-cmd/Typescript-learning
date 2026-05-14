import { WebIdentityCredentials } from "aws-sdk";

function identity<T> (value:T):T{
    return value;
}
console.log(identity<string>("Manikandan"));
console.log(identity<number>(20));


function createPair<S,T>(value1:S,value2:T):[S,T]{
    return [value1,value2];
}
console.log(createPair<string, number>('Hello',42));


interface ApiResponse<T>{
    data:T;
    status:number;
    error?:string;
}

const userResponse:ApiResponse<{id:number, name:string}>={
    data:{
        id:2, name:"Manikandan"
    },
    status:200,
}
console.log(userResponse);




