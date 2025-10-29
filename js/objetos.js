debugger

function longitud(empleado){
    //const name = empleado.nombre
    empleado
    let long = 0
    for(let i=0; i< empleado.length;i++){
        long ++
    }
    return long
}
//const emp1 = { nombre: "ana", edad:25 }
//let leng = longitud(emp1)

function contarVocalEnProducto(producto, vocal) {
    const nombre = producto.nombre[i].toLowerCase()
    let cv = 0;
    for (let i = 0; i < nombre.length; i++) {
        if (nombre[i] == vocal) {
            cv++;
        }
    }
    return cv;
}
//const PRODUCTO = {nombre: "manzana", precio: 1.50}
//console.log(contarVocalEnProducto(PRODUCTO, "o")); 

function invertirNombre(persona){
    const nombre = persona.nombre
    let palabraInvertida = "";
for (i = nombre.length - 1; i >= 0; i--){
        palabraInvertida += nombre[i];
    }
    return palabraInvertida
}
//const PERSONA = {nombre: "Carlos", edad: 15}
//PERSONA.nombre = invertirNombre(PERSONA)
//console.log("nombre invertido", PERSONA)

function compararEmpleados(emp1, emp2){
    const long1 = longitud(emp1);
    const long2 = longitud(emp2);
    
    if (long1 > long2) {
        r = emp1.nombre + " tiene ", long1, " letras";
    } else{
        r = emp2.nombre + " tiene ", long2, " letras";
    }
        return r;
}
/*const empleado1 = {"nombre": "Jeampieres", "edad": 28}
const empleado2 = {"nombre": "Guillermo", "edad": 35}
console.log(compararEmpleados(empleado1, empleado2))*/

/*function iniciales(nombre) {
    let resultado = "";
    for (let i = 0; i < nombre.length; i++) {
        if (i === 0 || nombre[i - 1] === " ") {
        resultado += nombre[i].toUpperCase() + ".";
        }
    }
    return resultado
}*/

function obtenerInicialesCargo(empleado) {
    const palabras = empleado.cargo.split(" ");
    let iniciales = "";
    for (let i = 0; i < palabras.length; i++) {
        iniciales += palabras[i][0] + ".";
    }
    return iniciales;
}
/*const empleado = {nombre:"Luis Vicente", cargo: "Director General Académico"}
console.log(obtenerInicialesCargo(empleado));*/

function longitudArreglo(empleados){
    for(let i=0; i< empleados.length;i++){
        let emp = empleados[i]
        let long = longitud(emp)
        console.loge("la longitud de: " , emp.nombre, "es", long)
    }
}
/*const empleados = [
{ nombre: "carlos", edad: 25 },
{ nombre: "ana", edad: 20},
{ nombre: "Rosa", edad: 27}]
longitudArreglo(empleados)*/

/*---------------------------------------------------------------BLOQUE 2------------------------------------------------------------------------- */


function contarCaracteresEmpleados(empleados) {
    for (let i = 0; i < empleados.length; i++) {
        const emp = empleados[i];
        const long = longitud(emp);
        console.log(emp.nombre + " tiene: " + long + " caracteres");
    }
}
function contarVocalesEmpleados(empleados, vocal) {
    for (let i = 0; i < empleados.length; i++) {
        const emp = empleados[i];   
        const cv = contarVocalEnProducto(emp, vocal);
        console.log(emp.nombre + " tiene: " + cv + " vocales " + vocal);
    }
}
function invertirNombresEmpleados(empleados){
    for (let i = 0; i < empleados.length; i++) {
        const emp = empleados[i];   
        const inv = invertirNombre(emp);
        console.log("Nombre invertido de " + emp.nombre + " es: " + inv);
    }
}
function compararCiudades(empleados) {
    let ciudadLarga = '';
    let longitudMaxima = 0;
    
    for (let i = 0; i < empleados.length; i++) {
        const ciudadActual = empleados[i].ciudad;
        const longCiudad = longitud(ciudadActual);
        
        if (longCiudad > longitudMaxima) {
            longitudMaxima = longCiudad;
            ciudadLarga = ciudadActual;
        }
    }
    
    console.log(`La ciudad con más letras es '${ciudadLarga} 'tiene: (${longitudMaxima} letras).`);
}
function inicialesCargos(empleados){
    for (let i = 0; i < empleados.length; i++){
        const emp = empleados[i];
        const iniciales= obtenerInicialesCargo(emp);
        console.log("Las iniciales del cargo de " + emp.nombre + " son: " + iniciales);
    }
}


