// const { createElement } = require("react");

//1//Ways toprint in js
    console.log("hello");
    // alert("me")



   // 2 javascript cansole Api
//     console.log("hello, 4+6", "another log");
//    console.warn("This is warning");

//    console.error("This is an error");


   //3.javaScript Variables
   //What are variable
   //= Container to store data values

//    var number1 =34;
//    var number2 =45;
//    var number3 =56;
//    console.log(number1+ number2+number3)

  /* Media
   Query
   Listline */

   // 4. Data type in javascript
   //Number
//    var num1 = 455;
//    var num2 = 56.36;

//    // String 
//     var str1 ="this is string";
//     var str2 ="This is also a string";

//     //Object
//     var marks={
//         ravi:34,
//         shubham: 78,
//         Raj: 99.9
//     }

   // . .Bolleans
//    var a = true;
//    var b = false;
//    console.log(a,b)

// //    var und = undefined
//    var und 
//    console.log(und)

//    var n = null;
//    console.log(n);
 /*
   At a very high level,there are two of data typeof


   1.primitive datatypoes: undefined,null, number ., String ,boolean , symbol(unicl key)
   2.Referance data type:  Arrays and Objects



   &*/

//    var arr =[1,"babu",2,3,4]
//    console.log(arr);
//    console.log(arr[0]);
//    console.log(arr[1]);
//    console.log(arr[2]);
//    console.log(arr[3]);


// Operators in java Script
   // Arthematic opp,
/*
var a = 34;
var b = 65;
console.log("The value of a +b is ",a+b);
console.log("The value of a +b is ",a-b);
console.log("The value of a +b is ",a*b);
console.log("The value of a +b is ",a/b);
console.log("The value of a +b is ",a.b);
*/
  // Assignment opp

/*  var c = b;
  c+=2;
  c-=2;
  c*=2;
  c/=2;
  console.log(c);*/


  // COMPARISION OPP
  /*var x =45;
  var y =56;
  console.log(x==y);
  console.log(x<=y);
  console.log(x>=y);
  console.log(x<y);*/

  //LOGICAL OPP (or)
/*
  console.log(true || true  )
  console.log(true  || false  )
  console.log(false ||  true  )
  console.log(false ||  false  )
*/

  //LOGICAL OPP (and)
/*
  console.log(true && true  )
  console.log(true  && false  )
  console.log(false &&  true  )
  console.log(false &&  false  )
*/
  //LOGICAL OPP not
/*
  console.log( ! true  )
  console.log(! false  )
 
*/

// JAVA SCRIPT Function

// function avg(a ,b){
//     c = ( a+ b)/2;
//     return c;

// }
// // Dry = do not repeate youself


// c1= avg(4,6);
// c2 = avg (14., 16);
// console.log(c1 ,c2); 


// //CODITINAL IN JAVA SCRIPT

// var age = 18;
// //SINGLE IF 
// if (age >8){
//   console.log("you are not a kid");
// }
// IF ELSE CONDITUON

// if (age >18){
//   console.log("you are not a kid");
// }
// else{
//  console.log("you are  kid");
// }


// IF ELSE LADDER

// age =30;
// if (age > 32){
// console.log("you are not a kid")
// }
// else if(age >26){
//   console.log("Bacche nhi ho bde ho")
// }
// else if(age >23){
//   console.log(" yes Bacche nhi ho bde ho")
// }
// else if(age >18){
//   console.log("you are voating")
// }
// else {
//   console.log("Bacche ho")
// }
// console.log("End of ladder");



//LOOPS 

//FOR LOOP
//  var arr =[1,2,3,4,5,6,7];
//  console.log(arr); 
//  for (var i=0; i<arr.length;i++){
//   console.log(arr[i])
//  }

// var arr =[1,2,3,4,5,6,7];
// arr.forEach(function(element){
//   console.log(element)
// })


// var arr =[1,2,3,4,5,6,7];
// let j=0;
// const a= 0;
// a  ++;



// var arr =[1,2,3,4,5,6,7];
// let j=0;
// while (j<arr.length){
//   console.log(arr[j]);
//   j ++;
// }

// 
 

// arr =[1,2,3,4,5,6,7];
// let j=6;
// do{
//   console.log(arr[j]);
//   j++;
// }while (j<arr.length);



//BRAKING CONDITION

arr =[1,2,3,4,5,6,7];
for(var i=0; i<arr.length;i++){
  if (i==2){
    continue;
  }
  // console.log(arr[j])
}

let myArr = ["Fan", "camara", 34,null,true     ];

//Array Method

// console.log(myarr.length);



// myArr.push("harry");

// myArr.pop("harry");


// myArr.shift()

// myArr.unshift("harry")

// console.log(myArr);

// const newLen = myArr.unshift("harry")
// console.log(newLen);
// console.log(myArr);


// STRING METHODS IS JS

let myLovelystring ="Harry is a good boy";
// console.log(myLovelystring.length)
// console.log(myLovelystring.indexOf("good"))
// console.log(myLovelystring.lastIndexOf("good"))


// console.log(myLovelystring.slice(1,4))

// console.log(myLovelystring.replace("Harry" , "RAj"));

// d= myLovelystring.replace("Harry" , "Raj")
// d= d.replace("Good" , "bad")
// console.log(d,myLovelystring)




let myDate = new Date();
// console.log(myDate)
// console.log(myDate.getTime())
// console.log(myDate.getDay())
// console.log(myDate.getFullYear())
// console.log(myDate.getHours())
// console.log(myDate.getMinutes())




//DOM MANUPULATION

// METHODS
let elem = document.getElementById('click');
console.log(elem);

let elemClass = document.getElementsByClassName("container");
// console.log(elemClass);
// // elemClass[0].style.background = "yellow";
// elemClass[0].classList.add("bg-primary");
// elemClass[0].classList.add("text-success");
// console.log(elem.innerHTML);
// console.log(elem.innerText);



// console.log(elemClass[0].innerHTML);
// console.log(elemClass[0].innertext);


tn = document.getElementsByTagName('div')
console.log(tn)
createElement = document.createElement('p');
createElement.innerText = "This is a created para";
tn[0].appendChild(createElement);
createElement2= document.createElement('b');
createElement2.innerText = "This is a created bold";
tn[0].replaceChild(createElement2, createElement);
// removeChild(element);----> remove element