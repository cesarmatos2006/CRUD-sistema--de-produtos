async function salvarProdutos() {
    const nome = document.getElementById("nome").ariaValueMax;
    const preco = parseFloat(document.getElementById("preco").value);
    const categoria = document.getElementById("categoria").value;

    if(!nome || preco <= 0){
        alert("Preco invalido ou nome vazio!");
    }

    await fetch("http://localhost:3000/produtos", {
        method: "POST",
        headers: { "Content-type":"application/json"},
        body: JSON.stringify({ nome,preco,categoria })
    });

    listarProdutos();
}

async function listarProdutos() {
    const res = await fetch("http://localrost:3000/produtos");
    const produtos = await res.json();

    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    produtos.forEach(p => {
        const li = document.createElement("li");

        const precoFormatado = p.preco.toFixed(2);

        li.innerHTML = `
        ${p.nome} - R$ ${p.precoFormatado} - ${p.categoria}
        <button onclick="editar(${p.id})">Editar</button>
        <button onclick="deletar(${p.id})">Excluir</button>
        `;

        lista.appendChild(li);
    });
}

async function deletar(id) {
    await fetch(`http://localhost:3000/produtos/${id}`, {
        method: "DELETE"
    });

    listarProdutos();
}

async function editar(id) {
    const nome = prompt("Novo nome:");
    const preco = parseFloat(prompt("Novo preco"));
    const categoria = prompt("Nova categoria:");

    if(!nome || preco <= 0) {
        alert("Dados invalidos");
        return;
    }

    await fetch(`https://localhost:3000/produtos/${id}`, {
        method: "PUT",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({nome, preco, categoria})
    });

    listarProdutos();
}