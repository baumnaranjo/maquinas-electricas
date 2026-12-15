// Banco de preguntas de la ruleta. Cada pregunta: { id, clase, tipo, titulo, gen() -> { enunciado, solucion } }
// Los textos usan LaTeX entre $...$ (en línea) y $$...$$ (en bloque); se renderizan con KaTeX local.
// Las de cálculo sortean datos nuevos en cada salida.
(function () {
  const fmt = (x, d = 1) => Number(x).toFixed(d).replace(".", "{,}"); // coma decimal dentro de $...$
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const R = { pick, fmt };
  const sg = (x) => (x < 0 ? "-" : "+");
  const S = (id, clase, titulo, enunciado, solucion) => ({ id, clase, tipo: "concepto", titulo, gen: () => ({ enunciado, solucion }) });
  const T = String.raw;
  const P = [];

  // ---------- Clase 18: Generador síncrono (I) ----------
  P.push(S("c18-1", 18, "Devanado de campo", "¿Qué es el devanado de campo de un generador síncrono y dónde está ubicado? ¿Qué tipo de corriente lo alimenta?", "Es el devanado del rotor que se alimenta con corriente continua para formar un electroimán (el rotor también puede usar imanes permanentes). Su campo gira con el rotor, movido por una máquina motriz (turbina), e induce voltaje en los devanados del estator (inducido)."));
  P.push(S("c18-2", 18, "Quién induce a quién", "Describe el principio de funcionamiento: ¿qué gira, qué campo se produce y dónde aparece el voltaje alterno?", "Una máquina motriz hace girar el rotor. El campo magnético del rotor gira con él y corta los conductores del estator. Por la ley de Faraday se induce un voltaje alterno en los devanados del estator (inducido)."));
  P.push(S("c18-3", 18, "Polos salientes o cilíndricos", "Un generador de $2$ polos y otro de $12$ polos: ¿qué tipo de rotor (cilíndrico o de polos salientes) usarías en cada uno? Justifica.", "$2$ polos: rotor cilíndrico (polos no salientes), para alta velocidad (p. ej. turbinas de vapor). $12$ polos: polos salientes, que se usan desde $4$ polos y a baja velocidad (p. ej. centrales hidroeléctricas)."));
  P.push(S("c18-4", 18, "Anillos rozantes y escobillas", "¿Cómo llega la corriente continua al devanado de campo en un rotor que gira con anillos rozantes? Nombra dos problemas de este sistema.", "Cada extremo del devanado de campo va a un anillo rozante aislado del eje; las escobillas (carbón o grafito) deslizan sobre los anillos y llevan la CC desde una fuente externa. Problemas: mantenimiento por desgaste de escobillas y pérdidas por caída de voltaje en ellas, sobre todo con corrientes de campo altas."));
  P.push(S("c18-5", 18, "Excitatriz sin escobillas", "Explica cómo funciona una excitatriz sin escobillas (brushless): ¿qué está en el estator, qué está en el eje y qué corriente se ajusta para controlar el generador principal?", "El excitador es un pequeño generador de CA: su circuito de campo está en el estator y su armadura en el eje del rotor. Su salida trifásica se rectifica con un rectificador montado también en el eje y esa CC alimenta el campo del generador principal. Se controla ajustando la corriente de campo del excitador (en el estator)."));
  P.push(S("c18-6", 18, "Ventaja del brushless", "¿Qué ventajas tiene la excitatriz sin escobillas frente a anillos y escobillas?", "No hay contacto mecánico entre rotor y estator, así que se reduce el mantenimiento y aumenta la confiabilidad."));
  P.push(S("c18-7", 18, "¿Por qué \"síncrono\"?", "¿Qué significa que el generador sea síncrono? ¿Qué dos magnitudes quedan atadas?", T`La frecuencia eléctrica generada está sincronizada con la velocidad mecánica del rotor:
$$ f = \frac{P\,n}{120} $$
Si el rotor gira a velocidad constante, la frecuencia queda fija.`));
  P.push(S("c18-8", 18, "Hidro vs. vapor", "Una central hidroeléctrica gira a baja velocidad y una térmica a vapor a alta velocidad. ¿Cuál tiene más polos y por qué? Ambas generan a $50\\ \\text{Hz}$.", T`Con $f$ fija, el número de polos queda
$$ P = \frac{120\,f}{n} $$
A menor velocidad, más polos. La hidroeléctrica (baja velocidad) tiene más polos (rotor de polos salientes); la térmica (alta velocidad) tiene $2$ o $4$ polos (rotor cilíndrico).`));

  P.push({ id: "k18-1", clase: 18, tipo: "calculo", titulo: "Velocidad síncrona", gen: () => {
    const f = pick([50, 60]), p = pick([2, 4, 6, 8, 10, 12, 16, 20]), n = 120 * f / p;
    return { enunciado: T`Un generador síncrono de $${p}$ polos entrega $${f}\ \text{Hz}$. ¿A qué velocidad debe girar el rotor?`,
      solucion: T`$$ n = \frac{120\,f}{P} = \frac{120\cdot ${f}}{${p}} = ${fmt(n, 0)}\ \text{r/min} $$` };
  } });
  P.push({ id: "k18-2", clase: 18, tipo: "calculo", titulo: "Número de polos", gen: () => {
    const f = pick([50, 60]), p = pick([4, 6, 8, 10, 12, 20, 24]), n = 120 * f / p;
    return { enunciado: T`Una turbina hidráulica mueve un generador a $${fmt(n, 0)}\ \text{r/min}$ y se requieren $${f}\ \text{Hz}$. ¿Cuántos polos debe tener el generador?`,
      solucion: T`$$ P = \frac{120\,f}{n} = \frac{120\cdot ${f}}{${fmt(n, 0)}} = ${p}\ \text{polos} $$` };
  } });
  P.push({ id: "k18-3", clase: 18, tipo: "calculo", titulo: "Frecuencia generada", gen: () => {
    const p = pick([2, 4, 6, 8]), f0 = pick([50, 60]), n = 120 * f0 / p, k = pick([0.9, 0.95, 1.05]), n2 = n * k, f2 = p * n2 / 120;
    return { enunciado: T`Un generador de $${p}$ polos gira a $${fmt(n, 0)}\ \text{r/min}$ y entrega $${f0}\ \text{Hz}$. Si la turbina cambia su velocidad a $${fmt(n2, 1)}\ \text{r/min}$, ¿cuál es la nueva frecuencia?`,
      solucion: T`$$ f = \frac{P\,n}{120} = \frac{${p}\cdot ${fmt(n2, 1)}}{120} = ${fmt(f2, 2)}\ \text{Hz} $$
La frecuencia varía $${fmt((k - 1) * 100, 0)}\,\%$ igual que la velocidad.` };
  } });

  // ---------- Clase 19: Generador síncrono (II) ----------
  P.push(S("c19-1", 19, "Voltaje interno generado", "¿De qué depende el voltaje interno generado $E_A$? ¿Y de qué depende el flujo?", T`$E_A$ es proporcional al flujo $\phi$ y a la velocidad de rotación (frecuencia):
$$ E_A = K\,\phi\,\omega $$
El flujo depende de la corriente de campo $I_F$ del rotor.`));
  P.push(S("c19-2", 19, "Terminales vs. interno", "¿Por qué el voltaje en terminales $V_\\phi$ no es igual al voltaje interno $E_A$? ¿Cuándo serían iguales?", "Cuando circula corriente por el inducido aparecen la reacción del inducido, la reactancia de autoinductancia y la resistencia del estator, que restan al voltaje interno. Solo coinciden si no circula corriente de armadura (en vacío)."));
  P.push(S("c19-3", 19, "Reacción del inducido", "Define reacción del inducido. ¿Quién la produce y qué efecto tiene sobre el campo del rotor?", T`La corriente trifásica del estator produce su propio campo magnético giratorio, que altera (distorsiona) el campo original del rotor. Ese campo induce un voltaje propio en el estator:
$$ E_{est} = -jX\,I_A $$`));
  P.push(S("c19-4", 19, "Ángulo de par", "¿Qué es el ángulo de par $\\delta$? ¿Entre qué dos fasores se mide?", "Es el ángulo entre el voltaje interno $E_A$ y el voltaje en terminales $V_\\phi$."));
  P.push(S("c19-5", 19, "Circuito equivalente por fase", "Describe el circuito equivalente por fase de un generador síncrono y nombra cada elemento.", T`Fuente $E_A$ (voltaje interno), en serie con la reactancia síncrona $jX_S$ (suma de la reactancia de reacción del inducido y la de autoinductancia del estator) y la resistencia del estator $R_A$, hasta el voltaje en terminales $V_\phi$:
$$ E_A = V_\phi + R_A\,I_A + jX_S\,I_A $$`));
  P.push(S("c19-6", 19, "F.p. y voltaje interno", "Con la misma $V_\\phi$ y la misma $I_A$, ¿para qué carga se necesita mayor $E_A$: factor de potencia en atraso o en adelanto? ¿Qué implica para la corriente de campo?", "Con carga en atraso (inductiva) se necesita un $E_A$ mayor que con carga en adelanto (capacitiva). Por tanto, para mantener el mismo voltaje en terminales, las cargas en atraso requieren mayor corriente de campo."));
  P.push(S("c19-7", 19, "Despreciar la resistencia", "¿Por qué en muchos problemas se desprecia $R_A$ del generador síncrono?", "Porque la reactancia síncrona $X_S$ suele ser mucho mayor que la resistencia del devanado, de modo que $R_A$ influye muy poco en el resultado."));
  P.push(S("c19-8", 19, "Diagrama fasorial", "Describe cómo cambia la posición de $I_A$ respecto de $V_\\phi$ en los tres casos: f.p. unitario, en atraso y en adelanto.", "Unitario: $I_A$ en fase con $V_\\phi$ (carga resistiva). En atraso: $I_A$ queda detrás de $V_\\phi$ (carga inductiva). En adelanto: $I_A$ queda delante de $V_\\phi$ (carga capacitiva)."));
  P.push(S("c19-9", 19, "Frecuencia constante", "Para que la red mantenga $50$ o $60\\ \\text{Hz}$ constantes, ¿qué debe mantenerse constante en el generador?", T`La velocidad del rotor (y por tanto la velocidad mecánica de la máquina motriz), ya que $f = P\,n/120$.`));

  P.push({ id: "k19-1", clase: 19, tipo: "calculo", titulo: "Voltaje interno y flujo", gen: () => {
    const ea = pick([220, 240, 254, 266, 277]), k = pick([0.8, 0.9, 1.1, 1.2, 1.25]), ea2 = ea * k;
    return { enunciado: T`Un generador síncrono produce $E_A = ${ea}\ \text{V}$ por fase a velocidad nominal. Con la misma velocidad se cambia la corriente de campo y el flujo pasa a $${fmt(k * 100, 0)}\,\%$ del valor inicial (zona lineal). ¿Cuánto vale $E_A$?`,
      solucion: T`$E_A = K\,\phi\,\omega$ y $\omega$ no cambia, así que $E_A \propto \phi$:
$$ E_A = ${ea}\cdot ${fmt(k, 2)} = ${fmt(ea2, 1)}\ \text{V por fase} $$` };
  } });
  P.push({ id: "k19-2", clase: 19, tipo: "calculo", titulo: "Voltaje interno y velocidad", gen: () => {
    const p = 4, f = pick([50, 60]), n = 120 * f / p, k = pick([0.8, 0.9, 1.1]), n2 = n * k, ea = pick([240, 250, 260]), ea2 = ea * k;
    return { enunciado: T`Un generador de $4$ polos gira a $${fmt(n, 0)}\ \text{r/min}$ con $E_A = ${ea}\ \text{V}$ (por fase). Con la misma corriente de campo gira ahora a $${fmt(n2, 0)}\ \text{r/min}$. ¿Cuánto vale $E_A$ y cuál es la nueva frecuencia?`,
      solucion: T`Con el mismo flujo, $E_A$ es proporcional a la velocidad:
$$ E_A = ${ea}\cdot\frac{${fmt(n2, 0)}}{${fmt(n, 0)}} = ${fmt(ea2, 1)}\ \text{V} $$
$$ f = \frac{4\cdot ${fmt(n2, 0)}}{120} = ${fmt(4 * n2 / 120, 1)}\ \text{Hz} $$` };
  } });
  P.push({ id: "k19-3", clase: 19, tipo: "calculo", titulo: "Voltaje interno bajo carga", gen: () => {
    const VL = pick([400, 460, 480, 690]), IA = pick([30, 40, 50, 60, 80, 100]), XS = pick([1.0, 1.2, 1.5, 2.0]), RA = pick([0, 0.1, 0.2]);
    const [nombre, fp, sgn] = pick([["unitario", 1, 0], ["en atraso", 0.8, -1], ["en adelanto", 0.8, 1]]);
    const vph = VL / Math.sqrt(3), th = sgn * Math.acos(fp);
    const ir = IA * Math.cos(th), ii = IA * Math.sin(th);
    const dr = RA * ir - XS * ii, di = RA * ii + XS * ir;
    const er = vph + dr, ei = di, ea = Math.hypot(er, ei), delta = Math.atan2(ei, er) * 180 / Math.PI;
    return { enunciado: T`Un generador síncrono trifásico en estrella entrega $${VL}\ \text{V}$ de línea a una carga con corriente $${IA}\ \text{A}$ y factor de potencia ${fp === 1 ? "unitario" : "$0{,}8$ " + nombre}. Tiene $X_S = ${fmt(XS, 1)}\ \Omega$ y $R_A = ${fmt(RA, 1)}\ \Omega$ por fase. Calcula el voltaje interno $E_A$ (módulo) y el ángulo de par $\delta$.`,
      solucion: [
        T`$$ V_\phi = \frac{${VL}}{\sqrt{3}} = ${fmt(vph, 1)}\ \text{V}\angle 0^\circ \quad\text{(referencia)} $$`,
        T`$$ I_A = ${IA}\angle ${fmt(th * 180 / Math.PI, 1)}^\circ = ${fmt(ir, 1)} ${sg(ii)} j${fmt(Math.abs(ii), 1)}\ \text{A} $$`,
        T`$$ E_A = V_\phi + (R_A + jX_S)\,I_A = ${fmt(vph, 1)} + ${fmt(dr, 1)} ${sg(di)} j${fmt(Math.abs(di), 1)} = ${fmt(er, 1)} ${sg(ei)} j${fmt(Math.abs(ei), 1)}\ \text{V} $$`,
        T`$$ |E_A| = ${fmt(ea, 1)}\ \text{V por fase}\ (${fmt(ea * Math.sqrt(3), 0)}\ \text{V de línea}),\qquad \delta = ${fmt(delta, 1)}^\circ $$`,
      ].join("\n") };
  } });

  window.PREGUNTAS = P;
  window.TOMBOLA_UTIL = R;
})();
