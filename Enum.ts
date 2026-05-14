enum Status{
    Pending, //index:0
    InProgress, //index:1
    Done,   //index:2
}

const taskStatus:Status=Status.InProgress;
console.log(taskStatus); //the output is 1


enum CardinalDirections{
    North, East, South, West
}

let currentDirection =CardinalDirections.North;
console.log(currentDirection); //output: 0


//in the enum, we use string in the field, then every field must assign the value
enum Direction{
    North="North",
    East="East",
    South="South",
    West=56,
}
console.log(Direction.West);


enum numericValues{
    North=1, //index:1
    East,   //index:2
    South=5, //index:5
    West //index:6
}

console.log(numericValues.West);
