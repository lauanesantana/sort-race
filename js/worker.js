importScripts("script.js", "contagem.js");


const LIMIAR_REPETICAO_MS = 20;
const ALVO_MEDICAO_MS = 50;
const MAX_REPETICOES = 2000;
const MAX_ELEMENTOS_EM_COPIAS = 5000000;


const ALGORITMOS = {
    BubbleSort: {
        limpa: function(v){ BubbleSort(v, v.length); },
        contada: function(v){ BubbleSortContado(v, v.length); }
    },
    InsertionSort: {
        limpa: function(v){ InsertionSort(v, v.length); },
        contada: function(v){ InsertionSortContado(v, v.length); }
    },
    SelectionSort: {
        limpa: function(v){ SelectionSort(v, v.length); },
        contada: function(v){ SelectionSortContado(v, v.length); }
    },
    ShellSort: {
        limpa: function(v){ ShellSort(v, v.length); },
        contada: function(v){ ShellSortContado(v, v.length); }
    },
    HeapSort: {
        limpa: function(v){ HeapSort(v, v.length); },
        contada: function(v){ HeapSortContado(v, v.length); }
    },
    QuickSort: {
        limpa: function(v){ QuickSort(v, 0, v.length - 1); },
        contada: function(v){ QuickSortContado(v, 0, v.length - 1); }
    },
    MergeSort: {
        limpa: function(v){ MergeSort(v, 0, v.length - 1); },
        contada: function(v){ MergeSortContado(v, 0, v.length - 1); }
    }
};


function IguaisAReferencia(vetor, referencia){
    if(vetor.length !== referencia.length){
        return false;
    }

    for(let i = 0; i <= vetor.length - 1; i++){
        if(vetor[i] !== referencia[i]){
            return false;
        }
    }

    return true;
}


function GerarReferencia(base){
    const referencia = base.slice();
    referencia.sort(function(a, b){ return a - b; });
    return referencia;
}


function BuscarVetorPorTamanho(vetores, n){
    for(let i = 0; i <= vetores.length - 1; i++){
        if(vetores[i].length === n){
            return vetores[i];
        }
    }
    return null;
}


function MedirTempo(funcao, base, referencia){
    const primeira = base.slice();

    let inicio = performance.now();
    funcao(primeira);
    let duracao = performance.now() - inicio;

    if(!IguaisAReferencia(primeira, referencia)){
        return { correto: false, tempo: 0, repeticoes: 0 };
    }

    if(duracao >= LIMIAR_REPETICAO_MS){
        return { correto: true, tempo: duracao, repeticoes: 1 };
    }

    let repeticoes = Math.ceil(ALVO_MEDICAO_MS / Math.max(duracao, 0.0005));
    repeticoes = Math.min(repeticoes, MAX_REPETICOES, Math.floor(MAX_ELEMENTOS_EM_COPIAS / base.length));
    repeticoes = Math.max(repeticoes, 1);

    const copias = new Array(repeticoes);
    for(let r = 0; r <= repeticoes - 1; r++){
        copias[r] = base.slice();
    }

    inicio = performance.now();
    for(let r = 0; r <= repeticoes - 1; r++){
        funcao(copias[r]);
    }
    const total = performance.now() - inicio;

    return { correto: true, tempo: total / repeticoes, repeticoes: repeticoes };
}


function ContarOperacoes(funcao, base, referencia){
    const copia = base.slice();

    ZerarContador();
    funcao(copia);

    return {
        correto: IguaisAReferencia(copia, referencia),
        comparacoes: contador.comparacoes,
        movimentacoes: contador.movimentacoes,
        profundidade: contador.profundidadeMax
    };
}


function ResultadoNaoMedido(nome, n, tipoEntrada, motivo){
    return {
        algoritmo: nome,
        n: n,
        tipoEntrada: tipoEntrada,
        status: "nao-medido",
        motivo: motivo,
        tempo: null,
        repeticoes: 0,
        comparacoes: null,
        movimentacoes: null,
        profundidade: null
    };
}


function MedirAlgoritmo(nome, base, referencia, tipoEntrada, limiteMs, bloqueios){
    const n = base.length;

    if(bloqueios[nome] !== ""){
        return ResultadoNaoMedido(nome, n, tipoEntrada, bloqueios[nome]);
    }

    let medida;
    let contagem;

    try{
        medida = MedirTempo(ALGORITMOS[nome].limpa, base, referencia);
        if(medida.correto){
            contagem = ContarOperacoes(ALGORITMOS[nome].contada, base, referencia);
        }
    } catch(erro){
        if(erro instanceof RangeError){
            bloqueios[nome] = "estouro de pilha";
            return ResultadoNaoMedido(nome, n, tipoEntrada, "estouro de pilha");
        }
        throw erro;
    }

    if(!medida.correto || !contagem.correto){
        return ResultadoNaoMedido(nome, n, tipoEntrada, "resultado incorreto");
    }

    if(medida.tempo > limiteMs){
        bloqueios[nome] = "limite de tempo";
    }

    return {
        algoritmo: nome,
        n: n,
        tipoEntrada: tipoEntrada,
        status: "ok",
        motivo: "",
        tempo: medida.tempo,
        repeticoes: medida.repeticoes,
        comparacoes: contagem.comparacoes,
        movimentacoes: contagem.movimentacoes,
        profundidade: contagem.profundidade
    };
}


function ExecutarTudo(algoritmos, vetores, tipoEntrada, limiteMs){
    const tamanhos = new Array(vetores.length);
    for(let i = 0; i <= vetores.length - 1; i++){
        tamanhos[i] = vetores[i].length;
    }
    InsertionSort(tamanhos, tamanhos.length);

    const bloqueios = {};
    for(let a = 0; a <= algoritmos.length - 1; a++){
        bloqueios[algoritmos[a]] = "";
    }

    for(let t = 0; t <= tamanhos.length - 1; t++){
        const base = BuscarVetorPorTamanho(vetores, tamanhos[t]);
        const referencia = GerarReferencia(base);

        for(let a = 0; a <= algoritmos.length - 1; a++){
            const resultado = MedirAlgoritmo(algoritmos[a], base, referencia, tipoEntrada, limiteMs, bloqueios);
            postMessage({ tipo: "resultado", resultado: resultado });
        }
    }
}


onmessage = function(evento){
    const dados = evento.data;
    ExecutarTudo(dados.algoritmos, dados.vetores, dados.tipoEntrada, dados.limiteMs);
    postMessage({ tipo: "fim" });
};