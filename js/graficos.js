const ESTILO_CARROS = {
    BubbleSort:    { cor: "#e46a8e", formato: "circle" },
    InsertionSort: { cor: "#9b6bd6", formato: "triangle" },
    SelectionSort: { cor: "#4cc9f0", formato: "rect" },
    ShellSort:     { cor: "#f4a261", formato: "rectRot" },
    HeapSort:      { cor: "#2ec4b6", formato: "star" },
    QuickSort:     { cor: "#ff6b6b", formato: "crossRot" },
    MergeSort:     { cor: "#5e60ce", formato: "rectRounded" }
};

let graficoTempo = null;
let graficoComparacoes = null;
let graficoMovimentacoes = null;
let graficoBarras = null;

let ultimosResultados = [];
let usarEscalaLog = false;

const selectNBarras = document.getElementById("select-n-barras");
const selectMetricaBarras = document.getElementById("select-metrica-barras");
const btnEscala = document.getElementById("btn-escala");


const TOOLTIP_ASFALTO = {
    backgroundColor: "#2b1d22",
    titleColor: "#f6dde3",
    bodyColor: "#ffffff",
    borderColor: "#d9849b",
    borderWidth: 1.5,
    padding: 12,
    cornerRadius: 12,
    titleFont: { family: "Poppins", weight: "600" },
    bodyFont: { family: "Poppins" }
};


function ObterTamanhosUnicos(resultados) {
    const conjunto = new Set();
    for (let i = 0; i < resultados.length; i++) {
        conjunto.add(resultados[i].n);
    }
    return Array.from(conjunto).sort(function(a, b) { return a - b; });
}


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


function DesenharGraficoLinha(idCanvas, graficoAtual, resultados, tamanhos, algoritmos, campoMetrica, tituloEixoY) {
    if (graficoAtual !== null) {
        graficoAtual.destroy();
    }

    const datasets = [];

    for (let a = 0; a < algoritmos.length; a++) {
        const alg = algoritmos[a];
        const estilo = ESTILO_CARROS[alg] || { cor: "#d9849b", formato: "circle" };
        const valores = [];

        for (let t = 0; t < tamanhos.length; t++) {
            const nAtual = tamanhos[t];
            const item = resultados.find(function(r) {
                return r.algoritmo === alg && r.n === nAtual;
            });

            if (item && item.status === "ok") {
                valores.push(item[campoMetrica]);
            } else {
                valores.push(null);
            }
        }

        datasets.push({
            label: NOMES_ALGORITMOS[alg] || alg,
            data: valores,
            borderColor: estilo.cor,
            backgroundColor: estilo.cor,
            pointStyle: estilo.formato,
            pointRadius: 5,
            pointHoverRadius: 8,
            borderWidth: 2.5,
            tension: 0.25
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
            interaction: {
                mode: "index",
                intersect: false
            },
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        boxWidth: 10,
                        boxHeight: 10,
                        padding: 24,
                        font: { family: "Poppins", size: 12, weight: "500" }
                    }
                },
                tooltip: TOOLTIP_ASFALTO
            },
            scales: {
                x: {
                    grid: { display: false },
                    title: { display: true, text: "Tamanho do vetor (n)", font: { family: "Poppins", weight: "600" } }
                },
                y: {
                    type: usarEscalaLog ? "logarithmic" : "linear",
                    beginAtZero: !usarEscalaLog,
                    grid: { color: "#f6dde3" },
                    title: { display: true, text: tituloEixoY, font: { family: "Poppins", weight: "600" } }
                }
            }
        }
    });
}


