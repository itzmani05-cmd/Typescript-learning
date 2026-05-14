var Status;
(function (Status) {
    Status[Status["Pending"] = 0] = "Pending";
    Status[Status["InProgress"] = 1] = "InProgress";
    Status[Status["Done"] = 2] = "Done";
})(Status || (Status = {}));
var taskStatus = Status.InProgress;
console.log(taskStatus); //the output is 1
var CardinalDirections;
(function (CardinalDirections) {
    CardinalDirections[CardinalDirections["North"] = 0] = "North";
    CardinalDirections[CardinalDirections["East"] = 1] = "East";
    CardinalDirections[CardinalDirections["South"] = 2] = "South";
    CardinalDirections[CardinalDirections["West"] = 3] = "West";
})(CardinalDirections || (CardinalDirections = {}));
var currentDirection = CardinalDirections.North;
console.log(currentDirection); //output: 0
//in the enum, we use string in the field, then every field must assign the value
var Direction;
(function (Direction) {
    Direction["North"] = "North";
    Direction["East"] = "East";
    Direction["South"] = "South";
    Direction[Direction["West"] = 56] = "West";
})(Direction || (Direction = {}));
console.log(Direction.West);
var numericValues;
(function (numericValues) {
    numericValues[numericValues["North"] = 1] = "North";
    numericValues[numericValues["East"] = 2] = "East";
    numericValues[numericValues["South"] = 5] = "South";
    numericValues[numericValues["West"] = 6] = "West"; //index:6
})(numericValues || (numericValues = {}));
console.log(numericValues.West);
