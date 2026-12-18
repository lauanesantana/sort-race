<div align="center">

# 🏁 Sort Race

**Aplicação web interativa para comparação visual e análise de desempenho entre algoritmos de ordenação, executada em segundo plano com Web Workers e gráficos dinâmicos em Chart.js.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)
![Web Workers](https://img.shields.io/badge/Web_Workers-4A6FA5?style=for-the-badge)

</div>

---

## 📌 Sobre o Projeto

O **Sort Race** compara, na prática, o comportamento e o desempenho de **7 algoritmos de ordenação** sob diferentes cenários de entrada. 

Para garantir medições precisas sem travar a interface, a execução ocorre em uma *thread* separada via **Web Worker** (`js/worker.js`), separando a **medição de tempo** (funções limpas em `script.js`) da **contagem de operações** (funções instrumentadas em `contagem.js`).

---

## ✨ Funcionalidades

### 🏎️ Algoritmos Comparados
- **Bubble Sort**
- **Insertion Sort**
- **Selection Sort**
- **Shell Sort**
- **Heap Sort**
- **Quick Sort**
- **Merge Sort**

### 🧪 Tipos de Entrada (`dados.js`)
- **Aleatório:** números inteiros sorteados entre `0` e `n * 10`.
- **Crescente:** vetor já ordenado de `1` a `n`.
- **Decrescente:** vetor invertido de `n` até `1`.
- **Quase ordenado (~5%):** vetor crescente com cerca de 5% dos elementos trocados em pares adjacentes.
- **Arquivo `.txt`:** importação de vetores personalizados (valores separados por espaço, vírgula, ponto e vírgula ou quebra de linha).

### ⚙️ Medição e Precisão (`worker.js` e `medicao.js`)
- **Separação entre tempo e contagem:** o tempo de execução é medido sobre a versão limpa dos algoritmos; comparações, movimentações e profundidade máxima de recursão são medidas separadamente na versão instrumentada.
- **Média com repetições adaptativas:** entradas muito rápidas (abaixo de `20 ms`) são repetidas automaticamente em cópias independentes do vetor até atingir o alvo de medição (`50 ms`), garantindo leituras mais estáveis.
- **Validação automática:** cada resultado é conferido contra uma referência ordenada antes de ser exibido.
- **Proteções de execução:** bloqueio automático para algoritmos que excedem o limite de tempo (`3000 ms`) ou sofrem estouro de pilha (`RangeError`).

### 📊 Visualização e Gráficos (`graficos.js`)
- **3 gráficos de linha (Chart.js):** Tempo (`ms`), Comparações e Movimentações em função do tamanho do vetor (`n`).
- **Escala alternável:** botão para alternar entre escala **Linear** e **Logarítmica**.
- **Placar horizontal (gráfico de barras):** ranking ordenado do 1º ao último lugar para um tamanho `n` e métrica escolhidos pelo usuário.
- **Acessibilidade:** respeita a preferência do sistema `prefers-reduced-motion` pausando as animações SVG.

---

## 📂 Estrutura do Projeto

```text
sort-race/
├── index.html          # Interface principal e configuração dos testes
├── css/                # Estilos da página e da pista/placar
└── js/
    ├── main.js         # Conexão do formulário, leitura de arquivos e preview
    ├── dados.js        # Geração de vetores e parser de arquivos .txt
    ├── medicao.js      # Gerenciamento do Web Worker e preenchimento da tabela
    ├── worker.js       # Execução em background, benchmark e validação
    ├── script.js       # Implementações limpas dos 7 algoritmos
    ├── contagem.js     # Implementações instrumentadas (comparações, trocas e recursão)
    └── graficos.js     # Renderização dos gráficos (linha e placar) com Chart.js
```

---

## 🚀 Como Executar

> **Importante:** como o projeto utiliza **Web Workers**, é necessário abri-lo por meio de um servidor local (abrir o `index.html` direto pelo arquivo no navegador bloqueia o Worker).

1. Clone o repositório:
   ```bash
   git clone [https://github.com/lauanesantana/sort-race.git](https://github.com/lauanesantana/sort-race.git)
   ```
2. Entre na pasta do projeto:
   ```bash
   cd sort-race
   ```
3. Abra a pasta no **VS Code** e inicie o `index.html` com a extensão **Live Server** (ou use `npx serve` / `python -m http.server`).

---

## 🛠️ Tecnologias Utilizadas

- **Front-end:** HTML5, CSS3, JavaScript (ES6+)
- **Gráficos:** Chart.js
- **Performance:** Web Workers API, `performance.now()`

---

## 👥 Desenvolvimento

- **Lauane Alves Santana** · [GitHub](https://github.com/lauanesantana)
- **Maria Luiza Martins Nunes** · [GitHub](https://github.com/mariamartinsnunes)
- **Sarah Marques Pendenza** · [GitHub](https://github.com/Sarahmp25)
