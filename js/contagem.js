const contador = {
    comparacoes: 0,
    movimentacoes: 0,
    profundidade: 0,
    profundidadeMax: 0
};

function ZerarContador(){
    contador.comparacoes = 0;
    contador.movimentacoes = 0;
    contador.profundidade = 0;
    contador.profundidadeMax = 0;
}

function Maior (a, b){
    contador.comparacoes++;
    return a > b;
}

function Menor(a, b){
    contador.comparacoes++;
    return a > b;
}

function MenorOuIgual(a, b){
    contador.comparacoes++;
    return a <= b;
}

function EntrarNaRecursao(){
    contador.profundidade++;
    if(contador.profundidade > contador.profundidadeMax){
        contador.profundidadeMax = contador.profundidade;
    }
}

function SairDaRecursao(){
    contador.profundidade--;
}

function InsertionSortContado(vetor, n){
    for(let i = 1; i <= n - 1; i++){
        let chave = vetor[i];
        let j = i - 1;

        while((j >= 0) && Maior(vetor[j], chave)){
            vetor[j + 1] = vetor[j];
            contador.movimentacoes++;
            j--;
        }
        if(j + 1 != i){
            vetor[j + 1] = chave;
            contador.movimentacoes++;
        }   
    }
}

function SelectionSortContado(vetor, n){
    for(let i = 0; i <= n - 2; i++){
        let posMenor = i;

        for(let j = i + 1; j <= n - 1; j++){
            if(Menor(vetor[j], vetor[posMenor])){
                posMenor = j;
            }
        }

        if(posMenor != i){
            let aux = vetor[i];
            vetor[i] = vetor[posMenor];
            vetor[posMenor] = aux;
            contador.movimentacoes++;
        }
    }
}


function BubbleSortContado(vetor, n){
    for(let i = 0; i <= n - 2; i++){
        for(let j = 0; j <= n - 2 - i; j++){

            if(Maior(vetor[j], vetor[j + 1])){
                let aux = vetor[j];
                vetor[j] = vetor[j + 1];
                vetor[j + 1] = aux;
                contador.movimentacoes++;
            }
        }
    }
}


function ShellSortContado(vetor, n){
    let gap = Math.floor(n / 2);

    while(gap > 0){
        for(let i = gap; i <= n - 1; i++){
            let chave = vetor[i];
            let j = i - gap;

            while((j >= 0) && Maior(vetor[j], chave)){
                vetor[j + gap] = vetor[j];
                contador.movimentacoes++;
                j = j - gap;
            }

            if(j + gap != i){
                vetor[j + gap] = chave;
                contador.movimentacoes++;
            }
        }
        gap = Math.floor(gap / 2);
    }
}


function HeapifyContado(vetor, n, i){
    let maior = i;
    let esquerda = 2 * i + 1;
    let direita = 2 * i + 2;

    if((esquerda < n) && Maior(vetor[esquerda], vetor[maior])){
        maior = esquerda;
    }
    if((direita < n) && Maior(vetor[direita], vetor[maior])){
        maior = direita;
    }

    if(maior != i){
        let aux = vetor[i];
        vetor[i] = vetor[maior];
        vetor[maior] = aux;
        contador.movimentacoes++;
        HeapifyContado(vetor, n, maior);
    }
}


function ConstruirHeapContado(vetor, n){
    for(let i = Math.floor(n / 2) - 1; i >= 0; i--){
        HeapifyContado(vetor, n, i);
    }
}


function HeapSortContado(vetor, n){
    ConstruirHeapContado(vetor, n);
    for(let i = n - 1; i >= 1; i--){
        let aux = vetor[0];
        vetor[0] = vetor[i];
        vetor[i] = aux;
        contador.movimentacoes++;
        HeapifyContado(vetor, i, 0);
    }
}


function ParticionarContado(vetor, inicio, fim){
    let pivo = vetor[fim];
    let i = inicio - 1;

    for(let j = inicio; j <= fim - 1; j++){
        if(Menor(vetor[j], pivo)){
            i++;
            let aux = vetor[i];
            vetor[i] = vetor[j];
            vetor[j] = aux;
            contador.movimentacoes++;
        }
    }

    let aux = vetor[i + 1];
    vetor[i + 1] = vetor[fim];
    vetor[fim] = aux;
    contador.movimentacoes++;

    return i + 1;
}


function QuickSortContado(vetor, inicio, fim){
    EntrarNaRecursao();

    if(inicio < fim){
        let posPivo = ParticionarContado(vetor, inicio, fim);
        QuickSortContado(vetor, inicio, posPivo - 1);
        QuickSortContado(vetor, posPivo + 1, fim);
    }

    SairDaRecursao();
}


function IntercalarContado(vetor, inicio, meio, fim){
    let tamanhoEsquerda = meio - inicio + 1;
    let tamanhoDireita = fim - meio;

    const esquerda = new Array(tamanhoEsquerda);
    const direita = new Array(tamanhoDireita);

    let i, j;

    for(i = 0; i <= tamanhoEsquerda - 1; i++){
        esquerda[i] = vetor[inicio + i];
    }
    for(j = 0; j <= tamanhoDireita - 1; j++){
        direita[j] = vetor[meio + 1 + j];
    }

    i = 0;
    j = 0;
    let k = inicio;

    while((i < tamanhoEsquerda) && (j < tamanhoDireita)){
        if(MenorOuIgual(esquerda[i], direita[j])){
            vetor[k] = esquerda[i];
            i++;
        } else {
            vetor[k] = direita[j];
            j++;
        }
        contador.movimentacoes++;
        k++;
    }

    while(i < tamanhoEsquerda){
        vetor[k] = esquerda[i];
        contador.movimentacoes++;
        i++;
        k++;
    }
    while(j < tamanhoDireita){
        vetor[k] = direita[j];
        contador.movimentacoes++;
        j++;
        k++;
    }
}


function MergeSortContado(vetor, inicio, fim){
    EntrarNaRecursao();

    if(inicio < fim){
        let meio = Math.floor((inicio + fim) / 2);
        MergeSortContado(vetor, inicio, meio);
        MergeSortContado(vetor, meio + 1, fim);
        IntercalarContado(vetor, inicio, meio, fim);
    }

    SairDaRecursao();
}