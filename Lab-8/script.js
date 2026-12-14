// 1.1Вивести всі види змінних з їх типами. Як мінімум мають бути об'єкт, масив, рядок, число, функція. var varString...
var varString = 'Nazarii';
var varNumber = 18;
var varObject = {name: "Nazarii"};
var varArray = [10, 20, 30];
var varFunction = function() {};
var varBoolean = true;
var varUndefined;
var varNull = null;
console.log(varString, typeof varString);
console.log(varNumber, typeof varNumber);
console.log(varObject, typeof varObject);
console.log(varArray, typeof varArray);
console.log(varFunction, typeof varFunction);
console.log(varBoolean, typeof varBoolean);
console.log(varUndefined,typeof varUndefined);
console.log(varNull, typeof varNull);

// 1.2 Для рядка і числа поміняти значення так, щоб їх типи помінялися.
varString = 25;
varNumber = '18';
console.log(varString, typeof varString);
console.log(varNumber, typeof varNumber);

// 1.3 Порівняти між собою рядок і число з "однаковими" значеннями.
var text = '18';
var number = 18;
console.log(text == number);
console.log(text === number);

// 1.4 Простими способами зашифрувати / дешифрувати числову інформацію
var a = 10;
var y = 23
var c = a * y;
var d = c / y;
console.log('Початкове число', a);
console.log('зашифроване число', c);
console.log('розшифроване число', d);

// 2.1 Запистити код в консолі браузера/NodeJS. Яким буде результат виконання?
var foo = 1; 
function bar() { 
    if (!foo) { 
        var foo = 10; 
    } 
    //alert(foo); 
} 
bar();
// 2.2 Якщо результатом виконання коду буде число відмінне від 10, виправити помилку. Виправити мінімальною кількістю операцій.
var a = 1;
function b() {
  a = 10;
  return;
  //function a() {}
}
b ();
console.log(a);

// 3.1Наведіть приклади з використанням унарних, бінарних, тернарних операторів (якомога більше різних операторів)
// 1
var x = 5;
console.log(-x);
console.log(+x);
console.log(++x);
console.log(--x);
console.log(!x);
console.log(typeof x);
console.log(~x);
//2
var x1 = 5;
var x2 = 6;
console.log(x1 + x2);
console.log(x1 - x2);
console.log(x1 * x2);
console.log(x1 / x2);
console.log(x1 % x2);
console.log(x1 > x2);
console.log(x1 < x2);
console.log(x1 >= x2);
console.log(x1 <= x2);
console.log(x1 == x2);
console.log(x1 === x2);
console.log(x1 != x2);
console.log(x1 !== x2);
console.log(x1 > 3 && x2 > 10);
console.log(x1 > 3 || x2 > 10);
console.log(x1 & x2);
console.log(x1 | x2); 
console.log(x1 ^ x2);
//3
var age = 12;
console.log(age >= 10 ? "більше 10 років": "меньше 10 років");

//Написати скріпт використовуючи метод concat() на тему:
var start = "Нехай завжди";
console.log(start.concat(' буде сонце'));
console.log(start.concat(' буде небо'));
console.log(start.concat(' буде мама'));
console.log(start.concat(' буду я'));

//Знайти неперервний підмасив масиву , сума елементів якого є максимальною.
var number = [-2,3,-1, 4, -5, 2];
var maxSum = number[0];
var bestStart = 0;
var bestEnd = 0;
for (var i = 0; i < number.length; i++) {
  var sum = 0;
  for (var j = i; j < number.length; j++) {
    sum = sum + number[j];
    if (sum > maxSum) {
      maxSum = sum;
      bestStart = i;
      bestEnd = j;
    }
  }
}
console.log('масив.', number);
console.log('максимальна сума.', maxSum);
console.log('підмасів.', number.slice(bestStart, bestEnd + 1));

//жах
function addNumbers(a, b) {
  var i = a.length - 1;
  var j = b.length - 1;
  var carry = 0;
  var result = '';
  while (i >= 0 || j >= 0 || carry > 0) {
    var digit1 = i >= 0 ? Number(a[i]) : 0;
    var digit2 = j >= 0 ? Number(b[j]) : 0;

    var sum = digit1 + digit2 + carry;
    result = String(sum % 10) + result;
    carry = Math.floor(sum / 10);
    i --;
    j --;
  }
  return result;
}
console.log(addNumbers("12345678901234567890", "98765432109876543210"));

//....
function difference(arr1, arr2) {
  var result = arr1.slice();
  for (var i = 0; i < arr2.length; i++) {
    var index = result.indexOf(arr2[i]);
    if (index !== -1) {
      result.splice(index, 1);
    }
  }
  return result;
}
var arr1 = [1, 2, 2, 3, 4];
var arr2 = [2, 3];
console.log('перший масив ', arr1);
console.log('другий масив ', arr2);
console.log('різниця ', difference(arr1, arr2));