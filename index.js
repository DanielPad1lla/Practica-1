//Task 1

const nombre = "Daniel";
let edad = 14;
let mayorEdad = false;

console.log("Mi nombre es ", nombre);
console.log("Mi edad es ", edad);
console.log("¿Es mayor de edad?", mayorEdad);

//Task 2

let num1 = 6;
let num2 = 7;

console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 / num2);

//Task 3

const nota1 = 9;
const nota2 = 8;
const nota3 = 6;

const prom = (nota1 + nota2 + nota3)/3;

console.log("Tu promedio es: ", prom);

//Task 4

let dolColon = 8.75*60;

console.log("¿Quieres saber cuánto equivalen 60 dólares a colones? Pues si no quieres no me importa, porque es: ", dolColon);

//Pregunta Reflexiva

let texto = "Hola Mundo";
let num = 1;

console.log("La suma de un número y una letra es: ", texto + num);

//Vi que el código concatenaba el número y el texto. No los suma porque no interpretaba al texto como un número (porque mi variable es texto va) pero al intentar "sumar" los valores solo los concatenaba.