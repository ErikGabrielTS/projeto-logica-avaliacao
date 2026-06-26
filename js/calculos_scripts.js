export const calcularArea = (comprimento, largura) => {
  return comprimento * largura;
};

export const calcularValorLote = (area) => {
  return area * 550;
};

export const calcularValorAdicional = (valorLote) => {
  if (valorLote <= 20000) {
    return 0;
  } else if (valorLote > 20000 && valorLote <= 100000) {
    return valorLote * 0.05;
  } else if (valorLote > 100000 && valorLote <= 500000) {
    return valorLote * 0.1;
  } else if (valorLote > 500000 && valorLote <= 1000000) {
    return valorLote * 0.15;
  } else {
    return valorLote * 0.2;
  }
};