// Placar horizontal ordenado do menor valor (1º lugar) para o maior
function DesenharGraficoBarras(resultados, nEscolhido, metrica) {
    if (graficoBarras !== null) {
        graficoBarras.destroy();
    }

    const filtrados = resultados
        .filter(function(r) { return r.n === nEscolhido && r.status === "ok"; })
        .sort(function(a, b) { return a[metrica] - b[metrica]; });

    const nomes = [];
    const valores = [];
    const cores = [];

    for (let i = 0; i < filtrados.length; i++) {
        const alg = filtrados[i].algoritmo;
        const estilo = ESTILO_CARROS[alg] || { cor: "#d9849b" };
        const posicao = (i + 1) + "º ";
        nomes.push(posicao + (NOMES_ALGORITMOS[alg] || alg));
        valores.push(filtrados[i][metrica]);
        cores.push(estilo.cor);
    }

    const rotulosMetrica = {
        tempo: "Tempo (ms)",
        comparacoes: "Comparações",
        movimentacoes: "Movimentações"
    };

    const ctx = document.getElementById("grafico-barras");
    graficoBarras = new Chart(ctx, {
        type: "bar",
        data: {
            labels: nomes,
            datasets: [{
                label: rotulosMetrica[metrica] + " (n = " + nEscolhido + ")",
                data: valores,
                backgroundColor: cores,
                borderRadius: 999,
                barThickness: 22
            }]
        },
        options: {
            indexAxis: "y", // transforma em barras horizontais estilo placar de F1
            responsive: true,
            plugins: {
                legend: { display: false },
                tooltip: TOOLTIP_ASFALTO
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: { color: "#f6dde3" },
                    title: { display: true, text: rotulosMetrica[metrica], font: { family: "Poppins", weight: "600" } }
                },
                y: {
                    grid: { display: false },
                    ticks: { font: { family: "Poppins", weight: "600" } }
                }
            }
        }
    });
}


function RenderizarTodosOsGraficos() {
    if (ultimosResultados.length === 0) return;

    const tamanhos = ObterTamanhosUnicos(ultimosResultados);
    const algoritmos = ObterAlgoritmosUnicos(ultimosResultados);

    graficoTempo = DesenharGraficoLinha(
        "grafico-tempo", graficoTempo, ultimosResultados, tamanhos, algoritmos, "tempo", "Tempo (ms)"
    );
    graficoComparacoes = DesenharGraficoLinha(
        "grafico-comparacoes", graficoComparacoes, ultimosResultados, tamanhos, algoritmos, "comparacoes", "Comparações"
    );
    graficoMovimentacoes = DesenharGraficoLinha(
        "grafico-movimentacoes", graficoMovimentacoes, ultimosResultados, tamanhos, algoritmos, "movimentacoes", "Movimentações"
    );

    const nEscolhido = Number(selectNBarras.value);
    const metrica = selectMetricaBarras.value;
    DesenharGraficoBarras(ultimosResultados, nEscolhido, metrica);
}


document.addEventListener("medicao-concluida", function(evento) {
    ultimosResultados = evento.detail;
    const tamanhos = ObterTamanhosUnicos(ultimosResultados);

    selectNBarras.innerHTML = "";
    for (let i = 0; i < tamanhos.length; i++) {
        const opcao = document.createElement("option");
        opcao.value = tamanhos[i];
        opcao.textContent = "n = " + tamanhos[i];
        selectNBarras.appendChild(opcao);
    }

    if (tamanhos.length > 0) {
        selectNBarras.value = tamanhos[tamanhos.length - 1];
    }

    RenderizarTodosOsGraficos();
});


selectNBarras.addEventListener("change", function() {
    DesenharGraficoBarras(ultimosResultados, Number(selectNBarras.value), selectMetricaBarras.value);
});

selectMetricaBarras.addEventListener("change", function() {
    DesenharGraficoBarras(ultimosResultados, Number(selectNBarras.value), selectMetricaBarras.value);
});

btnEscala.addEventListener("click", function() {
    usarEscalaLog = !usarEscalaLog;
    btnEscala.textContent = usarEscalaLog ? "Escala: Logarítmica" : "Escala: Linear";
    RenderizarTodosOsGraficos();
});