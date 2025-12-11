const container = document.getElementById('cards-container');

const urlBase = 'http://localhost:3000'
async function fetchData() {
  const response =  await fetch(urlBase+'/enfermeiros')
  const data = await response.json()
  return data;
}

fetchData();

async function showEnfermeiros(){
    const enfermeiros = await fetchData();
    let htmlData = '';
    

    for(const enfermeiro of enfermeiros) {
        let enfermeiroData = `
            <div class="card">
               <img src="${enfermeiro.urlImage}" class="perfil">
               <div class="info">
                <p><strong>Nome:</strong> ${enfermeiro.nome}</p>
                <p><strong>Cargo:</strong> ${enfermeiro.cargo}</p>
                <p><strong>Turno:</strong> ${enfermeiro.turno}</p>
                <p><strong>Status:</strong> ${enfermeiro.status}</p>
               </div>
            </div>
        `
        htmlData  = htmlData + enfermeiroData
    }

    container.innerHTML = htmlData
}

showEnfermeiros()