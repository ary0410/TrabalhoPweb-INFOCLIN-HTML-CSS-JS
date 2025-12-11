
const form = document.getElementById('formTriagem');
const resultado = document.getElementById('resultado');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const sintoma = document.getElementById('sintoma').value;

  try {
    const response = await fetch(
      `http://localhost:3000/triagem/medico?sintoma=${encodeURIComponent(sintoma)}`,
      { method: 'GET' }
    );

    if (!response.ok) {
      throw new Error('Erro na API');
    }

    const { medico } = await response.json();

    resultado.innerHTML = `
      <h3>Médico para sintoma "${sintoma}"</h3>
      <p><strong>Nome:</strong> ${medico.nome}</p>
      <p><strong>Especialidade:</strong> ${medico.especialidade}</p>
      <p><strong>Telefone:</strong> ${medico.telefone}</p>
      <p><strong>Cidade:</strong> ${medico.cidade}</p>
    `;
  } catch (error) {
    resultado.innerHTML = `<p style="color:red;">Erro ao buscar médico.</p>`;
  }
});

