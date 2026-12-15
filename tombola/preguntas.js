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

  // ---------- Clase 20: Generador síncrono (III) ----------
  P.push(S("c20-1", 20, "Velocidad constante", "¿Por qué el motor primario de un generador síncrono debe mantener velocidad constante sin importar la carga? ¿Qué pasaría si la velocidad variara?", T`Porque la frecuencia eléctrica depende de la velocidad del rotor:
$$ f = \frac{P\,n}{120} $$
Si la velocidad varía, la frecuencia del sistema también, y eso puede provocar fallos en la red.`));
  P.push(S("c20-2", 20, "Flujo de potencia", "Describe el flujo de potencia de un generador síncrono desde la entrada mecánica hasta la salida eléctrica: ¿qué pérdidas hay y en qué orden aparecen?", T`La potencia mecánica de entrada $P_{ent}=\tau_{ap}\,\omega_m$ pierde primero las pérdidas mecánicas (fricción y ventilación) y las del núcleo, y las pérdidas dispersas. Lo que queda es la potencia convertida:
$$ P_{conv} = \tau_{ind}\,\omega_m = 3\,E_A\,I_A\cos\gamma $$
A esta se le restan las pérdidas en el cobre del estator $3\,I_A^2 R_A$, y resulta la potencia de salida:
$$ P_{sal} = 3\,V_\phi\,I_A\cos\theta $$`));
  P.push(S("c20-3", 20, "Qué pérdidas dependen de qué", "Clasifica las pérdidas de un generador síncrono: ¿cuáles son prácticamente constantes (a velocidad constante) y cuáles dependen de la carga?", T`Fricción y ventilación y pérdidas del núcleo: casi constantes a velocidad y flujo constantes. Pérdidas en el cobre del estator $3\,I_A^2R_A$: dependen del cuadrado de la corriente de carga (más cobre del campo en el rotor). Las pérdidas dispersas crecen con la carga.`));
  P.push(S("c20-4", 20, "Eficiencia", "Define la eficiencia de un generador síncrono y explica por qué siempre es menor que $100\\,\\%$.", T`$$ \eta = \frac{P_{sal}}{P_{ent}}\cdot 100\,\% $$
Es menor que $100\,\%$ porque parte de la potencia mecánica de entrada se disipa como pérdidas (mecánicas, de núcleo, de cobre y dispersas).`));
  P.push(S("c20-5", 20, "Potencia máxima", "Con $R_A$ despreciable, ¿de qué variables depende la potencia entregada por el generador y para qué ángulo de par se alcanza el máximo?", T`$$ P = \frac{3\,V_\phi\,E_A}{X_S}\,\sin\delta \qquad\Rightarrow\qquad P_{max} = \frac{3\,V_\phi\,E_A}{X_S}\ \text{ para }\ \delta = 90^\circ $$
Más allá de ese límite el generador pierde el sincronismo.`));
  P.push(S("c20-6", 20, "Ensayo de circuito abierto", "Describe la prueba de circuito abierto: ¿cómo se hace, qué se mide y qué se obtiene?", T`Con el generador girando a velocidad nominal y los terminales abiertos ($I_A=0$) se varía la corriente de campo $I_F$ y se mide el voltaje en terminales $V_T$. Como no hay caída en el estator, $E_A=V_\phi$, y se obtiene la curva de circuito abierto $E_A$ en función de $I_F$ (con saturación a corrientes altas).`));
  P.push(S("c20-7", 20, "Ensayo de cortocircuito", "Describe la prueba de cortocircuito: ¿cómo se hace, qué se mide y qué se obtiene?", T`Con velocidad nominal se ponen los terminales en cortocircuito y se aumenta $I_F$ gradualmente, midiendo la corriente de armadura $I_{A,SC}$ (que no debe exceder la nominal). Como $V_\phi=0$, la corriente solo está limitada por $R_A+jX_S$, y da una recta (casi lineal) de $I_{A,SC}$ en función de $I_F$. Con las dos pruebas:
$$ X_S \approx \frac{E_A}{I_{A,SC}} $$`));
  P.push(S("c20-8", 20, "Por qué la corriente de cortocircuito es lineal", "En la prueba de cortocircuito, ¿por qué la relación entre $I_{A,SC}$ e $I_F$ es casi lineal aunque la máquina se satura en circuito abierto?", T`En cortocircuito la corriente de armadura es casi puramente reactiva y su campo se opone al del rotor, así que el flujo neto en la máquina es pequeño y la máquina no se satura. Por eso $I_{A,SC}$ crece proporcional a $I_F$.`));
  P.push(S("c20-9", 20, "Prueba de CC", "¿Cómo se estima la resistencia del devanado de armadura y por qué se usa corriente continua?", T`Se aplica un voltaje de CC al devanado con la máquina detenida y se mide la corriente. Con CC la reactancia vale cero ($X=0\,\Omega$), así que la relación $V/I$ da solo la resistencia. En estrella, entre dos terminales se miden dos fases en serie:
$$ R_A = \frac{V_{CC}}{2\,I_{CC}} $$`));
  P.push(S("c20-10", 20, "Saturación y reactancia", "¿Qué efecto tiene la saturación del hierro sobre la reactancia síncrona calculada con las pruebas?", T`$X_S$ se calcula con $E_A$ de la curva de circuito abierto y con $I_{A,SC}$ de la recta de cortocircuito, para el mismo $I_F$. Con $I_F$ bajo ($E_A$ en la zona lineal) se obtiene el valor no saturado; a $I_F$ nominal, donde la máquina se satura, $X_S$ es menor. Por eso se indica con qué $I_F$ se calculó.`));

  P.push({ id: "k20-1", clase: 20, tipo: "calculo", titulo: "Potencia de salida", gen: () => {
    const VL = pick([400, 460, 480, 690]), IA = pick([40, 60, 80, 100, 150]), fp = pick([0.8, 0.85, 0.9, 0.95]), P3 = Math.sqrt(3) * VL * IA * fp / 1000;
    return { enunciado: T`Un generador síncrono trifásico entrega $${VL}\ \text{V}$ de línea y $${IA}\ \text{A}$ con factor de potencia $${fmt(fp, 2)}$ en atraso. ¿Qué potencia activa entrega a la carga?`,
      solucion: T`$$ P_{sal} = \sqrt{3}\,V_L\,I_L\cos\theta = \sqrt{3}\cdot ${VL}\cdot ${IA}\cdot ${fmt(fp, 2)} = ${fmt(P3, 1)}\ \text{kW} $$` };
  } });
  P.push({ id: "k20-2", clase: 20, tipo: "calculo", titulo: "Pérdidas y eficiencia", gen: () => {
    const VL = pick([460, 480, 690]), IA = pick([60, 80, 100, 120]), fp = pick([0.8, 0.9]), RA = pick([0.05, 0.08, 0.1]), pf = pick([1.5, 2, 3]), pnu = pick([1.0, 1.5, 2.5]), pm = pick([2, 3, 4]);
    const Psal = Math.sqrt(3) * VL * IA * fp / 1000, Pcu = 3 * IA * IA * RA / 1000, Pent = Psal + Pcu + pf + pnu + pm, eta = Psal / Pent * 100;
    return { enunciado: T`Un generador síncrono en estrella entrega $${VL}\ \text{V}$ y $${IA}\ \text{A}$ con $\cos\theta=${fmt(fp, 1)}$. Su resistencia de armadura es $R_A=${fmt(RA, 2)}\ \Omega$ por fase. Las pérdidas de fricción y ventilación son $${fmt(pf, 1)}\ \text{kW}$, las del núcleo $${fmt(pnu, 1)}\ \text{kW}$ y las dispersas $${fmt(pm, 1)}\ \text{kW}$ (desprecie las pérdidas del campo). Calcula la potencia de entrada y la eficiencia.`,
      solucion: [
        T`$$ P_{sal} = \sqrt{3}\cdot ${VL}\cdot ${IA}\cdot ${fmt(fp, 1)} = ${fmt(Psal, 1)}\ \text{kW} $$`,
        T`$$ P_{cu} = 3\,I_A^2 R_A = 3\cdot ${IA}^2\cdot ${fmt(RA, 2)} = ${fmt(Pcu, 2)}\ \text{kW} $$`,
        T`$$ P_{ent} = P_{sal} + P_{cu} + P_{fv} + P_{nuc} + P_{disp} = ${fmt(Psal, 1)} + ${fmt(Pcu, 2)} + ${fmt(pf, 1)} + ${fmt(pnu, 1)} + ${fmt(pm, 1)} = ${fmt(Pent, 1)}\ \text{kW} $$`,
        T`$$ \eta = \frac{P_{sal}}{P_{ent}} = \frac{${fmt(Psal, 1)}}{${fmt(Pent, 1)}} = ${fmt(eta, 1)}\,\% $$`,
      ].join("\n") };
  } });
  P.push({ id: "k20-3", clase: 20, tipo: "calculo", titulo: "Torque inducido", gen: () => {
    const p = pick([2, 4, 6]), f = pick([50, 60]), n = 120 * f / p, Pc = pick([50, 100, 200, 500]), w = 2 * Math.PI * n / 60, tau = Pc * 1000 / w;
    return { enunciado: T`Un generador de $${p}$ polos a $${f}\ \text{Hz}$ tiene una potencia convertida $P_{conv}=${Pc}\ \text{kW}$. ¿Cuál es el torque inducido en el eje?`,
      solucion: [
        T`$$ n = \frac{120\,f}{P} = ${fmt(n, 0)}\ \text{r/min} \quad\Rightarrow\quad \omega_m = \frac{2\pi\,n}{60} = ${fmt(w, 1)}\ \text{rad/s} $$`,
        T`$$ \tau_{ind} = \frac{P_{conv}}{\omega_m} = \frac{${Pc}\,000}{${fmt(w, 1)}} = ${fmt(tau, 0)}\ \text{N·m} $$`,
      ].join("\n") };
  } });
  P.push({ id: "k20-4", clase: 20, tipo: "calculo", titulo: "Potencia máxima", gen: () => {
    const VL = pick([460, 480, 690]), vph = VL / Math.sqrt(3), k = pick([1.2, 1.3, 1.5]), ea = vph * k, XS = pick([1.0, 1.5, 2.0]), d = pick([20, 30, 40]);
    const Pmax = 3 * vph * ea / XS / 1000, P2 = Pmax * Math.sin(d * Math.PI / 180);
    return { enunciado: T`Un generador síncrono trifásico en estrella de $${VL}\ \text{V}$ (línea) tiene $X_S=${fmt(XS, 1)}\ \Omega$ por fase y $R_A$ despreciable. Con una corriente de campo tal que $E_A=${fmt(ea, 1)}\ \text{V}$ por fase, calcula la potencia máxima que puede entregar y la potencia con $\delta=${d}^\circ$.`,
      solucion: [
        T`$$ V_\phi = \frac{${VL}}{\sqrt{3}} = ${fmt(vph, 1)}\ \text{V} $$`,
        T`$$ P_{max} = \frac{3\,V_\phi\,E_A}{X_S} = \frac{3\cdot ${fmt(vph, 1)}\cdot ${fmt(ea, 1)}}{${fmt(XS, 1)}} = ${fmt(Pmax, 1)}\ \text{kW}\quad(\delta=90^\circ) $$`,
        T`$$ P(\delta=${d}^\circ) = P_{max}\sin ${d}^\circ = ${fmt(P2, 1)}\ \text{kW} $$`,
      ].join("\n") };
  } });
  P.push({ id: "k20-5", clase: 20, tipo: "calculo", titulo: "Resistencia por prueba de CC", gen: () => {
    const Vdc = pick([6, 8, 10, 12]), Idc = pick([20, 25, 30, 40]), RA = Vdc / (2 * Idc);
    return { enunciado: T`A un generador síncrono en estrella detenido se le aplica $${Vdc}\ \text{V}$ de CC entre dos terminales y circula $${Idc}\ \text{A}$. ¿Cuánto vale la resistencia de armadura por fase?`,
      solucion: T`Entre dos terminales hay dos fases en serie:
$$ R_A = \frac{V_{CC}}{2\,I_{CC}} = \frac{${Vdc}}{2\cdot ${Idc}} = ${fmt(RA, 3)}\ \Omega $$` };
  } });
  P.push({ id: "k20-6", clase: 20, tipo: "calculo", titulo: "Reactancia síncrona por ensayos", gen: () => {
    const VL = pick([420, 480, 540, 600]), Isc = pick([200, 250, 300, 350]), Vdc = pick([8, 10, 12]), Idc = pick([20, 25, 30]);
    const RA = Vdc / (2 * Idc), ea = VL / Math.sqrt(3), z = ea / Isc, xs = Math.sqrt(z * z - RA * RA);
    return { enunciado: T`Un generador síncrono en estrella con corriente de campo nominal da, en circuito abierto, $V_{T}=${VL}\ \text{V}$ de línea y, en cortocircuito con la misma $I_F$, $I_{L,SC}=${Isc}\ \text{A}$. Con CC se midió $${Vdc}\ \text{V}$ entre dos terminales con $${Idc}\ \text{A}$. Calcula $R_A$ y $X_S$ por fase.`,
      solucion: [
        T`$$ R_A = \frac{V_{CC}}{2\,I_{CC}} = \frac{${Vdc}}{2\cdot ${Idc}} = ${fmt(RA, 3)}\ \Omega $$`,
        T`$$ E_A = \frac{V_{T,CA}}{\sqrt{3}} = \frac{${VL}}{\sqrt{3}} = ${fmt(ea, 1)}\ \text{V} \qquad I_{A,SC} = ${Isc}\ \text{A} $$`,
        T`$$ Z_S = \frac{E_A}{I_{A,SC}} = \frac{${fmt(ea, 1)}}{${Isc}} = ${fmt(z, 3)}\ \Omega $$`,
        T`$$ X_S = \sqrt{Z_S^2 - R_A^2} = \sqrt{${fmt(z, 3)}^2 - ${fmt(RA, 3)}^2} = ${fmt(xs, 3)}\ \Omega $$`,
      ].join("\n") };
  } });

  window.PREGUNTAS = P;
  window.TOMBOLA_UTIL = R;
})();
