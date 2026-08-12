// Criando um lista de nomes

const listacel = ["samsung","motorola","iphone","nokia"]

// criando um mapeamento e executando uma açao
// lista => map => (funçao que mapeia a lista) => açao que o computador vai realizar para cada nome

listacel.map(  (itens )=>{
document.getElementById("master").innerHTML += `

<div class="pruduto">
<img id="imgproduto" src= "technology.png">
<p>${itens}</p> 
<button>compro</button>     
</div>


`;

}    )