document.getElementById("formCadastro").addEventListener("submit", async function(e) {
    e.preventDefault();
  
    const usuario = {
      nome: document.getElementById("nome").value,
      cpf: document.getElementById("cpf").value,
      email: document.getElementById("email").value,
      telefone: document.getElementById("telefone").value,
      cep: document.getElementById("cep").value,
    };
  
    const resposta = await fetch("http://localhost:3000/usuarios", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(usuario)
    });
  
    if (resposta.ok) {
      document.getElementById("mensagem").innerText = "Cadastro realizado com sucesso!";
      document.getElementById("formCadastro").reset();
    } else {
      document.getElementById("mensagem").innerText = "Erro ao cadastrar.";
    }
  });
  