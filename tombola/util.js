// Utilidades compartidas por los bancos de preguntas de las ruletas.
(function () {
  const fmt = (x, d = 1) => Number(x).toFixed(d).replace(".", "{,}"); // coma decimal dentro de $...$
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const sg = (x) => (x < 0 ? "-" : "+");
  // notación científica en LaTeX: sci(143000, 2) -> 1{,}43\cdot 10^{5}
  const sci = (x, d = 2) => {
    if (x === 0) return "0";
    const e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
    return `${fmt(m, d)}\\cdot 10^{${e}}`;
  };
  const T = String.raw;
  // Pregunta de concepto: S(id, grupo, titulo, enunciado, solucion)
  const S = (id, grupo, titulo, enunciado, solucion) => ({ id, grupo, tipo: "concepto", titulo, gen: () => ({ enunciado, solucion }) });
  // Pregunta de cálculo: K(id, grupo, titulo, gen)
  const K = (id, grupo, titulo, gen) => ({ id, grupo, tipo: "calculo", titulo, gen });
  window.RU = { fmt, pick, sg, sci, T, S, K };
})();
