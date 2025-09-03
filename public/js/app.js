document.addEventListener("DOMContentLoaded", () => {
  // Selecionando elementos do form
  const form = document.getElementById("cadastro");
  const nome = document.getElementById("nome");
  const categoria = document.getElementById("categoria");
  const aceito = document.getElementById("aceito");
  const arquivo = document.getElementById("arquivo");

  // Selecionando elementos da prévia
  const pNome = document.getElementById("p-nome");
  const pCategoria = document.getElementById("p-categoria");
  const pAceito = document.getElementById("p-aceito");
  const pArquivo = document.getElementById("p-arquivo");

  // Listener para nome (input)
  nome.addEventListener("input", () => {
    pNome.textContent = nome.value || "—";
  });

  // Listener para categoria (change)
  categoria.addEventListener("change", () => {
    pCategoria.textContent = categoria.value || "—";
  });

  // Listener para checkbox (change)
  aceito.addEventListener("change", () => {
    pAceito.textContent = aceito.checked ? "sim" : "não";
  });

  // Listener para arquivo (change)
  arquivo.addEventListener("change", () => {
    if (arquivo.files.length > 0) {
      pArquivo.textContent = arquivo.files[0].name;
    } else {
      pArquivo.textContent = "nenhum";
    }
  });

  // Submit do form (FormData + console.log)
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    console.log("FormData entries:");
    console.log(Object.fromEntries(formData.entries()));
  });
});
