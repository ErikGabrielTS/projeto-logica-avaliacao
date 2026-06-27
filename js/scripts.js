import {
  calcularArea,
  calcularValorAdicional,
  calcularValorLote,
} from "./calculos_scripts.js";

const form = document.getElementById("form");
const divCards = document.getElementById("cards-container");

const lotesList = [];

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);

  const descricaoQuadra = formData.get("quadra");
  const descricaoLote = formData.get("lote");
  const comprimento = Number(formData.get("comprimento"));
  const largura = Number(formData.get("largura"));
  const area = calcularArea(comprimento, largura);
  const valorLote = calcularValorLote(area);

  const lote = {
    descricao: `Quadra ${descricaoQuadra} - Lote ${descricaoLote}`,
    comprimento: comprimento,
    largura: largura,
    area: area,
    valor: valorLote,
    valorAdicional: calcularValorAdicional(valorLote),
  };

  adicionarLote(lote);

  atualizarCardsLotes(lotesList);

  form.reset();
});

const adicionarLote = (lote) => {
  lotesList.push(lote);
};

const atualizarCardsLotes = (lotes) => {
  divCards.innerHTML = "";

  if (lotes.length === 0) {
    divCards.innerHTML = "<p>Ainda não há lotes cadastrados.</p>";
    return;
  }

  lotes.forEach((lote) => {
    const templateCard = `
        <div class="card">
            <h3>${lote.descricao}</h3>
            <ul>
                <li><span>Comprimento</span><strong>${lote.comprimento
                  .toFixed(2)
                  .replace(".", ",")} m</strong></li>
                <li><span>Largura</span><strong>${lote.largura
                  .toFixed(2)
                  .replace(".", ",")} m</strong></li>
                <li><span>Área</span><strong>${lote.area
                  .toFixed(2)
                  .replace(".", ",")} m2</strong></li>
                <li><span>Valor do lote</span><strong>R$ ${lote.valor
                  .toFixed(2)
                  .replace(".", ",")}</strong></li>
                <li>
                    <span>Valor adicional</span><strong>${
                      lote.valorAdicional === 0
                        ? "Isento"
                        : `R$ ${lote.valorAdicional.toFixed(2).replace(".", ",")}`
                    }</strong>
                </li>
                <li><span>Valor Final</span><strong>R$ ${(
                  lote.valor + lote.valorAdicional
                )
                  .toFixed(2)
                  .replace(".", ",")}</strong></li>
            </ul>
        </div>`;

    divCards.innerHTML += templateCard;
  });
};
