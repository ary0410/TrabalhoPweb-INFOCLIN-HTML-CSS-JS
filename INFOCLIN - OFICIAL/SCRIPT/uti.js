
const container = document.querySelector('.cards-container');
const selectEstado = document.getElementById('filtro_estado');
const selectEspecialidade = document.getElementById('especialidade');
const btnBuscar = document.querySelector('.buscar');

const urlBase = 'http://localhost:3000';


async function fetchMedicos() {
    try {
        const response = await fetch(urlBase + '/medicos');
        const data = await response.json();
        return data;
    } catch (err) {
        console.error("Erro ao buscar médicos:", err);
        return [];
    }
}

async function showMedicos() {

    const medicos = await fetchMedicos();

    const estadoSelecionado = selectEstado.value;
    const especialidadeSelecionada = selectEspecialidade.value;

    const medicosFiltrados = medicos.filter(medico => {
        return medico.estado === estadoSelecionado &&
               medico.especialidade === especialidadeSelecionada;
    });

    if (medicosFiltrados.length === 0) {
        container.innerHTML = `
            <div class="card">
                <div class="info">
                    <p><strong>Nenhum médico encontrado.</strong></p>
                </div>
            </div>
        `;
        return;
    }
    let htmlData = "";

    for (const medico of medicosFiltrados) {
        htmlData += `
        <div class="card">
            <img src="${medico.urlImage}" class="perfil">
            <div class="info">
                <p><strong>Nome:</strong> ${medico.nome}</p>
                <p><strong>Estado:</strong> ${medico.estado}</p>
                <p><strong>Especialidade:</strong> ${medico.especialidade}</p>
                <p><strong>Email:</strong> ${medico.email}</p>
            </div>
        </div>
        `;
    }

    container.innerHTML = htmlData;
}

function goHome() {
    // Redireciona para o arquivo da tela inicial.
    // Certifique-se de que o arquivo principal se chama "index.html"
    // e está na mesma pasta.
    window.location.href = "home.html";
}

btnBuscar.addEventListener("click", showMedicos);