/*const empleados = [
    {nombre: "Ana", edad: 22, cargo: "Director General Académico", ciudad: "Barcelona"},
    {nombre: "Santiago", edad: 30, cargo: "Jefe de Laboratorio", ciudad: "Valencia"},
    {nombre: "Rosa", edad: 27, cargo: "Asistente Administrativo", ciudad: "Sevilla"},
    {nombre: "Luis", edad: 5, cargo: "Analista de Datos", ciudad: "Madrid"},
    {nombre: "Carla", edad: 28, cargo: "Gerente de Proyectos", ciudad: "Bilbao"},
    {nombre: "José", edad: 32, cargo: "Coordinador de Ventas", ciudad: "Zaragoza"},
    {nombre: "Marta", edad: 29, cargo: "Supervisora de Calidad", ciudad: "Málaga"}
]*/
//contarCaracteresEmpleados(empleados)
//contarVocalesEmpleados(empleados, "a")
//invertirNombresEmpleados(empleados)
//compararCiudades(empleados)
//inicialesCargos(empleados)  

/*---------------------------------------------------------------BLOQUE 3------------------------------------------------------------------------- */
function promedioNotas(empleados){
    let suma =0;
    let contador =0;    
    for (let i = 0; i < empleados.length; i++){
        let nota = empleados[i].nota;
        if (nota >= 70){
            suma += nota;
            contador++;
        }
    }
    const promedio = suma/contador;
    console.log("Promedio notas mayores o iguales a 70:", promedio);
    console.log("Cantidad de empleados con nota mayor o igual a 70:", contador);
}
function edadesErroneas(empleados){
    let c = 0;
    for (let i = 0; i < empleados.length; i++){
        let ed = empleados[i].edad;
        if (ed <= 0){
            c++;
        }
    }
    console.log( "cantidad de empleados con edad erronea:", c);
}
function promedioEdad(empleados){
    let cm = 0;
    let cmenor = 0;
    let cantMayor = 0;
    let cantMenor = 0;

    for (let i = 0; i < empleados.length; i++){
        if(empleados[i].edad > 18){
            cm += empleados[i].edad;
            cantMayor++;
        }else{
            cmenor += empleados[i].edad;
            cantMenor++;
        }
    }
    const promedioMayor = cantMayor/cm;
    const promedioMenor = cantMenor/cmenor;
    
    console.log("Promedio edad mayores:", promedioMayor);
    console.log("Promedio edad menores:", promedioMenor);
}
function multiplicarSalario(empleados){
    for (let i = 0; i < empleados.length; i++){
        let salario = empleados[i].salario;
        let resultado = "";
        for (let j = 1; j <= 10; j++) {
                resultado += `${salario} × ${j} = ${salario * j}\n`;
        }
        console.log(resultado);       
    }
}
function promedioSalarioParImpar(empleados){
    let sumaPar = 0;
    let sumaImpar = 0;
    let contadorPar = 0;
    let contadorImpar = 0;
    for (let i = 0; i < empleados.length; i++){
        let salario = empleados[i].salario;
        if (salario % 2 === 0){
            sumaPar += salario;
            contadorPar++;
        }else{
            sumaImpar += salario;
            contadorImpar++;
        }
    }
    const promedioPar = sumaPar/contadorPar;
    const promedioImpar = sumaImpar/contadorImpar;
    console.log("Promedio salarios pares:", promedioPar);
    console.log("Promedio salarios impares:", promedioImpar);
}
const empleados = [
    {nombre: "Ana", edad: 22, nota: 85, cargo: "Director General Académico", ciudad: "Barcelona", salario: 500},
    {nombre: "Santiago", edad: 30, nota: 90, cargo: "Jefe de Laboratorio", ciudad: "Valencia", salario: 700},
    {nombre: "Rosa", edad: 27, nota: 78, cargo: "Asistente Administrativo", ciudad: "Sevilla", salario: 300},
    {nombre: "Luis", edad: -5, nota: 88, cargo: "Analista de Datos", ciudad: "Madrid", salario: 250},
    {nombre: "Carla", edad: 28, nota: 92, cargo: "Gerente de Proyectos", ciudad: "Bilbao", salario: 800},
    {nombre: "José", edad: -32, nota: 50, cargo: "Coordinador de Ventas", ciudad: "Zaragoza", salario: 200},
    {nombre: "Marta", edad: 29, nota: 69, cargo: "Supervisora de Calidad", ciudad: "Málaga", salario: 450}
]
//promedioNotas(empleados)
//edadesErroneas(empleados)
//promedioEdad(empleados)
//multiplicarSalario(empleados) 
promedioSalarioParImpar(empleados)   

