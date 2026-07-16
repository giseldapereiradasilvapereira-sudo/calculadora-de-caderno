let text1 = document.querySelector(".text1").value
let text2 = document.querySelector(".text2").value
let Soma = document.querySelector(".soma")
let Subtração = document.querySelector(".subtração")
let Multiplicação = document.querySelector(".multiplicação")
let Divisão= document.querySelector(".divisão")

function soma(){
let text1 = document.querySelector(".text1").value
let text2 = document.querySelector(".text2").value

let resultado_soma = parseInt(text1)+parseInt(text2)

document.getElementById("resultado_soma").innerHTML ="Resultado: "+resultado_soma
}

function subtração(){
let text1 = document.querySelector(".text1").value
let text2 = document.querySelector(".text2").value

let resultado_soma = parseInt(text1)-parseInt(text2)

document.getElementById("resultado_soma").innerHTML ="Resultado: "+resultado_soma
}

function multiplicação(){
let text1 = document.querySelector(".text1").value
let text2 = document.querySelector(".text2").value

let resultado_soma = parseInt(text1)*parseInt(text2)

document.getElementById("resultado_soma").innerHTML ="Resultado: "+resultado_soma
}

function divisão(){
let text1 = document.querySelector(".text1").value
let text2 = document.querySelector(".text2").value

let resultado_soma = parseInt(text1)/parseInt(text2)

document.getElementById("resultado_soma").innerHTML ="Resultado: "+resultado_soma
}