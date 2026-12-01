//Função dos campos de texto
function sortear() {
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);
   
    //Barreira de segurança para não gerar loop infinito
    if (de >= ate) {
        alert('Campo "Do número" deve ser inferior ao campo "Até o número". Verifique!');
        return;
    }

    if (quantidade > (ate - de + 1)) {
        alert('Campo "Quantidade" deve ser menor ou igual ao intervalo informado no campo "Do número" até o campo "Até o número". Verifique!');
        return;
    }

    //Array
    let numeroSorteados = [];
    
    let numero;

    //Loop (for) - Estrutura de repetição
    //for (let i = 0; i < %5%; i++) {
    for (let i = 0; i< quantidade; i++) {
        numero = numeroAleatorio(de, ate);

        //Loop (while) - Verifica se o número já foi sorteado
        while (numeroSorteados.includes(numero)) {
            numero = numeroAleatorio(de, ate);
        }        

        numeroSorteados.push(numero);
        }

//Função (colocar informação na tela)
let resultado = document.getElementById('resultado');
resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados:${numeroSorteados}</label>`;
alterarBotaoReniciar();

}

//Função Math.random() para gerar número aleatório
function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

//Mudando o status do botão reiniciar
function alterarBotaoReniciar() {
    let botaoReiniciar = document.getElementById('btn-reiniciar');
    //Condicional (if/else)
    if (botaoReiniciar.classList.contains('container__botao-desabilitado')) {
        botaoReiniciar.classList.remove('container__botao-desabilitado');
        botaoReiniciar.classList.add('container__botao');
    } else {
        botaoReiniciar.classList.remove('container__botao');
        botaoReiniciar.classList.add('container__botao-desabilitado');
    }

}

//Função do botão reiniciar
function reiniciar() {
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>';
    alterarBotaoReniciar();

}