function CalculaIMC(){
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    let imc = peso / (altura * altura);
    
    document.getElementById("imc").textContent = "IMC = " + imc.toFixed(2);
    
    if(imc < 18.5){
        document.getElementById("imcResultado").textContent = "Abaixo do peso";
    }
    if(imc >= 18.5 && imc <= 24.9){
        document.getElementById("imcResultado").textContent = "Peso normal";
    }
    if(imc >= 25 && imc <= 29.9){
        document.getElementById("imcResultado").textContent = "Sobrepeso";
    }
    if(imc >= 30){
        document.getElementById("imcResultado").textContent = "Obesidade";
    }
}