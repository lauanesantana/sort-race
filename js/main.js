/* main.js: liga a tela com as funcoes do dados.js
   aqui eu so preparo os vetores de entrada com oq o usuario escolheu
   ordenar, medir e fazer os graficos eh de outra parte do trabalho (marquei no final onde entra) */


/* pego os elementos da pagina uma vez so, pra nao ficar procurando toda hora */
const form = document.getElementById("form-config");
const selectTipo = document.getElementById("tipo");
const campoArquivo = document.getElementById("campo-arquivo");
const inputArquivo = document.getElementById("arquivo");
const infoArquivo = document.getElementById("info-arquivo");
const inputTamanhos = document.getElementById("tamanhos");
const mensagem = document.getElementById("mensagem");
const preview = document.getElementById("preview-vetores");

/* se a pessoa pediu no sistema pra ter menos animacao, eu paro os carrinhos da pista */
const pistaSvg = document.getElementById("pista-svg");
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    pistaSvg.pauseAnimations();
}

/* guardo o vetor do arquivo aqui pra nao ler o .txt de novo a cada clique */
let vetorDoArquivo = null;


/* mostrar ou esconder o campo de arquivo
   so faz sentido aparecer quando o tipo escolhido eh "arquivo" */
selectTipo.addEventListener("change", function(){
    if(selectTipo.value === "arquivo"){
        campoArquivo.classList.remove("escondido");
    } else {
        campoArquivo.classList.add("escondido");
    }
});


/* leio o arquivo assim que ele eh escolhido */
inputArquivo.addEventListener("change", async function(){
    mensagem.textContent = "";
    vetorDoArquivo = null;

    /* se a pessoa cancelou a escolha, nao tem oq ler */
    if(inputArquivo.files.length === 0){
        infoArquivo.textContent = "Nenhum arquivo carregado.";
        return;
    }

    try{
        vetorDoArquivo = await LerArquivoTxt(inputArquivo.files[0]); // funcao do dados.js
        infoArquivo.textContent = "Arquivo carregado com " + vetorDoArquivo.length + " valores.";
    } catch(erro){
        /* deu ruim (valor invalido ou vazio), mostro a mensagem do erro */
        infoArquivo.textContent = "Nenhum arquivo carregado.";
        mensagem.textContent = erro.message;
    }
});


/* transformo o texto dos tamanhos ("1000, 2000, 4000") em vetor de numeros
   e recuso oq nao for inteiro positivo, pra nao gerar vetor de tamanho estranho */
function LerTamanhos(texto){
    const pedacos = texto.split(",");
    const tamanhos = [];

    for(let i = 0; i <= pedacos.length - 1; i++){
        const valor = pedacos[i].trim(); // trim tira os espacos do comeco e do fim
        if(valor === ""){
            continue;
        }

        const n = Number(valor);
        if(!Number.isInteger(n) || n <= 0){
            throw new Error("Tamanho inválido: \"" + valor + "\". Use inteiros positivos.");
        }

        tamanhos.push(n);
    }

    if(tamanhos.length === 0){
        throw new Error("Informe pelo menos um tamanho.");
    }

    return tamanhos;
}


/* escolho qual funcao do dados.js chamar de acordo com o tipo */
function MontarVetor(tipo, n){
    switch(tipo){
        case "aleatorio":      return GerarAleatorio(n);
        case "crescente":      return GerarCrescente(n);
        case "decrescente":    return GerarDecrescente(n);
        case "quase-ordenado": return GerarQuaseOrdenado(n);
        case "arquivo":
            /* o enunciado pede os n primeiros do arquivo
               o slice aqui eh so preparacao da entrada, ta fora dos algoritmos */
            return vetorDoArquivo.slice(0, n);
    }
}


/* mostro os vetores gerados na tela (so os 10 primeiros valores de cada) */
function MostrarVetores(tipo, vetores){
    preview.innerHTML = ""; // limpo oq tinha antes

    for(let i = 0; i <= vetores.length - 1; i++){
        const vetor = vetores[i];
        const primeiros = vetor.slice(0, 10).join(", ");
        const reticencias = vetor.length > 10 ? ", ..." : ""; // se tem mais de 10, coloco "..."

        /* crio o card do vetor e coloco dentro da faixa rosa */
        const div = document.createElement("div");
        div.className = "vetor";
        div.innerHTML = "<strong>n = " + vetor.length + "</strong><br>" + tipo +
                        "<code>[" + primeiros + reticencias + "]</code>";
        preview.appendChild(div);
    }
}


/* clique em "gerar vetores" */
form.addEventListener("submit", function(evento){
    evento.preventDefault(); // impede o form de recarregar a pagina
    mensagem.textContent = "";

    const tipo = selectTipo.value;
    let tamanhos;

    try{
        tamanhos = LerTamanhos(inputTamanhos.value);
    } catch(erro){
        mensagem.textContent = erro.message;
        return;
    }

    /* com arquivo: ele precisa ja ter sido lido e so uso os tamanhos que cabem nele
       os maiores eu aviso e pulo */
    if(tipo === "arquivo"){
        if(vetorDoArquivo === null){
            mensagem.textContent = "Escolha um arquivo .txt primeiro.";
            return;
        }

        const ignorados = tamanhos.filter(function(n){ return n > vetorDoArquivo.length; });
        tamanhos = tamanhos.filter(function(n){ return n <= vetorDoArquivo.length; });

        if(ignorados.length > 0){
            infoArquivo.textContent = "Arquivo com " + vetorDoArquivo.length + " valores; tamanhos ignorados: " + ignorados.join(", ") + ".";
        } else {
            infoArquivo.textContent = "Arquivo carregado com " + vetorDoArquivo.length + " valores.";
        }
        
        if(tamanhos.length === 0){
            return;
        }
    }

    /* gero um vetor pra cada tamanho */
    const vetores = [];
    for(let i = 0; i <= tamanhos.length - 1; i++){
        vetores.push(MontarVetor(tipo, tamanhos[i]));
    }

    /* pego o texto bonitinho da opcao (ex.: "Quase ordenado (~5%)") pra mostrar no card */
    const nomeTipo = selectTipo.options[selectTipo.selectedIndex].text;
    MostrarVetores(nomeTipo, vetores);

    const algoritmosMarcados = [];
    const caixas = document.querySelectorAll('input[name="algoritmo"]:checked');
    for(let i = 0; i <= caixas.length - 1; i++){
        algoritmosMarcados.push(caixas[i].value);
    }

    if(algoritmosMarcados.length === 0){
        mensagem.textContent = "Marque pelo menos um algoritmo.";
        return;
    }

    ExecutarMedicao(algoritmosMarcados, vetores, nomeTipo);
});
