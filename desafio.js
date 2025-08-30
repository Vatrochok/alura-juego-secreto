// Funciones del desafio

// Función Hola Mundo
function HolaMundo() {
    console.log("Hola Mundo");
}

// Función Hola + Nombre
function Saludo(nombre) {
    console.log("Hola " + nombre);
}

// Función Suma de Dos Números
function dobleNumero(num1,num2){
    let suma = parseFloat(num1)+parseFloat(num2);
    console.log("La suma de los dos números es " + suma);
}

// Función Promedio de Dos Números
function promedio3Numeros(num1,num2,num3) {
    let promedio = parseFloat((num1+num2+num3)/3);
    console.log("El promedio de los tres números es " + promedio);
}

// Función que determina que número es mayor de dos números
function numeroMayor(num1,num2) {
    if(num1>num2){
        console.log("El número " + num1 + " es mayor que el número " + num2);
    }else if (num2 > num1){
        console.log("El número " + num2 + " es mayor que el número " + num1);
    }else{
        console.log("El número " + num1 + " es igual al número " + num2);
    }
}

// Función que determina el doble de un número
function numeroDoble(num) {
    // console.log("El resultado de multplicar el número " + num + " por si mismo es " + parseFloat(num*num));
    return num * 2;
}

HolaMundo();
Saludo("Iván");
dobleNumero(45,45);
promedio3Numeros(1,2,3);
numeroMayor(8,0);
console.log(numeroDoble(32));

// Crea una función que calcule el índice de masa corporal (IMC) de una persona
// a partir de su altura en metros y peso en kilogramos, que se recibirán como parámetros.

function personaIMC(altura,peso) {
    const IMC = 0;
    IMC = (peso)/(altura * altura);
    return IMC;
}

console.log(personaIMC(1.65,90));

// Crea una función que calcule el valor del factorial de un número pasado como parámetro.

function valorFactorial(num) {
    let res = 1;
    if (num === 0 || num === 1) {
        res = 1;
    }else{
        for ( let i=1; i <= num ; i++){
            res *=i;
        }
        }
    return res;
    }

console.log(res);

// Crea una función que convierta un valor en dólares, pasado como parámetro, y devuelva el valor equivalente en reales(moneda brasileña,
// si deseas puedes hacerlo con el valor del dólar en tu país). Para esto, considera la cotización del dólar igual a R$4,80.

function convUSDAMN(dolares) {
    let vDolarEnPesos = 18.00;
    return dolares*vDolarEnPesos;
}

console.log("El valor en pesos mexicanos es igual a " + convUSDAMN(1000));