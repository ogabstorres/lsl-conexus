// Ativa e desativa os dropdowns
document.querySelectorAll(".dropdown-btn").forEach(button => {
  button.addEventListener("click", () => {
    const dropdown = button.nextElementSibling;
    const arrow = button.querySelector(".arrow");

    if (dropdown.classList.contains("show")) {
      dropdown.classList.remove("show");
      arrow.style.transform = "rotate(0deg)";
    } else {
      dropdown.classList.add("show");
      arrow.style.transform = "rotate(90deg)";
    }
  });
});

// Conteúdo dinâmico
const mainContent = document.getElementById("main-content");

const telas = {
  "viagem-interno": `
    <h1>Controle de Viagem Interno</h1>
    <p>Aqui vai o painel de viagens internas.</p>
  `,
  "fcde": `
    <h1>Preenchimento de FCDE</h1>
    <p>Aqui vai o formulário digital de FCDE.</p>
  `,
  "historico-interno": `
    <h1>Histórico de Arquivos</h1>
    <p>Aqui você poderá consultar os arquivos registrados.</p>
  `
};

// Adiciona evento de clique nos itens com ID
Object.keys(telas).forEach(id => {
  const item = document.getElementById(id);
  if (item) {
    item.addEventListener("click", () => {
      mainContent.innerHTML = telas[id];
    });
  }
});