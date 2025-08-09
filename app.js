//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
const amigos = []

function adicionarAmigo() {
   let input = document.getElementById("amigo")
    let nome = input.value.trim();
    if (nome == '') {
        alert('Coloque um nome!')
    } 

    amigos.push(nome);
}

function limparCampo() {
    nome = document.getElementById('amigo');
    nome.value = '';
}