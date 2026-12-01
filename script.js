const API_URL = 'https://swapi.py4e.com/api/starships/';

const listaNavesElement = document.getElementById('lista-naves');
const loadingElement = document.getElementById('loading');
const botoesFiltro = document.querySelectorAll('.btn-filtro');

let todasAsNaves = [];

// Mapeamento manual com as fotos mais clássicas e garantidas
const imagensManuais = {
  "CR90 corvette": "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=600&auto=format&fit=crop&q=80",
  "Star Destroyer": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80",
  "Sentinel-class landing craft": "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=600&auto=format&fit=crop&q=80",
  "Death Star": "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=600&auto=format&fit=crop&q=80",
  "Millennium Falcon": "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80",
  "Y-wing": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",
  "X-wing": "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80",
  "TIE Advanced x1": "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80",
  "Executor": "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=600&auto=format&fit=crop&q=80",
  "Slave I": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80"
};

// Função para buscar as naves de forma direta e super rápida
async function buscarNaves() {
  try {
    const resposta = await fetch(API_URL);
    const dados = await resposta.json();
    
    todasAsNaves = dados.results;
    
    // Esconde o aviso de carregamento
    loadingElement.style.display = 'none';
    
    // Exibe os cards na tela
    exibirNaves(todasAsNaves);

  } catch (erro) {
    console.error("Erro ao buscar naves:", erro);
    loadingElement.textContent = "Erro ao carregar os dados da galáxia. Tente novamente! ⚠️";
  }
}

// Função para exibir os cards na tela
function exibirNaves(naves) {
  listaNavesElement.innerHTML = '';

  if (naves.length === 0) {
    listaNavesElement.innerHTML = '<p style="text-align: center; color: #a0a5b5; grid-column: 1 / -1;">Nenhuma nave encontrada nesta categoria.</p>';
    return;
  }

  naves.forEach(nave => {
    const imagemUrl = imagensManuais[nave.name] || "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80";

    const card = document.createElement('div');
    card.classList.add('card-nave');

    card.innerHTML = `
      <img src="${imagemUrl}" alt="${nave.name}">
      <div class="card-info">
        <h2>${nave.name}</h2>
        <p><strong>Modelo:</strong> ${nave.model}</p>
        <p><strong>Classe:</strong> ${nave.starship_class}</p>
        <p><strong>Passageiros:</strong> ${nave.passengers}</p>
        <p><strong>Fabricante:</strong> ${nave.manufacturer}</p>
      </div>
    `;

    listaNavesElement.appendChild(card);
  });
}

// Sistema de Filtros por Botão
botoesFiltro.forEach(botao => {
  botao.addEventListener('click', () => {
    botoesFiltro.forEach(b => b.classList.remove('ativo'));
    botao.classList.add('ativo');

    const classeFiltro = botao.getAttribute('data-classe');

    if (classeFiltro === 'todas') {
      exibirNaves(todasAsNaves);
    } else {
      const navesFiltradas = todasAsNaves.filter(nave => {
        const classeLower = nave.starship_class.toLowerCase();
        return classeLower.includes(classeFiltro);
      });
      exibirNaves(navesFiltradas);
    }
  });
});

// Executa a busca
buscarNaves();