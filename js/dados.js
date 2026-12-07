/* geracao de vetores */ 
function GerarAleatorio(n){
    const vetor = new Array(n);
    const limite = n * 10;

    for(let i = 0; i <= n - 1; i++){
        vetor[i] = Math.floor(Math.random() * limite);
        /* Math.random() sorteia um número decimal entre 0 e 1 e multiplica pelo limite
        /* Math.floor() arredonda o valor para baixo*/ 
    }

    return vetor;
}


function GerarCrescente(n){
    const vetor = new Array(n);

    for(let i = 0; i <= n - 1; i++){
        vetor[i] = i + 1;
        /*vetor já nasce ordenado*/ 
    }

    return vetor;
}


function GerarDecrescente(n){
    const vetor = new Array(n);

    for(let i = 0; i <= n - 1; i++){
        vetor[i] = n - i;
        /* vetor já nasce decrescente, pego meu n escolhido e vou diminuindo */ 
    }

    return vetor;
}


function GerarQuaseOrdenado(n, percentual = 0.05){
    const vetor = GerarCrescente(n);
    /* aproveito a função anterior*/ 

    const qtdForaDoLugar = Math.round(n * percentual);
    const qtdTrocas = Math.floor(qtdForaDoLugar / 2);
    /* primeiro, calculo o 5% do meu n em especifico e ja arredondo para inteiro
    /* como cada troca usa 2 posicoes, preciso desse valor/2*/

    const posicoesUsadas = new Set();
    /* set nao permite duplicadas*/ 
    let trocasFeitas = 0;

    while(trocasFeitas < qtdTrocas){
        const a = Math.floor(Math.random() * (n - 1)); // a vai de 0 até n-2 para que a última posição nunca ser sorteada, porque ela não tem vizinha para trocar (que eh oq pego em b)
        const b = a + 1;

        if(posicoesUsadas.has(a) || posicoesUsadas.has(b)){
            continue; // já mexi nessa posição, sorteio outra
        }

        /*troca classica*/ 
        let aux = vetor[a];
        vetor[a] = vetor[b];
        vetor[b] = aux;

        posicoesUsadas.add(a);
        posicoesUsadas.add(b);
        trocasFeitas++;
    }

    return vetor;
}


// leitura de vetores a partir de arquivo .txt
function ConverterTextoEmVetor(texto){
    const pedacos = texto.split(/[\s,;]+/);
    const vetor = [];

    for(let i = 0; i <= pedacos.length - 1; i++){
        if(pedacos[i] === ""){
            continue; // sobra de separador no começo/fim do arquivo
        }

        const numero = Number(pedacos[i]);

        /*evita os NaN*/ 
        if(!Number.isFinite(numero)){
            throw new Error("Valor inválido no arquivo: \"" + pedacos[i] + "\"");
        }

        /*Add no final do vetor*/ 
        vetor.push(numero);
    }

    /*vetor vazio*/ 
    if(vetor.length === 0){
        throw new Error("O arquivo não tem nenhum número.");
    }

    return vetor;
}

/* temos uma funcao com esperao, por isso o async*/
async function LerArquivoTxt(arquivo){
    const texto = await arquivo.text();  
    /* arquivo.text() pede ao navegador: 'leia este arquivo inteiro como texto'
    await significa 'espere aqui ate o texto chegar', a funcao fica pausada*/ 
    return ConverterTextoEmVetor(texto);  
    /* chamo o ConverterTextoEmVetor, que corta em pedaços e transforma em numero */ 
}