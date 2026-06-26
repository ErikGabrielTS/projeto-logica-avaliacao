const form = document.getElementById("form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);

  const quadra = formData.get("quadra");
  const lote = formData.get("lote");
  const comprimento = formData.get("comprimento");
  const largura = formData.get("largura");
});
