// Banco de dados simples com as curiosidades
const dadosCuriosidades = {
    pele: {
        titulo: "Pelé, o Rei Eterno",
        texto: "Edson Arantes do Nascimento é o único jogador na história do futebol a vencer <strong>três Copas do Mundo</strong> como jogador (1958, 1962 e 1970). Ele estreou com apenas 17 anos na Suécia, encantando o mundo."
    },
    gols: {
        titulo: "O Maior Artilheiro das Copas",
        texto: "O recorde de maior número de gols em Copas do Mundo pertence ao alemão <strong>Miroslav Klose</strong>, com 16 gols no total. Ele ultrapassou o brasileiro Ronaldo Fenômeno (que tem 15 gols) justamente na Copa de 2014."
    },
    curioso: {
        titulo: "O Roubo da Taça Jules Rimet",
        texto: "Em 1966, meses antes da Copa na Inglaterra, a taça original (Jules Rimet) foi roubada de uma exibição em Londres. Sabe quem a encontrou? Um cachorrinho chamado <strong>Pickles</strong>, que achou o troféu embrulhado em jornais sob um arbusto enquanto passeava com seu dono!"
    }
};

// Função para alternar o conteúdo das abas
function mudarAba(chave) {
    // 1. Atualizar o conteúdo do card
    const container = document.getElementById('conteudo-curiosidade');
    container.innerHTML = `
        <h3>${dadosCuriosidades[chave].titulo}</h3>
        <p>${dadosCuriosidades[chave].texto}</p>
    `;

    // 2. Mudar a classe 'active' para o botão clicado ficar destacado
    const botoes = document.querySelectorAll('.tab-btn');
    botoes.forEach(botao => {
        botao.classList.remove('active');
    });

    // Adiciona o destaque ao botão que disparou o evento de clique
    event.currentTarget.classList.add('active');
}