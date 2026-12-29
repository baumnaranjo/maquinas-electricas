// Banco de preguntas de la ruleta. Cada pregunta: { id, clase, tipo, titulo, gen() -> { enunciado, solucion } }
// Los textos usan LaTeX entre $...$ (en línea) y $$...$$ (en bloque); se renderizan con KaTeX local.
// Las de cálculo sortean datos nuevos en cada salida.
(function () {
  const { fmt, pick, sg, T } = window.RU;
  const S = (id, clase, titulo, enunciado, solucion) => window.RU.S(id, "c" + clase, titulo, enunciado, solucion);
  const P = [];

  // ---------- Clase 17: Generador síncrono (I) ----------
  P.push(S("c17-1", 17, "Devanado de campo", "¿Qué es el devanado de campo de un generador síncrono y dónde está ubicado? ¿Qué tipo de corriente lo alimenta?", "Es el devanado del rotor que se alimenta con corriente continua para formar un electroimán (el rotor también puede usar imanes permanentes). Su campo gira con el rotor, movido por una máquina motriz (turbina), e induce voltaje en los devanados del estator (inducido)."));
  P.push(S("c17-2", 17, "Quién induce a quién", "Describe el principio de funcionamiento: ¿qué gira, qué campo se produce y dónde aparece el voltaje alterno?", "Una máquina motriz hace girar el rotor. El campo magnético del rotor gira con él y corta los conductores del estator. Por la ley de Faraday se induce un voltaje alterno en los devanados del estator (inducido)."));
  P.push(S("c17-3", 17, "Polos salientes o cilíndricos", "Un generador de $2$ polos y otro de $12$ polos: ¿qué tipo de rotor (cilíndrico o de polos salientes) usarías en cada uno? Justifica.", "$2$ polos: rotor cilíndrico (polos no salientes), para alta velocidad (p. ej. turbinas de vapor). $12$ polos: polos salientes, que se usan desde $4$ polos y a baja velocidad (p. ej. centrales hidroeléctricas)."));
  P.push(S("c17-4", 17, "Anillos rozantes y escobillas", "¿Cómo llega la corriente continua al devanado de campo en un rotor que gira con anillos rozantes? Nombra dos problemas de este sistema.", "Cada extremo del devanado de campo va a un anillo rozante aislado del eje; las escobillas (carbón o grafito) deslizan sobre los anillos y llevan la CC desde una fuente externa. Problemas: mantenimiento por desgaste de escobillas y pérdidas por caída de voltaje en ellas, sobre todo con corrientes de campo altas."));
  P.push(S("c17-5", 17, "Excitatriz sin escobillas", "Explica cómo funciona una excitatriz sin escobillas (brushless): ¿qué está en el estator, qué está en el eje y qué corriente se ajusta para controlar el generador principal?", "El excitador es un pequeño generador de CA: su circuito de campo está en el estator y su armadura en el eje del rotor. Su salida trifásica se rectifica con un rectificador montado también en el eje y esa CC alimenta el campo del generador principal. Se controla ajustando la corriente de campo del excitador (en el estator)."));
  P.push(S("c17-6", 17, "Ventaja del brushless", "¿Qué ventajas tiene la excitatriz sin escobillas frente a anillos y escobillas?", "No hay contacto mecánico entre rotor y estator, así que se reduce el mantenimiento y aumenta la confiabilidad."));
  P.push(S("c17-7", 17, "¿Por qué \"síncrono\"?", "¿Qué significa que el generador sea síncrono? ¿Qué dos magnitudes quedan atadas?", T`La frecuencia eléctrica generada está sincronizada con la velocidad mecánica del rotor:
$$ f = \frac{P\,n}{120} $$
Si el rotor gira a velocidad constante, la frecuencia queda fija.`));
  P.push(S("c17-8", 17, "Hidro vs. vapor", "Una central hidroeléctrica gira a baja velocidad y una térmica a vapor a alta velocidad. ¿Cuál tiene más polos y por qué? Ambas generan a $50\\ \\text{Hz}$.", T`Con $f$ fija, el número de polos queda
$$ P = \frac{120\,f}{n} $$
A menor velocidad, más polos. La hidroeléctrica (baja velocidad) tiene más polos (rotor de polos salientes); la térmica (alta velocidad) tiene $2$ o $4$ polos (rotor cilíndrico).`));

  P.push(window.RU.K("k17-1", "c17", "Velocidad síncrona", () => {
    const f = pick([50, 60]), p = pick([2, 4, 6, 8, 10, 12, 16, 20]), n = 120 * f / p;
    return { enunciado: T`Un generador síncrono de $${p}$ polos entrega $${f}\ \text{Hz}$. ¿A qué velocidad debe girar el rotor?`,
      solucion: T`$$ n = \frac{120\,f}{P} = \frac{120\cdot ${f}}{${p}} = ${fmt(n, 0)}\ \text{r/min} $$` };
  }));
  P.push(window.RU.K("k17-2", "c17", "Número de polos", () => {
    const f = pick([50, 60]), p = pick([4, 6, 8, 10, 12, 20, 24]), n = 120 * f / p;
    return { enunciado: T`Una turbina hidráulica mueve un generador a $${fmt(n, 0)}\ \text{r/min}$ y se requieren $${f}\ \text{Hz}$. ¿Cuántos polos debe tener el generador?`,
      solucion: T`$$ P = \frac{120\,f}{n} = \frac{120\cdot ${f}}{${fmt(n, 0)}} = ${p}\ \text{polos} $$` };
  }));
  P.push(window.RU.K("k17-3", "c17", "Frecuencia generada", () => {
    const p = pick([2, 4, 6, 8]), f0 = pick([50, 60]), n = 120 * f0 / p, k = pick([0.9, 0.95, 1.05]), n2 = n * k, f2 = p * n2 / 120;
    return { enunciado: T`Un generador de $${p}$ polos gira a $${fmt(n, 0)}\ \text{r/min}$ y entrega $${f0}\ \text{Hz}$. Si la turbina cambia su velocidad a $${fmt(n2, 1)}\ \text{r/min}$, ¿cuál es la nueva frecuencia?`,
      solucion: T`$$ f = \frac{P\,n}{120} = \frac{${p}\cdot ${fmt(n2, 1)}}{120} = ${fmt(f2, 2)}\ \text{Hz} $$
La frecuencia varía $${fmt((k - 1) * 100, 0)}\,\%$ igual que la velocidad.` };
  }));

  // ---------- Clase 18: Generador síncrono (II) ----------
  P.push(S("c18-1", 18, "Voltaje interno generado", "¿De qué depende el voltaje interno generado $E_A$? ¿Y de qué depende el flujo?", T`$E_A$ es proporcional al flujo $\phi$ y a la velocidad de rotación (frecuencia):
$$ E_A = K\,\phi\,\omega $$
El flujo depende de la corriente de campo $I_F$ del rotor.`));
  P.push(S("c18-2", 18, "Terminales vs. interno", "¿Por qué el voltaje en terminales $V_\\phi$ no es igual al voltaje interno $E_A$? ¿Cuándo serían iguales?", "Cuando circula corriente por el inducido aparecen la reacción del inducido, la reactancia de autoinductancia y la resistencia del estator, que restan al voltaje interno. Solo coinciden si no circula corriente de armadura (en vacío)."));
  P.push(S("c18-3", 18, "Reacción del inducido", "Define reacción del inducido. ¿Quién la produce y qué efecto tiene sobre el campo del rotor?", T`La corriente trifásica del estator produce su propio campo magnético giratorio, que altera (distorsiona) el campo original del rotor. Ese campo induce un voltaje propio en el estator:
$$ E_{est} = -jX\,I_A $$`));
  P.push(S("c18-4", 18, "Ángulo de par", "¿Qué es el ángulo de par $\\delta$? ¿Entre qué dos fasores se mide?", "Es el ángulo entre el voltaje interno $E_A$ y el voltaje en terminales $V_\\phi$."));
  P.push(S("c18-5", 18, "Circuito equivalente por fase", "Describe el circuito equivalente por fase de un generador síncrono y nombra cada elemento.", T`Fuente $E_A$ (voltaje interno), en serie con la reactancia síncrona $jX_S$ (suma de la reactancia de reacción del inducido y la de autoinductancia del estator) y la resistencia del estator $R_A$, hasta el voltaje en terminales $V_\phi$:
$$ E_A = V_\phi + R_A\,I_A + jX_S\,I_A $$`));
  P.push(S("c18-6", 18, "F.p. y voltaje interno", "Con la misma $V_\\phi$ y la misma $I_A$, ¿para qué carga se necesita mayor $E_A$: factor de potencia en atraso o en adelanto? ¿Qué implica para la corriente de campo?", "Con carga en atraso (inductiva) se necesita un $E_A$ mayor que con carga en adelanto (capacitiva). Por tanto, para mantener el mismo voltaje en terminales, las cargas en atraso requieren mayor corriente de campo."));
  P.push(S("c18-7", 18, "Despreciar la resistencia", "¿Por qué en muchos problemas se desprecia $R_A$ del generador síncrono?", "Porque la reactancia síncrona $X_S$ suele ser mucho mayor que la resistencia del devanado, de modo que $R_A$ influye muy poco en el resultado."));
  P.push(S("c18-8", 18, "Diagrama fasorial", "Describe cómo cambia la posición de $I_A$ respecto de $V_\\phi$ en los tres casos: f.p. unitario, en atraso y en adelanto.", "Unitario: $I_A$ en fase con $V_\\phi$ (carga resistiva). En atraso: $I_A$ queda detrás de $V_\\phi$ (carga inductiva). En adelanto: $I_A$ queda delante de $V_\\phi$ (carga capacitiva)."));
  P.push(S("c18-9", 18, "Frecuencia constante", "Para que la red mantenga $50$ o $60\\ \\text{Hz}$ constantes, ¿qué debe mantenerse constante en el generador?", T`La velocidad del rotor (y por tanto la velocidad mecánica de la máquina motriz), ya que $f = P\,n/120$.`));

  P.push(window.RU.K("k18-1", "c18", "Voltaje interno y flujo", () => {
    const ea = pick([220, 240, 254, 266, 277]), k = pick([0.8, 0.9, 1.1, 1.2, 1.25]), ea2 = ea * k;
    return { enunciado: T`Un generador síncrono produce $E_A = ${ea}\ \text{V}$ por fase a velocidad nominal. Con la misma velocidad se cambia la corriente de campo y el flujo pasa a $${fmt(k * 100, 0)}\,\%$ del valor inicial (zona lineal). ¿Cuánto vale $E_A$?`,
      solucion: T`$E_A = K\,\phi\,\omega$ y $\omega$ no cambia, así que $E_A \propto \phi$:
$$ E_A = ${ea}\cdot ${fmt(k, 2)} = ${fmt(ea2, 1)}\ \text{V por fase} $$` };
  }));
  P.push(window.RU.K("k18-2", "c18", "Voltaje interno y velocidad", () => {
    const p = 4, f = pick([50, 60]), n = 120 * f / p, k = pick([0.8, 0.9, 1.1]), n2 = n * k, ea = pick([240, 250, 260]), ea2 = ea * k;
    return { enunciado: T`Un generador de $4$ polos gira a $${fmt(n, 0)}\ \text{r/min}$ con $E_A = ${ea}\ \text{V}$ (por fase). Con la misma corriente de campo gira ahora a $${fmt(n2, 0)}\ \text{r/min}$. ¿Cuánto vale $E_A$ y cuál es la nueva frecuencia?`,
      solucion: T`Con el mismo flujo, $E_A$ es proporcional a la velocidad:
$$ E_A = ${ea}\cdot\frac{${fmt(n2, 0)}}{${fmt(n, 0)}} = ${fmt(ea2, 1)}\ \text{V} $$
$$ f = \frac{4\cdot ${fmt(n2, 0)}}{120} = ${fmt(4 * n2 / 120, 1)}\ \text{Hz} $$` };
  }));
  P.push(window.RU.K("k18-3", "c18", "Voltaje interno bajo carga", () => {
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
  }));

  // ---------- Clase 19: Generador síncrono (III) ----------
  P.push(S("c19-1", 19, "Velocidad constante", "¿Por qué el motor primario de un generador síncrono debe mantener velocidad constante sin importar la carga? ¿Qué pasaría si la velocidad variara?", T`Porque la frecuencia eléctrica depende de la velocidad del rotor:
$$ f = \frac{P\,n}{120} $$
Si la velocidad varía, la frecuencia del sistema también, y eso puede provocar fallos en la red.`));
  P.push(S("c19-2", 19, "Flujo de potencia", "Describe el flujo de potencia de un generador síncrono desde la entrada mecánica hasta la salida eléctrica: ¿qué pérdidas hay y en qué orden aparecen?", T`La potencia mecánica de entrada $P_{ent}=\tau_{ap}\,\omega_m$ pierde primero las pérdidas mecánicas (fricción y ventilación) y las del núcleo, y las pérdidas dispersas. Lo que queda es la potencia convertida:
$$ P_{conv} = \tau_{ind}\,\omega_m = 3\,E_A\,I_A\cos\gamma $$
A esta se le restan las pérdidas en el cobre del estator $3\,I_A^2 R_A$, y resulta la potencia de salida:
$$ P_{sal} = 3\,V_\phi\,I_A\cos\theta $$`));
  P.push(S("c19-3", 19, "Qué pérdidas dependen de qué", "Clasifica las pérdidas de un generador síncrono: ¿cuáles son prácticamente constantes (a velocidad constante) y cuáles dependen de la carga?", T`Fricción y ventilación y pérdidas del núcleo: casi constantes a velocidad y flujo constantes. Pérdidas en el cobre del estator $3\,I_A^2R_A$: dependen del cuadrado de la corriente de carga (más cobre del campo en el rotor). Las pérdidas dispersas crecen con la carga.`));
  P.push(S("c19-4", 19, "Eficiencia", "Define la eficiencia de un generador síncrono y explica por qué siempre es menor que $100\\,\\%$.", T`$$ \eta = \frac{P_{sal}}{P_{ent}}\cdot 100\,\% $$
Es menor que $100\,\%$ porque parte de la potencia mecánica de entrada se disipa como pérdidas (mecánicas, de núcleo, de cobre y dispersas).`));
  P.push(S("c19-5", 19, "Potencia máxima", "Con $R_A$ despreciable, ¿de qué variables depende la potencia entregada por el generador y para qué ángulo de par se alcanza el máximo?", T`$$ P = \frac{3\,V_\phi\,E_A}{X_S}\,\sin\delta \qquad\Rightarrow\qquad P_{max} = \frac{3\,V_\phi\,E_A}{X_S}\ \text{ para }\ \delta = 90^\circ $$
Más allá de ese límite el generador pierde el sincronismo.`));
  P.push(S("c19-6", 19, "Ensayo de circuito abierto", "Describe la prueba de circuito abierto: ¿cómo se hace, qué se mide y qué se obtiene?", T`Con el generador girando a velocidad nominal y los terminales abiertos ($I_A=0$) se varía la corriente de campo $I_F$ y se mide el voltaje en terminales $V_T$. Como no hay caída en el estator, $E_A=V_\phi$, y se obtiene la curva de circuito abierto $E_A$ en función de $I_F$ (con saturación a corrientes altas).`));
  P.push(S("c19-7", 19, "Ensayo de cortocircuito", "Describe la prueba de cortocircuito: ¿cómo se hace, qué se mide y qué se obtiene?", T`Con velocidad nominal se ponen los terminales en cortocircuito y se aumenta $I_F$ gradualmente, midiendo la corriente de armadura $I_{A,SC}$ (que no debe exceder la nominal). Como $V_\phi=0$, la corriente solo está limitada por $R_A+jX_S$, y da una recta (casi lineal) de $I_{A,SC}$ en función de $I_F$. Con las dos pruebas:
$$ X_S \approx \frac{E_A}{I_{A,SC}} $$`));
  P.push(S("c19-8", 19, "Por qué la corriente de cortocircuito es lineal", "En la prueba de cortocircuito, ¿por qué la relación entre $I_{A,SC}$ e $I_F$ es casi lineal aunque la máquina se satura en circuito abierto?", T`En cortocircuito la corriente de armadura es casi puramente reactiva y su campo se opone al del rotor, así que el flujo neto en la máquina es pequeño y la máquina no se satura. Por eso $I_{A,SC}$ crece proporcional a $I_F$.`));
  P.push(S("c19-9", 19, "Prueba de CC", "¿Cómo se estima la resistencia del devanado de armadura y por qué se usa corriente continua?", T`Se aplica un voltaje de CC al devanado con la máquina detenida y se mide la corriente. Con CC la reactancia vale cero ($X=0\,\Omega$), así que la relación $V/I$ da solo la resistencia. En estrella, entre dos terminales se miden dos fases en serie:
$$ R_A = \frac{V_{CC}}{2\,I_{CC}} $$`));
  P.push(S("c19-10", 19, "Saturación y reactancia", "¿Qué efecto tiene la saturación del hierro sobre la reactancia síncrona calculada con las pruebas?", T`$X_S$ se calcula con $E_A$ de la curva de circuito abierto y con $I_{A,SC}$ de la recta de cortocircuito, para el mismo $I_F$. Con $I_F$ bajo ($E_A$ en la zona lineal) se obtiene el valor no saturado; a $I_F$ nominal, donde la máquina se satura, $X_S$ es menor. Por eso se indica con qué $I_F$ se calculó.`));

  P.push(window.RU.K("k19-1", "c19", "Potencia de salida", () => {
    const VL = pick([400, 460, 480, 690]), IA = pick([40, 60, 80, 100, 150]), fp = pick([0.8, 0.85, 0.9, 0.95]), P3 = Math.sqrt(3) * VL * IA * fp / 1000;
    return { enunciado: T`Un generador síncrono trifásico entrega $${VL}\ \text{V}$ de línea y $${IA}\ \text{A}$ con factor de potencia $${fmt(fp, 2)}$ en atraso. ¿Qué potencia activa entrega a la carga?`,
      solucion: T`$$ P_{sal} = \sqrt{3}\,V_L\,I_L\cos\theta = \sqrt{3}\cdot ${VL}\cdot ${IA}\cdot ${fmt(fp, 2)} = ${fmt(P3, 1)}\ \text{kW} $$` };
  }));
  P.push(window.RU.K("k19-2", "c19", "Pérdidas y eficiencia", () => {
    const VL = pick([460, 480, 690]), IA = pick([60, 80, 100, 120]), fp = pick([0.8, 0.9]), RA = pick([0.05, 0.08, 0.1]), pf = pick([1.5, 2, 3]), pnu = pick([1.0, 1.5, 2.5]), pm = pick([2, 3, 4]);
    const Psal = Math.sqrt(3) * VL * IA * fp / 1000, Pcu = 3 * IA * IA * RA / 1000, Pent = Psal + Pcu + pf + pnu + pm, eta = Psal / Pent * 100;
    return { enunciado: T`Un generador síncrono en estrella entrega $${VL}\ \text{V}$ y $${IA}\ \text{A}$ con $\cos\theta=${fmt(fp, 1)}$. Su resistencia de armadura es $R_A=${fmt(RA, 2)}\ \Omega$ por fase. Las pérdidas de fricción y ventilación son $${fmt(pf, 1)}\ \text{kW}$, las del núcleo $${fmt(pnu, 1)}\ \text{kW}$ y las dispersas $${fmt(pm, 1)}\ \text{kW}$ (desprecie las pérdidas del campo). Calcula la potencia de entrada y la eficiencia.`,
      solucion: [
        T`$$ P_{sal} = \sqrt{3}\cdot ${VL}\cdot ${IA}\cdot ${fmt(fp, 1)} = ${fmt(Psal, 1)}\ \text{kW} $$`,
        T`$$ P_{cu} = 3\,I_A^2 R_A = 3\cdot ${IA}^2\cdot ${fmt(RA, 2)} = ${fmt(Pcu, 2)}\ \text{kW} $$`,
        T`$$ P_{ent} = P_{sal} + P_{cu} + P_{fv} + P_{nuc} + P_{disp} = ${fmt(Psal, 1)} + ${fmt(Pcu, 2)} + ${fmt(pf, 1)} + ${fmt(pnu, 1)} + ${fmt(pm, 1)} = ${fmt(Pent, 1)}\ \text{kW} $$`,
        T`$$ \eta = \frac{P_{sal}}{P_{ent}} = \frac{${fmt(Psal, 1)}}{${fmt(Pent, 1)}} = ${fmt(eta, 1)}\,\% $$`,
      ].join("\n") };
  }));
  P.push(window.RU.K("k19-3", "c19", "Torque inducido", () => {
    const p = pick([2, 4, 6]), f = pick([50, 60]), n = 120 * f / p, Pc = pick([50, 100, 200, 500]), w = 2 * Math.PI * n / 60, tau = Pc * 1000 / w;
    return { enunciado: T`Un generador de $${p}$ polos a $${f}\ \text{Hz}$ tiene una potencia convertida $P_{conv}=${Pc}\ \text{kW}$. ¿Cuál es el torque inducido en el eje?`,
      solucion: [
        T`$$ n = \frac{120\,f}{P} = ${fmt(n, 0)}\ \text{r/min} \quad\Rightarrow\quad \omega_m = \frac{2\pi\,n}{60} = ${fmt(w, 1)}\ \text{rad/s} $$`,
        T`$$ \tau_{ind} = \frac{P_{conv}}{\omega_m} = \frac{${Pc}\,000}{${fmt(w, 1)}} = ${fmt(tau, 0)}\ \text{N·m} $$`,
      ].join("\n") };
  }));
  P.push(window.RU.K("k19-4", "c19", "Potencia máxima", () => {
    const VL = pick([460, 480, 690]), vph = VL / Math.sqrt(3), k = pick([1.2, 1.3, 1.5]), ea = vph * k, XS = pick([1.0, 1.5, 2.0]), d = pick([20, 30, 40]);
    const Pmax = 3 * vph * ea / XS / 1000, P2 = Pmax * Math.sin(d * Math.PI / 180);
    return { enunciado: T`Un generador síncrono trifásico en estrella de $${VL}\ \text{V}$ (línea) tiene $X_S=${fmt(XS, 1)}\ \Omega$ por fase y $R_A$ despreciable. Con una corriente de campo tal que $E_A=${fmt(ea, 1)}\ \text{V}$ por fase, calcula la potencia máxima que puede entregar y la potencia con $\delta=${d}^\circ$.`,
      solucion: [
        T`$$ V_\phi = \frac{${VL}}{\sqrt{3}} = ${fmt(vph, 1)}\ \text{V} $$`,
        T`$$ P_{max} = \frac{3\,V_\phi\,E_A}{X_S} = \frac{3\cdot ${fmt(vph, 1)}\cdot ${fmt(ea, 1)}}{${fmt(XS, 1)}} = ${fmt(Pmax, 1)}\ \text{kW}\quad(\delta=90^\circ) $$`,
        T`$$ P(\delta=${d}^\circ) = P_{max}\sin ${d}^\circ = ${fmt(P2, 1)}\ \text{kW} $$`,
      ].join("\n") };
  }));
  P.push(window.RU.K("k19-5", "c19", "Resistencia por prueba de CC", () => {
    const Vdc = pick([6, 8, 10, 12]), Idc = pick([20, 25, 30, 40]), RA = Vdc / (2 * Idc);
    return { enunciado: T`A un generador síncrono en estrella detenido se le aplica $${Vdc}\ \text{V}$ de CC entre dos terminales y circula $${Idc}\ \text{A}$. ¿Cuánto vale la resistencia de armadura por fase?`,
      solucion: T`Entre dos terminales hay dos fases en serie:
$$ R_A = \frac{V_{CC}}{2\,I_{CC}} = \frac{${Vdc}}{2\cdot ${Idc}} = ${fmt(RA, 3)}\ \Omega $$` };
  }));
  P.push(window.RU.K("k19-6", "c19", "Reactancia síncrona por ensayos", () => {
    const VL = pick([420, 480, 540, 600]), Isc = pick([200, 250, 300, 350]), Vdc = pick([8, 10, 12]), Idc = pick([20, 25, 30]);
    const RA = Vdc / (2 * Idc), ea = VL / Math.sqrt(3), z = ea / Isc, xs = Math.sqrt(z * z - RA * RA);
    return { enunciado: T`Un generador síncrono en estrella con corriente de campo nominal da, en circuito abierto, $V_{T}=${VL}\ \text{V}$ de línea y, en cortocircuito con la misma $I_F$, $I_{L,SC}=${Isc}\ \text{A}$. Con CC se midió $${Vdc}\ \text{V}$ entre dos terminales con $${Idc}\ \text{A}$. Calcula $R_A$ y $X_S$ por fase.`,
      solucion: [
        T`$$ R_A = \frac{V_{CC}}{2\,I_{CC}} = \frac{${Vdc}}{2\cdot ${Idc}} = ${fmt(RA, 3)}\ \Omega $$`,
        T`$$ E_A = \frac{V_{T,CA}}{\sqrt{3}} = \frac{${VL}}{\sqrt{3}} = ${fmt(ea, 1)}\ \text{V} \qquad I_{A,SC} = ${Isc}\ \text{A} $$`,
        T`$$ Z_S = \frac{E_A}{I_{A,SC}} = \frac{${fmt(ea, 1)}}{${Isc}} = ${fmt(z, 3)}\ \Omega $$`,
        T`$$ X_S = \sqrt{Z_S^2 - R_A^2} = \sqrt{${fmt(z, 3)}^2 - ${fmt(RA, 3)}^2} = ${fmt(xs, 3)}\ \Omega $$`,
      ].join("\n") };
  }));

  // ---------- Clase 20: Generador síncrono (IV) ----------
  // Límites de operación. R_A despreciable y potencias trifásicas en todas.
  P.push(S("c20-1", 20, "P y Q según δ", T`Con $R_A$ despreciable, escribe la potencia activa y la reactiva que entrega un generador síncrono de rotor cilíndrico en función de $V_\phi$, $E_A$, $X_S$ y $\delta$. ¿De qué proyecciones del diagrama fasorial salen?`, T`De $E_A = V_\phi + jX_S I_A$, con $V_\phi$ como referencia, salen dos proyecciones:
$$ E_A\sin\delta = X_S I_A\cos\theta \qquad E_A\cos\delta = V_\phi + X_S I_A\sin\theta $$
Al despejar $I_A\cos\theta$ e $I_A\sin\theta$ y multiplicar por $3V_\phi$:
$$ P = \frac{3V_\phi E_A}{X_S}\sin\delta \qquad Q = \frac{3V_\phi\,(E_A\cos\delta - V_\phi)}{X_S} $$`));
  P.push(S("c20-2", 20, "Sobreexcitado o subexcitado", T`¿Cuándo se dice que un generador síncrono está sobreexcitado y cuándo subexcitado? ¿Qué hace con la potencia reactiva en cada caso?`, T`Se compara $E_A\cos\delta$ con $V_\phi$:
$$ E_A\cos\delta > V_\phi \;\Rightarrow\; Q>0 \qquad\qquad E_A\cos\delta < V_\phi \;\Rightarrow\; Q<0 $$
Sobreexcitado ($Q>0$): entrega reactivos a la red. Subexcitado ($Q<0$): los absorbe. Si son iguales, $Q=0$ y el factor de potencia es unitario.`));
  P.push(S("c20-3", 20, "Del fasorial al PQ", T`¿Cómo se pasa del diagrama fasorial al diagrama PQ? ¿Qué representa cada lado del triángulo y dónde queda su vértice?`, T`Se multiplican todas las magnitudes del triángulo de voltajes por $3V_\phi/X_S$:
$$ V_\phi \to \frac{3V_\phi^2}{X_S} \qquad E_A \to \frac{3V_\phi E_A}{X_S} \qquad X_S I_A \to 3V_\phi I_A = S $$
El origen de los ejes PQ queda en la punta de $V_\phi$, y el vértice del triángulo (donde se mide $\delta$) queda en $Q=-3V_\phi^2/X_S$, $P=0$. La punta de $E_A$ es el punto de operación $(P,Q)$.`));
  P.push(S("c20-4", 20, "Los cuatro cuadrantes", T`En el diagrama PQ, con $P$ y $Q$ positivas cuando la máquina las entrega, ¿qué modo de operación de la máquina síncrona corresponde a cada cuadrante?`, T`$P>0$, $Q>0$: generador sobreexcitado (entrega $Q$).
$P>0$, $Q<0$: generador subexcitado (absorbe $Q$).
$P<0$, $Q<0$: motor subexcitado, inductivo (absorbe $Q$).
$P<0$, $Q>0$: motor sobreexcitado, capacitivo (entrega $Q$).
El signo de $\delta$ indica si es generador ($\delta>0$) o motor ($\delta<0$).`));
  P.push(S("c20-5", 20, "Barra infinita", T`¿Qué magnitudes quedan fijas cuando un generador síncrono se conecta a una barra infinita? ¿Qué se puede manipular y qué potencia controla cada mando?`, T`La barra infinita fija el voltaje $V_\phi$ y la velocidad $\omega$ (la frecuencia). Solo se pueden manipular dos cosas: el par mecánico del motor primario, que controla $P$, y la corriente de campo $I_F$, que cambia $E_A$ y controla $Q$.`));
  P.push(S("c20-6", 20, "Caso I: P constante", T`Un generador conectado a una barra infinita mantiene fija la potencia de su motor primario y se aumenta la corriente de campo. ¿Qué ocurre con $E_A$, $\delta$, $P$ y $Q$? ¿Cómo se mueve el punto de operación en el diagrama PQ?`, T`$E_A$ aumenta y $P$ no cambia. Como $V_\phi$ y $X_S$ son constantes, $E_A\sin\delta$ también lo es, así que $\delta$ disminuye. $Q$ aumenta y cambia el factor de potencia. En el diagrama PQ el punto se mueve por una recta horizontal ($P$ constante) hacia $+Q$. Además, el generador queda más lejos del límite de estabilidad.`));
  P.push(S("c20-7", 20, "Corriente mínima", T`Con $P$ constante en una barra infinita, se varía la corriente de campo. ¿En qué condición es mínima la corriente del inducido $I_A$? ¿Por qué?`, T`Cuando $Q=0$ (factor de potencia unitario). La corriente es proporcional a la potencia aparente:
$$ I_A = \frac{\sqrt{P^2+Q^2}}{3V_\phi} $$
Con $P$ fija, el menor valor ocurre con $Q=0$. Tanto sobreexcitar como subexcitar desde ese punto aumenta $I_A$.`));
  P.push(S("c20-8", 20, "Caso II: campo constante", T`Un generador en barra infinita mantiene fija su corriente de campo y se aumenta el par del motor primario. ¿Qué curva recorre el punto de operación en el diagrama PQ? ¿Qué pasa con $Q$? ¿Cuándo puede considerarse constante?`, T`Con $E_A$ constante, el punto recorre una circunferencia de radio $3V_\phi E_A/X_S$ centrada en $Q=-3V_\phi^2/X_S$. Al subir $P$ aumenta $\delta$ y $Q$ disminuye sin que nadie la controle. Con $\delta$ pequeño, $\cos\delta\approx 1$ y
$$ Q \approx \frac{3V_\phi E_A}{X_S} - \frac{3V_\phi^2}{X_S} \approx \text{cte.} $$`));
  P.push(S("c20-9", 20, "Límites de operación", T`Nombra los límites que encierran la zona de operación de un generador síncrono en el diagrama PQ. ¿Qué forma tiene cada uno y qué lo causa?`, T`Corriente del inducido: circunferencia centrada en el origen, de radio $3V_\phi I_{A,max}$ (calentamiento del estator).
Corriente de campo: circunferencia centrada en $Q=-3V_\phi^2/X_S$, de radio $3V_\phi E_{A,max}/X_S$ (calentamiento del rotor).
Motor primario: recta horizontal $P=P_{max}$ (par máximo).
Estabilidad: $\delta<90^\circ$ en teoría; en la práctica se usa un límite menor.
La zona permitida es la intersección de todos.`));
  P.push(S("c20-10", 20, "Margen de estabilidad", T`¿Qué valores de $\delta$ corresponden al límite teórico de estabilidad, al límite práctico y a la operación normal de un generador? ¿Por qué es riesgoso operar muy subexcitado?`, T`Límite teórico: $\delta=90^\circ$. Límite práctico: $\delta<75^\circ$, y menor con polos salientes. Operación normal: $0^\circ<\delta<40^\circ$.
Al bajar la excitación disminuye $P_{max}=3V_\phi E_A/X_S$. Para la misma $P$, $\delta$ crece y se acerca al límite: si $E_A$ baja demasiado, la máquina pierde el sincronismo.`));

  // Redacción del signo de Q
  const accion = (q) => (q >= 0 ? "entrega" : "absorbe");
  const excit = (q) => (q >= 0 ? "sobreexcitado" : "subexcitado");
  const rad = Math.PI / 180;
  const con = (x, d) => (x < 0 ? "-" : "") + fmt(Math.abs(x), d);
  const dato = (x, d) => Number(x.toFixed(d)); // valor tal como se muestra en el enunciado
  // Generador con sus límites, FP nominal 0,8 en atraso. Potencias en kVA, kW y kvar.
  const maquina = () => {
    const [VL, Sn, XS] = pick([[480, 60, 1.5], [480, 100, 1.2], [480, 150, 0.8], [400, 40, 2.0], [400, 80, 1.2], [690, 200, 1.5], [690, 300, 1.0]]);
    const V = VL / Math.sqrt(3), I = Sn * 1000 / (3 * V);
    const re = V + XS * I * 0.6, im = XS * I * 0.8, E = Math.hypot(re, im);
    return { VL, Sn, XS, V, I, re, im, E, Qc: 3 * V * V / XS / 1000, D: 3 * V * E / XS / 1000 };
  };

  P.push(window.RU.K("k20-1", "c20", "P y Q con δ dado", () => {
    const VL = pick([400, 480, 690]), XS = pick([1.0, 1.2, 1.5, 2.0]), V = VL / Math.sqrt(3), E = dato(V * pick([0.9, 1.0, 1.2, 1.3, 1.5]), 0), d = pick([15, 20, 25, 30]);
    const K = 3 * V * E / XS / 1000, p = K * Math.sin(d * rad), q = K * Math.cos(d * rad) - 3 * V * V / XS / 1000;
    return { enunciado: T`Un generador síncrono en estrella está conectado a una barra infinita de $${VL}\ \text{V}$ de línea. Tiene $X_S=${fmt(XS, 1)}\ \Omega$ por fase, $R_A$ despreciable, $E_A=${E}\ \text{V}$ por fase y $\delta=${d}^\circ$. Calcula $P$ y $Q$ e indica si está sobreexcitado o subexcitado.`,
      solucion: [
        T`$$ V_\phi = \frac{${VL}}{\sqrt{3}} = ${fmt(V, 1)}\ \text{V} $$`,
        T`$$ P = \frac{3V_\phi E_A}{X_S}\sin\delta = \frac{3\cdot ${fmt(V, 1)}\cdot ${E}}{${fmt(XS, 1)}}\sin ${d}^\circ = ${fmt(p, 1)}\ \text{kW} $$`,
        T`$$ Q = \frac{3V_\phi\,(E_A\cos\delta - V_\phi)}{X_S} = \frac{3\cdot ${fmt(V, 1)}\,(${fmt(E * Math.cos(d * rad), 1)} - ${fmt(V, 1)})}{${fmt(XS, 1)}} = ${con(q, 1)}\ \text{kvar} $$`,
        T`Está ${excit(q)}: ${accion(q)} $${fmt(Math.abs(q), 1)}\ \text{kvar}$.`,
      ].join("\n") };
  }));
  P.push(window.RU.K("k20-2", "c20", "Caso I: subir el campo", () => {
    const VL = pick([400, 480, 690]), XS = pick([1.0, 1.2, 1.5]), V = VL / Math.sqrt(3), E1 = dato(V * pick([0.9, 1.0, 1.1]), 0), k = pick([1.2, 1.3, 1.4]), E2 = E1 * k;
    const p = Math.round(3 * V * E1 / XS / 1000 * pick([0.4, 0.5, 0.6]) / 5) * 5;
    const s1 = p * 1000 * XS / (3 * V * E1), d1 = Math.asin(s1), d2 = Math.asin(s1 / k), Q = (E, d) => 3 * V * (E * Math.cos(d) - V) / XS / 1000;
    const q1 = Q(E1, d1), q2 = Q(E2, d2);
    return { enunciado: T`Un generador síncrono en estrella ($X_S=${fmt(XS, 1)}\ \Omega$, $R_A$ despreciable) entrega $${p}\ \text{kW}$ a una barra infinita de $${VL}\ \text{V}$ de línea con $E_A=${E1}\ \text{V}$ por fase. Sin mover el motor primario, se aumenta la corriente de campo y $E_A$ sube un $${fmt((k - 1) * 100, 0)}\,\%$. Calcula $\delta$ y $Q$ antes y después.`,
      solucion: [
        T`$$ V_\phi = ${fmt(V, 1)}\ \text{V} $$`, T`$$ \sin\delta_1 = \frac{P\,X_S}{3V_\phi E_{A1}} = ${fmt(s1, 3)} \;\Rightarrow\; \delta_1 = ${fmt(d1 / rad, 1)}^\circ $$`,
        T`$$ Q_1 = \frac{3V_\phi\,(E_{A1}\cos\delta_1 - V_\phi)}{X_S} = ${con(q1, 1)}\ \text{kvar} $$`,
        T`$P$ no cambia, así que $E_A\sin\delta$ es constante:`,
        T`$$ E_{A2} = ${fmt(E2, 1)}\ \text{V} $$`, T`$$ \sin\delta_2 = \frac{${fmt(s1, 3)}}{${fmt(k, 1)}} = ${fmt(s1 / k, 3)} \;\Rightarrow\; \delta_2 = ${fmt(d2 / rad, 1)}^\circ $$`,
        T`$$ Q_2 = \frac{3V_\phi\,(E_{A2}\cos\delta_2 - V_\phi)}{X_S} = ${con(q2, 1)}\ \text{kvar} $$`,
        T`El ángulo baja y $Q$ sube: antes ${q1 >= 0 ? "entregaba" : "absorbía"} $${fmt(Math.abs(q1), 1)}\ \text{kvar}$ y ahora ${accion(q2)} $${fmt(Math.abs(q2), 1)}\ \text{kvar}$.`,
      ].join("\n") };
  }));
  P.push(window.RU.K("k20-3", "c20", "Caso II: subir la potencia", () => {
    const VL = pick([400, 480, 690]), XS = pick([1.0, 1.2, 1.5]), V = VL / Math.sqrt(3), E = dato(V * pick([1.2, 1.3, 1.5]), 0), K = 3 * V * E / XS / 1000;
    const p1 = Math.round(K * pick([0.2, 0.25, 0.3]) / 5) * 5, p2 = 2 * p1, d1 = Math.asin(p1 / K), d2 = Math.asin(p2 / K), Qc = 3 * V * V / XS / 1000;
    const q1 = K * Math.cos(d1) - Qc, q2 = K * Math.cos(d2) - Qc;
    return { enunciado: T`Un generador síncrono en estrella ($X_S=${fmt(XS, 1)}\ \Omega$, $R_A$ despreciable) está conectado a una barra infinita de $${VL}\ \text{V}$ de línea con $E_A=${E}\ \text{V}$ por fase. Con la misma corriente de campo, la potencia del motor primario sube de $${p1}$ a $${p2}\ \text{kW}$ (sin pérdidas). Calcula $\delta$ y $Q$ antes y después.`,
      solucion: [
        T`$$ V_\phi = ${fmt(V, 1)}\ \text{V} $$`, T`$$ P_{max} = \frac{3V_\phi E_A}{X_S} = ${fmt(K, 1)}\ \text{kW} $$`, T`$$ \frac{3V_\phi^2}{X_S} = ${fmt(Qc, 1)}\ \text{kvar} $$`,
        T`$$ \delta_1 = \arcsin\frac{${p1}}{${fmt(K, 1)}} = ${fmt(d1 / rad, 1)}^\circ $$`, T`$$ Q_1 = ${fmt(K, 1)}\cos\delta_1 - ${fmt(Qc, 1)} = ${con(q1, 1)}\ \text{kvar} $$`,
        T`$$ \delta_2 = \arcsin\frac{${p2}}{${fmt(K, 1)}} = ${fmt(d2 / rad, 1)}^\circ $$`, T`$$ Q_2 = ${fmt(K, 1)}\cos\delta_2 - ${fmt(Qc, 1)} = ${con(q2, 1)}\ \text{kvar} $$`,
        T`$Q$ baja aunque nadie movió la corriente de campo.`,
      ].join("\n") };
  }));
  P.push(window.RU.K("k20-4", "c20", "Excitación mínima", () => {
    const VL = pick([400, 480, 690]), XS = pick([1.0, 1.2, 1.5, 2.0]), V = VL / Math.sqrt(3), p = Math.round(3 * V * V / XS / 1000 * pick([0.4, 0.5, 0.6, 0.7]) / 5) * 5;
    const e90 = p * 1000 * XS / (3 * V), e75 = e90 / Math.sin(75 * rad);
    return { enunciado: T`Un generador síncrono en estrella ($X_S=${fmt(XS, 1)}\ \Omega$, $R_A$ despreciable) entrega $${p}\ \text{kW}$ a una barra infinita de $${VL}\ \text{V}$ de línea. ¿Hasta qué valor de $E_A$ se puede bajar la excitación sin perder el sincronismo? ¿Y si se respeta el límite práctico $\delta=75^\circ$?`,
      solucion: [
        T`$$ V_\phi = ${fmt(V, 1)}\ \text{V} $$`, T`$$ E_A = \frac{P\,X_S}{3V_\phi\sin\delta} $$`,
        T`$$ \delta=90^\circ:\quad E_{A,min} = \frac{${p}\,000\cdot ${fmt(XS, 1)}}{3\cdot ${fmt(V, 1)}} = ${fmt(e90, 1)}\ \text{V por fase} $$`,
        T`$$ \delta=75^\circ:\quad E_{A,min} = \frac{${fmt(e90, 1)}}{\sin 75^\circ} = ${fmt(e75, 1)}\ \text{V por fase} $$`,
      ].join("\n") };
  }));
  P.push(window.RU.K("k20-5", "c20", "Trazar los límites", () => {
    const m = maquina();
    return { enunciado: T`Un generador síncrono de $${m.VL}\ \text{V}$ y $${m.Sn}\ \text{kVA}$, en estrella, tiene FP nominal $0{,}8$ en atraso, $X_S=${fmt(m.XS, 1)}\ \Omega$ por fase y $R_A$ despreciable. Para su curva de capacidad, calcula la corriente máxima del inducido, y el centro y el radio del límite de corriente de campo.`,
      solucion: [
        T`$$ V_\phi = ${fmt(m.V, 1)}\ \text{V} $$`, T`$$ I_{A,max} = \frac{S_{nom}}{3V_\phi} = ${fmt(m.I, 1)}\ \text{A} $$`,
        T`$$ \text{centro:}\quad Q = -\frac{3V_\phi^2}{X_S} = -${fmt(m.Qc, 1)}\ \text{kvar} $$`,
        T`El campo máximo es el del punto nominal ($\theta=36{,}87^\circ$ en atraso):`,
        T`$$ E_A = V_\phi + jX_S I_A = ${fmt(m.re, 1)} + j${fmt(m.im, 1)}\ \text{V} \;\Rightarrow\; |E_A| = ${fmt(m.E, 1)}\ \text{V} $$`,
        T`$$ \text{radio:}\quad D_E = \frac{3V_\phi E_A}{X_S} = ${fmt(m.D, 1)}\ \text{kVA} $$`,
      ].join("\n") };
  }));
  P.push(window.RU.K("k20-6", "c20", "Reactivos máximos", () => {
    const m = maquina(), Qc = dato(m.Qc, 1), D = dato(m.D, 1), p = Math.round(m.Sn * pick([0.4, 0.5, 0.6, 0.7])), q0 = D - Qc, q = Math.sqrt(D * D - p * p) - Qc, s = Math.hypot(p, q);
    return { enunciado: T`La curva de capacidad de un generador de $${m.Sn}\ \text{kVA}$ tiene el límite de corriente de campo centrado en $Q=-${fmt(Qc, 1)}\ \text{kvar}$ con radio $${fmt(D, 1)}\ \text{kVA}$. ¿Cuál es la mayor potencia reactiva que puede entregar? ¿Y si a la vez entrega $${p}\ \text{kW}$? (El motor primario no limita.)`,
      solucion: [
        T`El mayor $Q$ se alcanza con $P=0$:`,
        T`$$ Q_{max} = ${fmt(D, 1)} - ${fmt(Qc, 1)} = ${fmt(q0, 1)}\ \text{kvar} $$`,
        T`Con $P=${p}\ \text{kW}$, sobre la circunferencia del campo:`,
        T`$$ Q_{max} = \sqrt{${fmt(D, 1)}^2 - ${p}^2} - ${fmt(Qc, 1)} = ${fmt(q, 1)}\ \text{kvar} $$`,
        T`Comprobación del inducido: $S=\sqrt{P^2+Q^2}=${fmt(s, 1)}\ \text{kVA} < ${m.Sn}\ \text{kVA}$, así que limita el campo.`,
      ].join("\n") };
  }));
  P.push(window.RU.K("k20-7", "c20", "¿Puede operar ahí?", () => {
    let m, Qc, D, perd, Pt, Pmp, i, fp, s, p, q, dc, r;
    do { // se evitan los casos casi en el límite
      m = maquina(); Qc = dato(m.Qc, 1); D = dato(m.D, 1);
      perd = dato(m.Sn * 0.04, 1); Pt = Math.round(m.Sn * pick([0.8, 0.95])); Pmp = Pt - perd;
      i = Math.round(m.I * pick([0.7, 0.85, 0.95, 1.1])); fp = pick([0.6, 0.7, 0.85, 0.9, 0.95]);
      s = 3 * m.V * i / 1000; p = s * fp; q = s * Math.sqrt(1 - fp * fp); dc = Math.hypot(p, Qc + q);
      r = [i / m.I, p / Pmp, dc / D];
    } while (Math.abs(r[0] - 1) < 0.02 || Math.abs(r[1] - 1) < 0.02 || Math.abs(r[2] - 1) < 0.008);
    const v = r.map(x => x < 1), sig = b => (b ? "<" : ">"), txt = b => (b ? "cumple" : "no cumple");
    const falla = ["la corriente del inducido", "la potencia del motor primario", "la corriente de campo"].filter((_, j) => !v[j]);
    return { enunciado: T`Un generador síncrono en estrella de $${m.VL}\ \text{V}$ y $${m.Sn}\ \text{kVA}$ tiene su límite de campo centrado en $Q=-${fmt(Qc, 1)}\ \text{kvar}$ con radio $${fmt(D, 1)}\ \text{kVA}$. Su turbina entrega hasta $${Pt}\ \text{kW}$ y las pérdidas mecánicas y del núcleo suman $${fmt(perd, 1)}\ \text{kW}$. ¿Puede suministrar $${i}\ \text{A}$ con FP $${fmt(fp, 2)}$ en atraso?`,
      solucion: [
        T`$$ S = \sqrt{3}\cdot ${m.VL}\cdot ${i} = ${fmt(s, 1)}\ \text{kVA} $$`, T`$$ P = ${fmt(p, 1)}\ \text{kW} $$`, T`$$ Q = ${fmt(q, 1)}\ \text{kvar} $$`,
        T`Inducido: $${i}\ \text{A} ${sig(v[0])} I_{A,max} = ${fmt(m.I, 1)}\ \text{A}$, ${txt(v[0])}.`,
        T`Motor primario: $${fmt(p, 1)}\ \text{kW} ${sig(v[1])} ${Pt} - ${fmt(perd, 1)} = ${fmt(Pmp, 1)}\ \text{kW}$, ${txt(v[1])}.`,
        T`Campo, con la distancia desde el centro:`,
        T`$$ \sqrt{P^2 + (Q + ${fmt(Qc, 1)})^2} = ${fmt(dc, 1)}\ \text{kVA} ${sig(v[2])} ${fmt(D, 1)}\ \text{kVA} $$`,
        T`El límite de campo ${v[2] ? "se cumple" : "no se cumple"}. ${falla.length ? "No puede operar ahí: excede " + falla.join(", ").replace(/, ([^,]*)$/, " y $1") + "." : "Sí puede operar ahí: cumple los tres límites."}`,
      ].join("\n") };
  }));

  window.PREGUNTAS = P;
  window.GRUPOS = [17, 18, 19, 20].map(n => ({ id: "c" + n, nombre: "Clase " + n, corto: "C" + n }));
})();
