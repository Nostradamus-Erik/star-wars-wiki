const API_URL = 'https://swapi.py4e.com/api/starships/';

const listaNavesElement = document.getElementById('lista-naves');
const loadingElement = document.getElementById('loading');
const botoesFiltro = document.querySelectorAll('.btn-filtro');

let todasAsNaves = [];

// Mapeamento manual com as fotos mais clássicas e garantidas
const imagensManuais = {
  "CR90 corvette": "https://static.wikia.nocookie.net/starwars/images/3/39/CR90.png/revision/latest?cb=20140412000103",
  "Star Destroyer": "https://lumiere-a.akamaihd.net/v1/images/Star-Destroyer_ab6b94bb.jpeg?region=0%2C50%2C1600%2C800",
  "Sentinel-class landing craft": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaUuM-lyk776ZlGV0Qx3GDK7_UlYzhc7td19S0s70yQYiUpo6ffIf4m-Y&s=10",
  "Death Star": "https://super.abril.com.br/wp-content/uploads/2018/07/567051f40e2163522f011fe5death-star-ii_b5760154.jpeg",
  "Millennium Falcon": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaeUW6ch2Ne7Gc-eIzFxLbfZmFmzWhA0ujG7Qxs1T8zQZI9CA7bZY5d4I&s=10",
  "Y-wing": "https://upload.wikimedia.org/wikipedia/commons/0/02/Y-Wing.webp?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original",
  "X-wing": "https://static.wikia.nocookie.net/starwars/images/5/57/Black_One_BF2.png/revision/latest?cb=20170825000542",
  "TIE Advanced x1": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1YQf69RvkxV7uhie35CmhnB64o58Vu9O-RHoGjFOtyZZwhFGvI1gJGYtN&s=10",
  "Executor": "https://static.wikia.nocookie.net/starwars/images/3/30/Executor_BF2.png/revision/latest?cb=20230405071103",
  "Rebel transport": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKirmmtOAYCfdjduVhxfhoXp_Lec4UelYJ18G_pBWYqjuQBbZKlDjGknE&s=10"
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