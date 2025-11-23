// Quando a animação terminar, remove a tela de introdução
const intro = document.getElementById("intro");
const imgIntro = document.getElementById("intro-img");

imgIntro.addEventListener("animationend", () => {
    intro.style.display = "none";
});

// Carrega dados do arquivo JSON
let titulos = [];

async function carregarDados() {
    try {
        const response = await fetch("dados.json");
        const data = await response.json();
        // Suporta tanto um array no topo do JSON quanto um objeto com a propriedade 'titulos'
        if (Array.isArray(data)) {
            titulos = data;
        } else if (data && Array.isArray(data.titulos)) {
            titulos = data.titulos;
        } else {
            console.warn("Formato de JSON inesperado:", data);
            titulos = [];
        }
        console.log("Itens carregados:", titulos.length);
    } catch (error) {
        console.error("Erro ao carregar JSON:", error);
    }
}

carregarDados();

// Função de pesquisa
function pesquisar() {
    const termo = document.getElementById("campoPesquisa").value.toLowerCase();
    const resultadoDiv = document.getElementById("resultadoPesquisa");

    if (!termo.trim()) {
        resultadoDiv.innerHTML = "Digite um título ou ano para pesquisar.";
        return;
    }

    const resultados = titulos.filter(item =>
        item.titulo.toLowerCase().includes(termo) ||
        item.ano.includes(termo)
    );

    if (resultados.length === 0) {
        resultadoDiv.innerHTML = "Nenhum título encontrado.";
        return;
    }

    // Exibe os resultados encontrados
    const html = resultados.map(item => {
        const { titulo, ano, detalhes, principais_jogadores, tecnico, imagem_url } = item;
        return `
            <div class="resultado-item">
                <h3>${titulo} (${ano})</h3>
                <p><strong>Detalhes:</strong> ${detalhes}</p>
                <p><strong>Principais Jogadores:</strong> ${principais_jogadores}</p>
                <p><strong>Técnico:</strong> ${tecnico}</p>
                <hr>
            </div>
        `;
    }).join("");

    resultadoDiv.innerHTML = html;
}

// 🔥 ATIVA A PESQUISA AO PRESSIONAR ENTER 🔥
document.getElementById("campoPesquisa").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault(); // Evita comportamento padrão
        pesquisar(); // Executa a pesquisa
    }
});
// 🔥 FIM DA FUNÇÃO 🔥

let indiceAtual = 0;
const carrosselImagens = document.querySelector(".carrossel-imagens");
const totalImagens = document.querySelectorAll(".carrossel-imagens img").length;

// Função para mover o carrossel
function moverSlide(direcao) {
    indiceAtual = (indiceAtual + direcao + totalImagens) % totalImagens;
    carrosselImagens.style.transform = `translateX(-${indiceAtual * 100}%)`;
}

// Função para iniciar o carrossel automático
function iniciarCarrossel() {
    setInterval(() => moverSlide(1), 3000); // Intervalo de 3 segundos
}

// Inicia o carrossel quando a página carregar
window.addEventListener("load", iniciarCarrossel);
