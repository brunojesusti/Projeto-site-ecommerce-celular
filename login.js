// Precisamos realizar o login 

// etapas 

//1 capturar o valor digitado pelo pessoa no input 

// 2 realziar o if e else desses valores 




function validar (){ 

const valorinserido1 = document.getElementById("email").value;
const valorinserido2 = document.getElementById("senha").value;
const campo = document.getElementById("campo");

 
if (valorinserido1 == "gabriel@g" && valorinserido2=="1234") {
    // document.getElementById("Òla").innerText = "seja bem vindo"
    window.location.href = "home.html"
}
else{ 
    // document.getElementById("senha ou amail incorreto").innerText = "tente novamente"
    // campo.style.border = "2px solid red";
    alert("deu ruim")

}
}