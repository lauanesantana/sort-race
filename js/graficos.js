const CORES_ALGORITMOS = {
    BubbleSort:    "#e46a8e", // rosa
    InsertionSort: "#9b6bd6", // roxo
    SelectionSort: "#4cc9f0", // azul claro
    ShellSort:     "#ffd166", // amarelo
    HeapSort:      "#2ec4b6", // verde agua
    QuickSort:     "#ff9f1c", // laranja
    MergeSort:     "#5e60ce"  // indigo
};


let graficoTempo = null;
let graficoComparacoes = null;
let graficoMovimentacoes = null;
let graficoBarras = null;

let ultimosResultados = [];

const selectNBarras = document.getElementById("select-n-barras");


//pega todos os tamanhos "n" únicos e ordena do menor para o maior
function ObterTamanhosUnicos(resultados) {
    const conjunto = new Set();
    for (let i = 0; i < resultados.length; i++) {
        conjunto.add(resultados[i].n);
    }
    return Array.from(conjunto).sort(function(a, b) { return a - b; });
}


//pega todos os nomes de algoritmos que participaram da corrida
function ObterAlgoritmosUnicos(resultados) {
    const lista = [];
    for (let i = 0; i < resultados.length; i++) {
        const alg = resultados[i].algoritmo;
        if (!lista.includes(alg)) {
            lista.push(alg);
        }
    }
    return lista;
}


//monta um gráfico de linha usado para Tempo, Comparações e Movimentações
function DesenharGraficoLinha(idCanvas, graficoAtual, resultados, tamanhos, algoritmos, campoMetrica, tituloEixoY) {
    if (graficoAtual !== null) {
        graficoAtual.destroy(); // apaga o gráfico anterior para não sobrepor
    }

    const datasets = [];

    for (let a = 0; a < algoritmos.length; a++) {
        const alg = algoritmos[a];
        const cor = CORES_ALGORITMOS[alg] || "#d9849b";
        const valores = [];

        //para cada tamanho n, procura o resultado desse algoritmo
        for (let t = 0; t < tamanhos.length; t++) {
            const nAtual = tamanhos[t];
            const item = resultados.find(function(r) {
                return r.algoritmo === alg && r.n === nAtual;
            });

            //se deu "ok", pega o número... se não foi medido, coloca null
            if (item && item.status === "ok") {
                valores.push(item[campoMetrica]);
            } else {
                valores.push(null);
            }
        }

        datasets.push({
            label: NOMES_ALGORITMOS[alg] || alg,
            data: valores,
            borderColor: cor,
            backgroundColor: cor,
            borderWidth: 2.5,
            tension: 0.2 //para deixar a curva arredondada
        });
    }

    const ctx = document.getElementById(idCanvas);
    return new Chart(ctx, {
        type: "line",
        data: {
            labels: tamanhos,
            datasets: datasets
        },
        options: {
            responsive: true,
            scales: {
                x: { title: { display: true, text: "Tamanho do vetor (n)" } },
                y: { title: { display: true, text: tituloEixoY }, beginAtZero: true }
            }
        }
    });
}


//monta o gráfico de barras, comparando os algoritmos para um tamanho "n" escolhido
function DesenharGraficoBarras(resultados, nEscolhido) {
    if (graficoBarras !== null) {
        graficoBarras.destroy();
    }

    //filtra só os resultados daquele tamanho n que deram certo
    const filtrados = resultados.filter(function(r) {
        return r.n === nEscolhido && r.status === "ok";
    });

    const nomes = [];
    const tempos = [];
    const cores = [];

    for (let i = 0; i < filtrados.length; i++) {
        const alg = filtrados[i].algoritmo;
        nomes.push(NOMES_ALGORITMOS[alg] || alg);
        tempos.push(filtrados[i].tempo);
        cores.push(CORES_ALGORITMOS[alg] || "#d9849b");
    }

    const ctx = document.getElementById("grafico-barras");
    graficoBarras = new Chart(ctx, {
        type: "bar",
        data: {
            labels: nomes,
            datasets: [{
                label: "Tempo (ms) para n = " + nEscolhido,
                data: tempos,
                backgroundColor: cores,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: { title: { display: true, text: "Tempo (ms)" }, beginAtZero: true }
            }
        }
    });
}


//atualiza quando a medição termina
document.addEventListener("medicao-concluida", function(evento) {
    ultimosResultados = evento.detail;

    const tamanhos = ObterTamanhosUnicos(ultimosResultados);
    const algoritmos = ObterAlgoritmosUnicos(ultimosResultados);

    //desenha os 3 gráficos de linha
    graficoTempo = DesenharGraficoLinha(
        "grafico-tempo", graficoTempo, ultimosResultados, tamanhos, algoritmos, "tempo", "Tempo (ms)"
    );
    graficoComparacoes = DesenharGraficoLinha(
        "grafico-comparacoes", graficoComparacoes, ultimosResultados, tamanhos, algoritmos, "comparacoes", "Comparações"
    );
    graficoMovimentacoes = DesenharGraficoLinha(
        "grafico-movimentacoes", graficoMovimentacoes, ultimosResultados, tamanhos, algoritmos, "movimentacoes", "Movimentações"
    );

    //preenche o <select> do gráfico de barras
    selectNBarras.innerHTML = "";
    for (let i = 0; i < tamanhos.length; i++) {
        const opcao = document.createElement("option");
        opcao.value = tamanhos[i];
        opcao.textContent = "n = " + tamanhos[i];
        selectNBarras.appendChild(opcao);
    }

    //deixa selecionado por padrão o maior tamanho testado e desenha as barras
    if (tamanhos.length > 0) {
        const maiorN = tamanhos[tamanhos.length - 1];
        selectNBarras.value = maiorN;
        DesenharGraficoBarras(ultimosResultados, maiorN);
    }
});


//se mudar o tamanho no <select>, redesenha só o gráfico de barras
selectNBarras.addEventListener("change", function() {
    const nEscolhido = Number(selectNBarras.value);
    DesenharGraficoBarras(ultimosResultados, nEscolhido);
});