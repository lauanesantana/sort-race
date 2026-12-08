const LIMITE_MS = 3000;

const NOMES_ALGORITMOS = {
    BubbleSort: "Bubble Sort",
    InsertionSort: "Insertion Sort",
    SelectionSort: "Selection Sort",
    ShellSort: "Shell Sort",
    HeapSort: "Heap Sort",
    QuickSort: "Quick Sort",
    MergeSort: "Merge Sort"
};

const corpoTabela = document.getElementById("tabela-resultados");
const caixaMensagem = document.getElementById("mensagem");

const resultadosMedicao = [];
let trabalhador = null;


function FormatarInteiro(valor){
    return valor.toLocaleString("pt-BR");
}


function FormatarTempo(valor){
    return valor.toLocaleString("pt-BR", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
}


function CriarCelula(texto, classe){
    const td = document.createElement("td");
    td.textContent = texto;
    if(classe){
        td.className = classe;
    }
    return td;
}


function AdicionarLinha(r){
    const tr = document.createElement("tr");

    tr.appendChild(CriarCelula(NOMES_ALGORITMOS[r.algoritmo] || r.algoritmo));
    tr.appendChild(CriarCelula(FormatarInteiro(r.n)));
    tr.appendChild(CriarCelula(r.tipoEntrada));

    if(r.status === "ok"){
        tr.appendChild(CriarCelula(FormatarTempo(r.tempo)));
        tr.appendChild(CriarCelula(FormatarInteiro(r.comparacoes)));
        tr.appendChild(CriarCelula(FormatarInteiro(r.movimentacoes)));
    } else {
        tr.appendChild(CriarCelula("não medido (" + r.motivo + ")", "vazio"));
        tr.appendChild(CriarCelula("—", "vazio"));
        tr.appendChild(CriarCelula("—", "vazio"));
    }

    corpoTabela.appendChild(tr);
}


function ExecutarMedicao(algoritmos, vetores, nomeTipo){
    if(trabalhador !== null){
        trabalhador.terminate();
        trabalhador = null;
    }

    resultadosMedicao.length = 0;
    corpoTabela.innerHTML = "";

    try{
        trabalhador = new Worker("js/worker.js");
    } catch(erro){
        caixaMensagem.textContent = "Não foi possível criar o Worker. Abra o projeto por um servidor local (Live Server).";
        return;
    }

    trabalhador.onmessage = function(evento){
        const dados = evento.data;

        if(dados.tipo === "resultado"){
            resultadosMedicao.push(dados.resultado);
            AdicionarLinha(dados.resultado);
        }

        if(dados.tipo === "fim"){
            caixaMensagem.textContent = "Medição concluída.";
            document.dispatchEvent(new CustomEvent("medicao-concluida", { detail: resultadosMedicao }));
        }
    };

    trabalhador.onerror = function(){
        caixaMensagem.textContent = "Erro ao executar o Worker. Abra o projeto por um servidor local (Live Server).";
    };

    caixaMensagem.textContent = "Medindo...";

    trabalhador.postMessage({
        algoritmos: algoritmos,
        vetores: vetores,
        tipoEntrada: nomeTipo,
        limiteMs: LIMITE_MS
    });
}