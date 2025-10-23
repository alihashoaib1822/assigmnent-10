//QUESTION NO 1-----------------------------------------
  // Empty array of arrays
    var multiArray = [[], [], []];

    document.write("Empty multidimensional array created: " + JSON.stringify(multiArray));
//QUESTION NO 2-----------------------------------------
  var matrix = [
      [0, 1, 2, 3],
      [1, 0, 1, 2],
      [2, 1, 0, 1]
    ];

    document.write("<h3>Matrix:</h3>");
    for (var i = 0; i < matrix.length; i++) {
      document.write(matrix[i].join(" ") + "<br>");
    }
//QUESTION NO 3-----------------------------------------
  for (var i = 1; i <= 10; i++) {
      document.write(i + "<br>");
    }
//QUESTION NO 4-----------------------------------------
 var tableNumber = +prompt("Enter the number for multiplication table:");
    var tableLength = +prompt("Enter the length of the table:");

    document.write("<h3>Multiplication Table of " + tableNumber + "</h3>");

    for (var i = 1; i <= tableLength; i++) {
      document.write(tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>");
    }
//QUESTION NO 5-----------------------------------------
 var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

    for (var i = 0; i < fruits.length; i++) {
      document.write(fruits[i] + "<br>");
    }
//QUESTION NO 6-----------------------------------------
 document.write("<b>a. Counting:</b><br>");
    for (var i = 1; i <= 15; i++) {
      document.write(i + ", ");
    }

    document.write("<br><br><b>b. Reverse counting:</b><br>");
    for (var i = 10; i >= 1; i--) {
      document.write(i + ", ");
    }

    document.write("<br><br><b>c. Even:</b><br>");
    for (var i = 0; i <= 20; i += 2) {
      document.write(i + ", ");
    }

    document.write("<br><br><b>d. Odd:</b><br>");
    for (var i = 1; i <= 19; i += 2) {
      document.write(i + ", ");
    }

    document.write("<br><br><b>e. Series:</b><br>");
    for (var i = 2; i <= 20; i += 2) {
      document.write(i + "k, " );
    }
//QUESTION NO 7-----------------------------------------
 var A = ["cake", "apple pie", "cookie", "chips", "patties"];
    var search = prompt("Welcome to ABC Bakery! What do you want to order?").toLowerCase();
    var found = false;

    for (var i = 0; i < A.length; i++) {
      if (A[i] === search) {
        document.write(search + " is <b>available</b> at index " + i + " in our bakery.<br>");
        found = true;
        break;
      }
    }

    if (!found) {
      document.write("We are sorry. " + search + " is <b>not available</b> in our bakery.<br>");
    }
//QUESTION NO 8-----------------------------------------
 var A = [24, 53, 78, 91, 12];
    var largest = A[0];

    for (var i = 1; i < A.length; i++) {
      if (A[i] > largest) {
        largest = A[i];
      }
    }

    document.write("Array items: " + A.join(", ") + "<br>");
    document.write("The largest number is: <br> " + largest);
//QUESTION NO 9-----------------------------------------
var A = [24, 53, 78, 91, 12];
    var smallest = A[0];

    for (var i = 1; i < A.length; i++) {
      if (A[i] < smallest) {
        smallest = A[i];
      }
    }

    document.write("Array items: " + A.join(", ") + "<br>");
    document.write("The smallest number is: <br>" + smallest);
//QUESTION NO 10-----------------------------------------
  for (var i = 5; i <= 100; i += 5) {
      document.write(i + ", ");
      "<br>"
    }