// Aguarda o navegador carregar todo o conteúdo da página antes de executar o script
document.addEventListener('DOMContentLoaded', function() {

    // --- INTERAÇÃO: BOTÃO DE CURIOSIDADES ---
    // 1. A gente vai "pegar" o botão e o parágrafo onde a curiosidade aparece
    const button = document.getElementById('curiosityButton');
    const textElement = document.getElementById('curiosityText');

    // 2. Criar uma lista (array) com algumas curiosidades legais sobre a Terra
    const curiosidades = [
        "🌳 Uma árvore adulta pode absorver até 22 kg de dióxido de carbono por ano.",
        "💧 Menos de 1% da água da Terra é própria para consumo humano.",
        "♻️ Uma garrafa de vidro leva cerca de 4 mil anos para se decompor na natureza.",
        "🐝 As abelhas são responsáveis pela polinização de mais de 70% dos alimentos que consumimos.",
        "🌎 O Monte Everest, o ponto mais alto do mundo, cresce cerca de 4mm por ano devido ao movimento das placas tectônicas.",
        "☀️ Em uma hora, a Terra recebe energia solar suficiente para abastecer o planeta por um ano inteiro."
    ];

    // 3. Adicionar um "ouvinte de evento" ao botão. Quando ele for clicado, a função dentro das chaves {} será executada.
    button.addEventListener('click', function() {
        
        // 4. Gerar um número aleatório. 
        // Math.random() gera um número entre 0 e 1.
        // Multiplicamos pelo tamanho da lista (curiosidades.length) para ter um número entre 0 e o tamanho máximo da lista.
        // Math.floor() arredonda para baixo, para termos um número inteiro que serve como índice (posição) da lista.
        const indiceAleatorio = Math.floor(Math.random() * curiosidades.length);
        
        // 5. Pega a curiosidade que está na posição (índice) que o número aleatório escolheu.
        const curiosidadeEscolhida = curiosidades[indiceAleatorio];
        
        // 6. Coloca o texto da curiosidade escolhida dentro do parágrafo que criamos no HTML.
        textElement.textContent = curiosidadeEscolhida;

        // (Opcional) Podemos mudar a cor de fundo rapidinho para dar um efeito visual
        textElement.style.backgroundColor = '#FFF9C4'; // Amarelo clarinho
        // Depois de 0.5 segundos, volta ao normal
        setTimeout(() => {
            textElement.style.backgroundColor = '#f9f9f9';
        }, 500);

    });

    // --- AQUI VOCÊ PODE ADICIONAR MAIS INTERAÇÕES NO FUTURO! ---
    // Por exemplo, um alerta quando clicar no menu, ou um contador...

});