
// Insertion Sort

function InsertionSort(vetor, n){
    for(let i = 1; i <= n - 1; i++){
        let chave = vetor[i];
        let j = i - 1;

        while ((j >= 0) && (vetor[j] > chave)){
            vetor[j + 1] = vetor[j];
            j--;
        }
        vetor[j + 1] = chave; 
    }
}


// -------------------------------------------------------------------------


// Selection Sort

function SelectionSort(vetor, n){
    for(let i = 0; i <= n - 2; i++){
        let posMenor = i;
        
        for(let j = i + 1; j <= n - 1; j++){
            if(vetor[j] < vetor[posMenor]){
                posMenor = j;
            }
        }

        if(posMenor != i){
            let aux = vetor[i];
            vetor[i] = vetor[posMenor];
            vetor[posMenor] = aux;
        }
    }
}


// -------------------------------------------------------------------------


// Bubble Sort

function BubbleSort(vetor, n){
    for(let i = 0; i <= n - 2; i++){
        for(let j = 0; j <= n - 2 - i; j++){

            if(vetor[j] > vetor[j + 1]){
                let aux = vetor[j];
                vetor[j] = vetor[j + 1];
                vetor[j + 1] = aux;
            }
        }
    }
}


// -------------------------------------------------------------------------


// Shell Sort

function ShellSort(vetor, n){
    let gap = Math.floor(n / 2);

    while(gap > 0){
        for(let i = gap; i <= n - 1; i++){
            let chave = vetor[i];
            let j = i - gap;

            while((j >= 0) && (vetor[j] > chave)){
                vetor[j + gap] = vetor[j];
                j = j - gap;
            }
            vetor[j + gap] = chave;
        }
        gap = Math.floor(gap / 2);
    }
}


// -------------------------------------------------------------------------


// Heap Sort

function Heapify(vetor, n, i){
    let maior = i;
    let esquerda = 2 * i + 1;
    let direita = 2 * i + 2;

    if((esquerda < n) && (vetor[esquerda] > vetor[maior])){
        maior = esquerda;
    }
    if((direita < n) && (vetor[direita] > vetor[maior])){
        maior = direita;
    }

    if(maior != i){
        let aux = vetor[i];
        vetor[i] = vetor[maior];
        vetor[maior] = aux;
        Heapify(vetor, n, maior);
    }
}


function ConstruirHeap(vetor, n){
    for(let i = Math.floor(n / 2) - 1; i >= 0; i--){
        Heapify(vetor, n, i);
    }
}


function HeapSort(vetor, n){
    ConstruirHeap(vetor, n);
    for(let i = n - 1; i >= 1; i--){
        let aux = vetor[0];
        vetor[0] = vetor[i];
        vetor[i] = aux;
        Heapify(vetor, i, 0);
    }
}


// -------------------------------------------------------------------------


// Quick Sort

function Particionar(vetor, inicio, fim){
    let pivo = vetor[fim];
    let i = inicio - 1;

    for(let j = inicio; j <= fim - 1; j++){
        if(vetor[j] < pivo){
            i++;
            let aux = vetor[i];
            vetor[i] = vetor[j];
            vetor[j] = aux;     
        }
    }

    let aux = vetor[i + 1];
    vetor[i + 1] = vetor[fim];
    vetor[fim] = aux;

    return i + 1;
}


function QuickSort(vetor, inicio, fim){
    if(inicio < fim){
        let posPivo = Particionar(vetor, inicio, fim);
        QuickSort(vetor, inicio, posPivo - 1);
        QuickSort(vetor, posPivo + 1, fim);
    }
}


// -------------------------------------------------------------------------


// Merge Sort

function Intercalar(vetor, inicio, meio, fim){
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
        if(esquerda[i] <= direita[j]){
            vetor[k] = esquerda[i];
            i++;
        } else {
            vetor[k] = direita[j];
            j++;
        }
        k++;
    }

    while(i < tamanhoEsquerda){
        vetor[k] = esquerda[i];
        i++;
        k++;
    }
    while(j < tamanhoDireita){
        vetor[k] = direita[j];
        j++;
        k++;
    }
}


function MergeSort(vetor, inicio, fim){
    if(inicio < fim){
        let meio = Math.floor((inicio + fim) / 2);
        MergeSort(vetor, inicio, meio);
        MergeSort(vetor, meio + 1, fim);
        Intercalar(vetor, inicio, meio, fim);
    }
}