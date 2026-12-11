/*  var city = prompt("Enter city name.")
if (city == "karachi" || city == "Karachi") {
    alert("Welcome to the city of lights")
} else {
    alert("welcome to one of the most beautiful city of Pakistan")
}  */

    /* var gender = prompt("Please enter your gender:")
    if(gender == "male" || gender == "Male"){
        alert("Good Morning Sir")
    }else if (gender == "female" || gender == "Female"){
        alert("Good Morning Ma'am")
    }else{
        alert('Please Enter a Valid gender')
    } */

/* var trafficSignal = prompt("Whats the signal right now?")

if (trafficSignal == "red") {
    alert("Must Stop!")
    
} else if(trafficSignal == "yellow"){
    alert("Ready To move..")
    
} else if(trafficSignal == "green"){
    alert("Move Now..")
}else{
    alert("What type of traffic signal is this? Stuuupid(respectfully)..Please enter red, yellow or green")
} */

/* var fuelA = prompt("How many liter fuel is left in your car?")

if (fuelA <= 0.25) {

    alert("Please refill the fuel in your car")
}else if(fuelA <= 0.5){

    alert("You are running on low fuel")
}else if(fuelA <= 1){
    alert("You have sufficient fuel for 10min")
}else{
    alert("You have enough fuel to drive for a long time")
} */



/*     var a = 4;
if (++a === 5){
alert("given condition for variable a is true");
}
var b = 82;
if (b++ === 83){
alert("given condition for variable b is true");
}
var c = 12;
if (c++ === 13){
alert("condition 1 is true");
}
if (c === 13){
alert("condition 2 is true");
}
if (++c < 14){
alert("condition 3 is true");
}
if(c === 14){
alert("condition 4 is true");
}
 */
// condition for "b" and condition 1 and 3 are not true
// cuz b is 82 and will be 83 after the increment 
// and c is 12 (cond 1)and will be 13 after the increment
// (cond 3)after condition 2 cond 3 is = 14 not <14 
// so condition 1 and 3 are not true



/* var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
alert("The cost equals");
}
 if (true){
alert("True");
}
if (false){
alert("False");
} */

//  if("car" < "cat"){
// alert("car is smaller than cat");
// }

//-------------------------------------------------------
 
/* 
var maths = +prompt("Enter your Maths marks");
var english = +prompt("Enter your English marks");
var physics = +prompt("Enter your Science marks");

var totalMarks = 300;
var obtainedMarks = maths + english + physics;
var percentage = (obtainedMarks / totalMarks) * 100;

var grade;
var remarks;
 if (maths > 100 || english > 100 || physics > 100) {
    alert("invalid marks entered");
     obtainedMarks = 0;
     percentage = 0;
     grade = "F";
     remarks = "Sorry, you have failed";
}else if (percentage >= 90) {
     grade = "A+";
     remarks = "Excellent";
} else if (percentage >= 80) {
     grade = "A";
     remarks = "very Good";
} else if (percentage >= 70) {
     grade = "B";
     remarks = "Good";
} else if (percentage >= 60) {
     grade = "C";
     remarks = "You need to improve";
} else if (percentage < 60) {
    grade = "F";    
    remarks = "Sorry, you have failed";
}

document.write(`
    <h1>Mark Sheet</h1> <br><br>

    <h3>Total Marks: 300</h3>
    <h3>obtained Marks: ${obtainedMarks}</h3>
    <h3>Percentage: ${percentage.toFixed(2)}%</h3>
    <h3>Grade: ${grade}</h3>
    <h3>Remarks: ${remarks}</h3> 
    `); */

    
   /*  var sN = prompt("Enter a number between 1 and 10:") ;
    if (sN == 6) {
        alert("Bingo! Correct answer")
    }else if (sN == 7) {
        alert("Close enough to the correct answer")
    }else if (sN == 5) {
        alert("Close enough to the correct answer")
    }else{
        alert("Try again!")
    } */


       /*  var number = +prompt("Enter the number to check if it is divisible by 3 or not:")

        if (number % 3 == 0) {
            alert(number + " is divisible by 3")
        }else{
            alert(number + " is not divisible by 3")
        }  */
/* 
            var number = +prompt("Enter the number to check if it is even or odd:")
            if (isNaN(number)) {
                alert("Please enter a valid number")
            }
        else if (number % 2 == 0) {  
            alert(number + " is even")
        }else if (number % 2 != 0) {
            alert(number + " is odd")
        }  */


           /*  var T = +prompt("Enter the temperature in Celsius :")
            
            if (T >= 70){
                alert("You Living on the Sun? Please enter a valid temperature")

            }else if (T >= 40 ) {
                alert("It is too hot outside.")
            } else if (T > 30) {
                alert("The Weather today is Normal.")
            } else if (T > 20) {
                alert("Today's Weather is cool.")
            } else if (T > 10) {
                alert("WOW! Today's weather is so Cool.")
            }  else if (T <= 10) {
                alert("It's very cold outside.")
            }else{
                alert("Please enter a valid temperature")
            } */

                /*  var firstNumber = +prompt("Enter the first number:")
                var secondNumber = +prompt("Enter the second number:")
                var operation = prompt("Enter the operation (+, -, *, /, %):")

                var result;

                if (operation == "+") { 
                    result = firstNumber + secondNumber;
                } else if (operation == "-") {
                    result = firstNumber - secondNumber;
                } else if (operation == "*") {
                    result = firstNumber * secondNumber;
                } else if (operation == "/") {
                    result = firstNumber / secondNumber;
                } else if (operation == "%") {
                    result = firstNumber % secondNumber;
                } else {
                    alert("Invalid operation")
                }

                alert("The result is: " + result.toFixed(2));  */

                