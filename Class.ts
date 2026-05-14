class Person{
    private name:string;
    public constructor(name:string){
        this.name=name;
    }
    public getName():string{
        return this.name;
    }
}

//this keyword in a class usually refers to the instance of the class

const person=new Person("Manikandan");
console.log(person.getName());


class Member{
    public constructor(private name:string){}
    public getName():string{
        return this.name;
    }
}

const member=new Member("Manikandan");
console.log(member.getName());


interface Shape{
    getArea:()=>number;
}


//rectangle->implements->shape
class Rectangle implements Shape{
    public constructor(protected readonly width:number, protected readonly height:number){}
    public getArea():number{
        return this.width*this.height;
    }
}

//square ->extends->rectangle
class Square extends Rectangle{
    public constructor(width:number){
        super(width, width);
    }
}

const react=new Rectangle(10,5);
console.log(react.getArea());

const squa=new Square(5);
console.log(squa.getArea());