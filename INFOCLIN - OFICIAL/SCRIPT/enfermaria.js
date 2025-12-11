const container = document.getElementById('articles-container');
const urlBase = 'http://localhost:3000/enfermaria1'; // Endpoint da API

// Função para buscar os artigos da API
async function fetchArticles() {
    const response = await fetch(urlBase);
    const data = await response.json();
    return data;
}

// Função para exibir os artigos recentes em cards
async function showRecentArticles() {
    let articles = await fetchArticles();

    // Ordena do mais recente para o mais antigo
    articles.sort((a, b) => new Date(b.date) - new Date(a.date));

    let htmlData = '';

    for (const article of articles) {
        let articleCard = `
            <div class="article-card">
                <h3 class="article-title">${article.title}</h3>
                <p class="article-description">${article.description}</p>
                <p><strong>Autor:</strong> ${article.author}</p>
                <p><strong>Categoria:</strong> ${article.category}</p>
                <p><strong>Data:</strong> ${article.date}</p>
                <button class="read-more-btn" data-id="${article.id}">Ler Mais</button>
            </div>
        `;
        htmlData += articleCard;
    }

    container.innerHTML = htmlData;

    // Adiciona evento para abrir modal
    document.querySelectorAll('.read-more-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = e.target.dataset.id;
            openModal(id);
        });
    });
}

// Modal
const modal = document.getElementById('article-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-content');
const closeModalBtn = document.getElementById('close-modal');

closeModalBtn.addEventListener('click', () => {
    modal.classList.remove('show');
});

async function openModal(id) {
    const articles = await fetchArticles();
    const article = articles.find(a => a.id == id);
    if (!article) return;

    modalTitle.textContent = article.title;
    modalBody.textContent = article.content;
    modal.classList.add('show');
}

// Inicializa a exibição
showRecentArticles();
