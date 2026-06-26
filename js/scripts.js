const form = document.getElementById("form");
const divCards = document.getElementById("cards-container");

let lotes = [];

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);

  const quadra = formData.get("quadra");
  const lote = formData.get("lote");
  const comprimento = Number(formData.get("comprimento"));
  const largura = Number(formData.get("largura"));

  const lote = {
    descricao: `Quadra ${quadra} - Lote ${lote}`,
    comprimento: comprimento,
    largura: largura,
  };

  adicionarLote(lote);
});

const adicionarLote = (lote) => {
  lotes.push(lote);
};

const atualizarRegistros = () => {};
