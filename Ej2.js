        const numeros = [3, 18, 7, 22, 5, 11, 100, 1, 45, 8];
        const pares = numeros.filter(
            P => P % 2 === 0
        );
        const impares = numeros.filter(
            I => I % 2 === 1
        );
        console.log(pares);
        console.log(impares);

let sumatotal = 0;
let numero = 0;     
 
while ( numero < numeros.length) {
    sumatotal += numeros[numero];

        console.log("la suma total es de:", sumatotal );
}
        let Nota = prompt;
switch (true){
    case (Nota >=0 && Nota <= 4):
    console.log("Insuficiente");
    break;
    
     case (Nota === 5):
    console.log("Suficiente");
    break;
    
     case (Nota === 6):
    console.log("Bien");
    break;

     case ( Nota === 7 && Nota === 8):
    console.log("Notable");
    break;

     case (Nota === 9 && Nota === 10):
    console.log("Sobresaliente");
    break
}
    
        