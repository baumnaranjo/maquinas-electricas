// Banco de la ruleta PEP2: transformadores trifásicos y máquina de inducción.
// Textos en LaTeX ($...$ y $$...$$). Las preguntas de cálculo sortean datos propios en cada salida.
(function () {
  const { fmt, pick, sg, T, S, K } = window.RU;
  const P = [];

  // ---------- Conexiones trifásicas ----------
  P.push(S("t-1", "tri", "Banco o núcleo común", "¿Qué dos formas hay de obtener un transformador trifásico? ¿Cómo se analiza el circuito en ambos casos?", T`(1) Un **banco** de tres transformadores monofásicos idénticos; (2) un transformador trifásico con los tres pares de enrollados en un núcleo común. En ambos se analiza **un circuito equivalente por fase**.`));
  P.push(S("t-2", "tri", "Las cuatro conexiones", "Para cada conexión (Y–Y, Δ–Δ, Y–Δ, Δ–Y), ¿cuál es la relación de tensiones de línea $V_{LL1}/V_{LL2}$ en función de la razón $a$ de enrollados?", T`$$ \text{Y–Y y Δ–Δ}:\ a \qquad \text{Y–Δ}:\ \sqrt{3}\,a \qquad \text{Δ–Y}:\ \frac{a}{\sqrt{3}} $$
Y–Y y Δ–Δ no desfasan; Y–Δ y Δ–Y desfasan $30^\circ$.`));
  P.push(S("t-3", "tri", "Y o Δ según el voltaje", "¿Por qué se prefiere Y–Y en tensiones muy altas y Δ–Δ en tensiones bajas? ¿Para qué sirve la Δ–Y en distribución?", T`En Y cada enrollado soporta solo $V_{LL}/\sqrt{3}$ (menos aislación en AT). En Δ la corriente de enrollado es $I_L/\sqrt{3}$ (menor sección en BT) y tolera cargas desbalanceadas y armónicos. La Δ–Y de distribución (p. ej. 13 kV / 380 V) entrega neutro en el consumo.`));
  P.push(S("t-4", "tri", "Relaciones por conexión", "Para una carga conectada en Y y otra en Δ, ¿cuál es la relación entre tensión y corriente de enrollado y de línea?", T`$$ \text{Y}:\ V_{enr}=\frac{V_{LL}}{\sqrt{3}},\ I_{enr}=I_L \qquad \Delta:\ V_{enr}=V_{LL},\ I_{enr}=\frac{I_L}{\sqrt{3}} $$
En ambos casos $S_{3\varphi}=\sqrt{3}\,V_{LL}I_L=3\,V_{enr}I_{enr}$.`));
  P.push(K("k-t1", "tri", "Tensión según la conexión", () => {
    const VL1 = pick([13200, 13800, 23000]), a = pick([30, 33, 60]), [nom, kk, ktx] = pick([["Y–Y", 1, "1"], ["Δ–Δ", 1, "1"], ["Y–Δ", 1 / Math.sqrt(3), "\\frac{1}{\\sqrt{3}}"], ["Δ–Y", Math.sqrt(3), "\\sqrt{3}"]]);
    const V2 = VL1 * kk / a;
    return { enunciado: T`Un transformador trifásico tiene razón de enrollados $a=${a}$ y se alimenta con $${fmt(VL1, 0)}\ \text{V}$ de línea. Conectado en ${nom}, ¿cuál es la tensión de línea del secundario?`,
      solucion: T`$$ V_{LL2}=V_{LL1}\cdot\frac{k}{a},\qquad k=${ktx}\ \text{(${nom})} $$
$$ V_{LL2}=${fmt(VL1, 0)}\cdot\frac{${ktx}}{${a}}=${fmt(V2, 1)}\ \text{V} $$` };
  }));
  P.push(K("k-t2", "tri", "Corrientes de línea y de enrollado", () => {
    const Sn = pick([100, 250, 500, 1000]), VL = pick([380, 400, 13200]), c = pick(["Y", "Δ"]);
    const IL = Sn * 1000 / (Math.sqrt(3) * VL), Ie = c === "Y" ? IL : IL / Math.sqrt(3), Ve = c === "Y" ? VL / Math.sqrt(3) : VL;
    return { enunciado: T`Un transformador trifásico de $${Sn}\ \text{kVA}$ tiene un lado de $${fmt(VL, 0)}\ \text{V}$ de línea conectado en ${c}. Calcula la corriente de línea nominal y la tensión y corriente de cada enrollado de ese lado.`,
      solucion: T`$$ I_L=\frac{S}{\sqrt{3}\,V_{LL}}=\frac{${Sn}\,000}{\sqrt{3}\cdot ${fmt(VL, 0)}}=${fmt(IL, 2)}\ \text{A} $$
$$ ${c === "Y" ? T`V_{enr}=\frac{V_{LL}}{\sqrt{3}}=${fmt(Ve, 1)}\ \text{V}\qquad I_{enr}=I_L=${fmt(Ie, 2)}\ \text{A}` : T`V_{enr}=V_{LL}=${fmt(Ve, 1)}\ \text{V}\qquad I_{enr}=\frac{I_L}{\sqrt{3}}=${fmt(Ie, 2)}\ \text{A}`} $$` };
  }));

  // ---------- Reloj y paralelo ----------
  P.push(S("p-1", "rel", "Designación normalizada", "Explica la designación «Yd7»: ¿qué indican la mayúscula, la minúscula y el número?", T`Mayúscula (Y): conexión del lado de alta tensión. Minúscula (d): conexión del lado de baja tensión. Número $7$: el voltaje fase–neutro de AT adelanta al de BT en $7\times30^\circ=210^\circ$ (regla del reloj).`));
  P.push(S("p-2", "rel", "Cómo cambian las horas", "¿Cuánto suman a la hora una permutación cíclica de fases y una inversión de polaridad de los devanados de BT?", T`Permutación cíclica de fases ($a\to b\to c$): suma $4$ horas ($120^\circ$). Inversión de polaridad (polaridad aditiva): suma $6$ horas ($180^\circ$). Así, Yd1 $\to$ Yd5 $\to$ Yd9 y Yd1 $\to$ Yd7.`));
  P.push(S("p-3", "rel", "Familias de grupos", "¿Qué números son posibles en las familias Yy/Dd y en Yd/Dy? ¿Cuáles se fabrican habitualmente?", T`Yy y Dd: solo números **pares** (Yy0, Yy6, Dd0, Dd6 son los habituales). Yd y Dy: solo **impares** (IEC: Yd1 y Yd7; VDE: Yd5 y Yd11).`));
  P.push(S("p-4", "rel", "Condiciones de paralelo", "Nombra las condiciones para conectar dos transformadores trifásicos en paralelo.", T`(1) Tensiones de línea primarias nominales aproximadamente iguales; (2) misma razón de transformación; (3) impedancias en por unidad sobre su propia base similares; (4) **mismo desfase** (diferencia nula de tensión en vacío entre los terminales secundarios que se unirán).`));
  P.push(S("p-5", "rel", "¿Yy0 con Yd1?", "¿Se pueden conectar en paralelo un Yy0 y un Yd1? ¿Y un Dy1 con un Yd9? Justifica con la regla del reloj.", T`Yy0 con Yd1: no, son de familias distintas (par e impar) y ninguna permutación o inversión lo corrige. Dy1 con Yd9: sí, son de la misma familia (impares): $9+4=13\equiv1$, por lo que reordenando las fases del segundo el desfase es nulo.`));
  P.push(K("k-p1", "rel", "Horas en cascada", () => {
    const n = pick([2, 3]), hs = Array.from({ length: n }, () => pick([0, 1, 4, 5, 6, 7, 11])), tot = hs.reduce((a, b) => a + b, 0) % 12;
    return { enunciado: T`La energía pasa por ${n} transformadores en serie con horas ${hs.map(h => "$" + h + "$").join(", ")}. ¿Cuál es el desfase total, en horas y en grados?`,
      solucion: T`Las horas se suman (módulo $12$):
$$ ${hs.join("+")}=${hs.reduce((a, b) => a + b, 0)}\equiv ${tot}\ \text{horas} \quad\Rightarrow\quad ${tot}\times30^\circ=${tot * 30}^\circ $$` };
  }));

  // ---------- Sistema por unidad ----------
  P.push(S("u-1", "pu", "Bases trifásicas", "En un sistema trifásico por unidad, ¿cómo se obtienen $I_{base}$ y $Z_{base}$ a partir de $S_{3\\varphi,base}$ y $V_{LL,base}$?", T`$$ I_{L,base}=\frac{S_{3\varphi,base}}{\sqrt{3}\,V_{LL,base}} \qquad Z_{base}=\frac{V_{LL,base}^2}{S_{3\varphi,base}} $$`));
  P.push(S("u-2", "pu", "Z en pu y la conexión", "¿Depende la impedancia en por unidad de que el transformador esté en Y o en Δ?", T`No: $Z_{pu}$ no depende de la conexión. Lo que cambia es la tensión de enrollado que se usaría para calcular $Z_{base}$ en ohm.`));
  P.push(K("k-u1", "pu", "De ohm a por unidad", () => {
    const Sn = pick([100, 500, 1000, 5000]), VL = pick([4160, 13200, 23000]), Z = pick([0.5, 2, 8, 20, 50]);
    const Zb = VL * VL / (Sn * 1000), Zp = Z / Zb;
    return { enunciado: T`Con base $S_{3\varphi}=${Sn}\ \text{kVA}$ y $V_{LL}=${fmt(VL, 0)}\ \text{V}$, expresa en por unidad una impedancia de $${fmt(Z, 1)}\ \Omega$ por fase.`,
      solucion: T`$$ Z_{base}=\frac{V_{LL}^2}{S_{3\varphi}}=\frac{${fmt(VL, 0)}^2}{${Sn}\,000}=${fmt(Zb, 1)}\ \Omega \qquad Z_{pu}=\frac{${fmt(Z, 1)}}{${fmt(Zb, 1)}}=${fmt(Zp, 4)}\ \text{pu} $$` };
  }));
  P.push(K("k-u2", "pu", "Cambio de base", () => {
    const Sv = pick([100, 500, 1000]), Sn = pick([200, 1000, 2000]), V = pick([13200, 23000]), Zp = pick([0.04, 0.06, 0.08]);
    const Zn = Zp * (Sn / Sv);
    return { enunciado: T`Un transformador de $${Sv}\ \text{kVA}$ tiene $Z_{eq}=${fmt(Zp, 2)}\ \text{pu}$ en su propia base. Exprésala en una base de $${Sn}\ \text{kVA}$ con la misma tensión.`,
      solucion: T`$$ Z_{pu,nueva}=Z_{pu,vieja}\cdot\frac{S_{base,nueva}}{S_{base,vieja}}=${fmt(Zp, 2)}\cdot\frac{${Sn}}{${Sv}}=${fmt(Zn, 4)}\ \text{pu} $$
(La tensión base no cambia, así que solo escala la potencia.)` };
  }));

  // ---------- Campo giratorio y deslizamiento ----------
  P.push(S("m-1", "mi", "Campo giratorio", "¿Qué condiciones debe cumplir la alimentación para producir un campo giratorio de módulo constante? ¿Cómo se invierte el sentido de giro?", T`Tres bobinas separadas $120^\circ$ con tres corrientes de igual módulo y desfasadas $120^\circ$ producen un campo de módulo constante ($1{,}5\,B_{max}$) que gira a la velocidad angular de las corrientes. Para invertir el giro basta intercambiar dos de las tres fases.`));
  P.push(S("m-2", "mi", "Principio de operación", "Explica cómo se produce el par en un motor de inducción jaula de ardilla.", T`El campo giratorio del estator $B_S$ induce voltajes (Faraday) y corrientes en las barras del rotor, que producen su propio campo $B_R$. La interacción de ambos da el par:
$$ \tau=k\,B_R\times B_S $$
El rotor «persigue» al campo giratorio.`));
  P.push(S("m-3", "mi", "Deslizamiento", "Define el deslizamiento $s$ y da su valor con el rotor bloqueado, en sincronismo y a plena carga.", T`$$ s=\frac{n_s-n_m}{n_s} $$
Rotor bloqueado: $s=1$. Sincronismo: $s=0$. Plena carga: $s\approx0{,}01$–$0{,}05$ (velocidad $0{,}95$–$0{,}99\,n_s$).`));
  P.push(S("m-4", "mi", "Sincronismo imposible", "¿Por qué el rotor de un motor de inducción nunca alcanza exactamente la velocidad síncrona?", T`Si $n_m=n_s$ no hay movimiento relativo entre el campo y el rotor, luego no se induce voltaje ni corriente en el rotor y el par es cero. Por eso el rotor siempre gira algo más lento.`));
  P.push(S("m-5", "mi", "Frecuencia del rotor", "¿Cómo depende del deslizamiento la frecuencia de las corrientes del rotor? ¿Cuánto vale con el rotor bloqueado?", T`$$ f_r=s\,f_e $$
Con el rotor bloqueado $s=1$ y $f_r=f_e$. A plena carga es de $0{,}6$ a $3\ \text{Hz}$ en $60\ \text{Hz}$.`));
  P.push(K("k-m1", "mi", "Velocidad y deslizamiento", () => {
    const f = pick([50, 60]), p = pick([2, 4, 6, 8]), ns = 120 * f / p, s = pick([0.01, 0.02, 0.03, 0.04, 0.05]), nm = ns * (1 - s);
    return { enunciado: T`Un motor de inducción de $${p}$ polos se alimenta a $${f}\ \text{Hz}$ y gira a $${fmt(nm, 0)}\ \text{r/min}$. Calcula la velocidad síncrona, el deslizamiento y la frecuencia en el rotor.`,
      solucion: T`$$ n_s=\frac{120\,f}{P}=\frac{120\cdot ${f}}{${p}}=${fmt(ns, 0)}\ \text{r/min} \qquad s=\frac{n_s-n_m}{n_s}=\frac{${fmt(ns, 0)}-${fmt(nm, 0)}}{${fmt(ns, 0)}}=${fmt(s, 3)} $$
$$ f_r=s\,f_e=${fmt(s, 3)}\cdot ${f}=${fmt(s * f, 2)}\ \text{Hz} $$` };
  }));

  // ---------- Circuito equivalente y potencia ----------
  P.push(S("c-1", "ec", "Resistencia variable", "En el circuito equivalente por fase, ¿qué representan $R_2'$ y $R_2'\\,\\dfrac{1-s}{s}$?", T`$$ \frac{R_2'}{s}=R_2'+R_2'\frac{1-s}{s} $$
$R_2'$ son las pérdidas del cobre del rotor; $R_2'\frac{1-s}{s}$ es la carga mecánica equivalente (potencia convertida). Toda la dependencia de la velocidad está en esa resistencia variable.`));
  P.push(S("c-2", "ec", "Flujo de potencia", "Describe el flujo de potencia del motor de inducción desde $P_{ent}$ hasta $P_{sal}$ y nombra cada pérdida.", T`$$ P_{ent}\xrightarrow{-P_{PCE}-P_{nuc}} P_{EH}\xrightarrow{-P_{PCR}} P_{conv}\xrightarrow{-P_{FyR}-P_{misc}} P_{sal} $$
$P_{PCE}=3I_1^2R_1$ (cobre del estator), $P_{nuc}$ (núcleo), $P_{PCR}=s\,P_{EH}$ (cobre del rotor), $P_{FyR}$ (fricción y ventilación).`));
  P.push(S("c-3", "ec", "Pérdidas del rotor", "¿Qué fracción de la potencia del entrehierro se pierde en el cobre del rotor? ¿Y cuánto llega al eje (antes de fricción)?", T`$$ P_{PCR}=s\,P_{EH} \qquad P_{conv}=(1-s)\,P_{EH} $$
Con $s$ pequeño casi toda la potencia del entrehierro llega al eje.`));
  P.push(S("c-4", "ec", "Par y velocidad síncrona", "¿Por qué el par inducido se puede calcular como $P_{EH}/\\omega_s$?", T`$$ \tau_{ind}=\frac{P_{conv}}{\omega_m}=\frac{(1-s)P_{EH}}{(1-s)\omega_s}=\frac{P_{EH}}{\omega_s} $$
y $\omega_s$ es constante (depende solo de $f_e$ y de los polos).`));
  P.push(K("k-c1", "ec", "Potencias del motor", () => {
    const Pent = pick([20, 30, 40, 55]), Pce = pick([0.03, 0.04, 0.05]) * Pent, Pnuc = pick([0.01, 0.02]) * Pent, s = pick([0.02, 0.03, 0.04]), Pfr = pick([0.015, 0.02]) * Pent;
    const Peh = Pent - Pce - Pnuc, Pcr = s * Peh, Pconv = Peh - Pcr, Psal = Pconv - Pfr, eta = Psal / Pent * 100;
    return { enunciado: T`Un motor de inducción absorbe $P_{ent}=${fmt(Pent, 1)}\ \text{kW}$. Pérdidas: cobre del estator $${fmt(Pce, 2)}\ \text{kW}$, núcleo $${fmt(Pnuc, 2)}\ \text{kW}$, fricción y ventilación $${fmt(Pfr, 2)}\ \text{kW}$. Opera con $s=${fmt(s, 2)}$. Calcula $P_{EH}$, $P_{PCR}$, $P_{conv}$, $P_{sal}$ y la eficiencia.`,
      solucion: [
        T`$$ P_{EH}=P_{ent}-P_{PCE}-P_{nuc}=${fmt(Pent, 1)}-${fmt(Pce, 2)}-${fmt(Pnuc, 2)}=${fmt(Peh, 2)}\ \text{kW} $$`,
        T`$$ P_{PCR}=s\,P_{EH}=${fmt(Pcr, 3)}\ \text{kW} \qquad P_{conv}=(1-s)P_{EH}=${fmt(Pconv, 2)}\ \text{kW} $$`,
        T`$$ P_{sal}=P_{conv}-P_{FyR}=${fmt(Psal, 2)}\ \text{kW} \qquad \eta=\frac{P_{sal}}{P_{ent}}=${fmt(eta, 1)}\,\% $$`,
      ].join("\n") };
  }));
  P.push(K("k-c2", "ec", "Par inducido", () => {
    const f = pick([50, 60]), p = pick([2, 4, 6]), ns = 120 * f / p, ws = 2 * Math.PI * ns / 60, Peh = pick([10, 25, 40, 60]), s = pick([0.02, 0.03, 0.05]);
    const tau = Peh * 1000 / ws, Pconv = (1 - s) * Peh;
    return { enunciado: T`Un motor de $${p}$ polos a $${f}\ \text{Hz}$ tiene una potencia en el entrehierro $P_{EH}=${Peh}\ \text{kW}$ con $s=${fmt(s, 2)}$. Calcula el par inducido y la potencia convertida.`,
      solucion: T`$$ \omega_s=\frac{2\pi\,n_s}{60}=\frac{2\pi\cdot ${fmt(ns, 0)}}{60}=${fmt(ws, 1)}\ \text{rad/s} \qquad \tau_{ind}=\frac{P_{EH}}{\omega_s}=\frac{${Peh}\,000}{${fmt(ws, 1)}}=${fmt(tau, 1)}\ \text{N·m} $$
$$ P_{conv}=(1-s)P_{EH}=${fmt(Pconv, 2)}\ \text{kW} $$` };
  }));

  // ---------- Pruebas ----------
  P.push(S("r-1", "pr", "Prueba de CC", "¿Para qué sirve la prueba de CC en un motor de inducción y cómo se calcula $R_1$ en Y y en Δ?", T`Se aplica CC entre dos terminales del estator (reactancia nula, sin corriente inducida en el rotor) y se mide $V_{CC}$, $I_{CC}$:
$$ \text{Y}:\ R_1=\frac{V_{CC}}{2I_{CC}} \qquad \Delta:\ R_1=\frac{3\,V_{CC}}{2I_{CC}} $$`));
  P.push(S("r-2", "pr", "Prueba en vacío", "En la prueba en vacío, ¿qué parámetros se obtienen y por qué casi toda la corriente circula por la rama paralela?", T`Con tensión y frecuencia nominales y $s\approx0$, la resistencia $R_2'(1-s)/s$ es enorme y casi toda $I_0$ pasa por la rama paralela. Por fase:
$$ r_p=\frac{V_1^2}{P_0} \qquad Q_0=\sqrt{S_0^2-P_0^2} \qquad x_m=\frac{V_1^2}{Q_0} $$`));
  P.push(S("r-3", "pr", "Rotor bloqueado", "En la prueba de rotor bloqueado, ¿qué se obtiene y por qué se usa baja frecuencia?", T`Con $s=1$ y tensión reducida (corriente cerca de la nominal) queda solo la rama serie: $R_{RB}=R_1+R_2'$ y $X_{RB}=X_1+X_2'$. Se usa una frecuencia baja ($\le25\,\%$ de la nominal) para que el rotor vea una frecuencia parecida a la de operación, y luego se corrige $X\propto f$:
$$ X_{RB}(f_{nom})=X_{RB,prueba}\cdot\frac{f_{nom}}{f_{prueba}} $$`));
  P.push(K("k-r1", "pr", "R1 por prueba de CC", () => {
    const Vdc = pick([4, 6, 8]), Idc = pick([10, 20, 30]), c = pick(["Y", "Δ"]);
    const R1 = c === "Y" ? Vdc / (2 * Idc) : 3 * Vdc / (2 * Idc);
    return { enunciado: T`Con el estator en ${c} se aplican $${Vdc}\ \text{V}$ de CC entre dos terminales y circulan $${Idc}\ \text{A}$. Calcula $R_1$ por fase.`,
      solucion: T`$$ R_1=${c === "Y" ? T`\frac{V_{CC}}{2I_{CC}}=\frac{${Vdc}}{2\cdot ${Idc}}` : T`\frac{3\,V_{CC}}{2I_{CC}}=\frac{3\cdot ${Vdc}}{2\cdot ${Idc}}`}=${fmt(R1, 3)}\ \Omega $$` };
  }));
  P.push(K("k-r2", "pr", "Prueba en vacío", () => {
    const VL = pick([380, 400, 460]), I0 = pick([8, 12, 16]), P03 = pick([0.08, 0.1, 0.15]) * Math.sqrt(3) * VL * I0;
    const Vp = VL / Math.sqrt(3), P0 = P03 / 3, S0 = Vp * I0, Q0 = Math.sqrt(S0 * S0 - P0 * P0), rp = Vp * Vp / P0, xm = Vp * Vp / Q0;
    return { enunciado: T`Un motor con estator en Y, en vacío a $${VL}\ \text{V}$ de línea, toma $I_0=${I0}\ \text{A}$ y $P_0=${fmt(P03, 0)}\ \text{W}$ (trifásicos). Calcula $r_p$ y $x_m$ por fase.`,
      solucion: [
        T`$$ V_\varphi=\frac{${VL}}{\sqrt{3}}=${fmt(Vp, 1)}\ \text{V} \qquad P_{0,fase}=\frac{${fmt(P03, 0)}}{3}=${fmt(P0, 1)}\ \text{W} $$`,
        T`$$ S_0=V_\varphi I_0=${fmt(S0, 1)}\ \text{VA} \qquad Q_0=\sqrt{S_0^2-P_0^2}=${fmt(Q0, 1)}\ \text{VAr} $$`,
        T`$$ r_p=\frac{V_\varphi^2}{P_0}=${fmt(rp, 1)}\ \Omega \qquad x_m=\frac{V_\varphi^2}{Q_0}=${fmt(xm, 1)}\ \Omega $$`,
      ].join("\n") };
  }));
  P.push(K("k-r3", "pr", "Rotor bloqueado a 15 Hz", () => {
    const Vp = pick([20, 25, 30]), I1 = pick([20, 30, 40]), R1 = pick([0.1, 0.15, 0.2]), Pcc = I1 * I1 * pick([0.3, 0.35, 0.4]);
    const Rrb = Pcc / (I1 * I1), Zrb = Vp / I1, Xp = Math.sqrt(Zrb * Zrb - Rrb * Rrb), X60 = Xp * 60 / 15, R2 = Rrb - R1;
    return { enunciado: T`Prueba de rotor bloqueado a $15\ \text{Hz}$ (motor de $60\ \text{Hz}$): por fase $V_\varphi=${Vp}\ \text{V}$, $I_1=${I1}\ \text{A}$ y $P_{cc}=${fmt(Pcc, 0)}\ \text{W}$. Se sabe que $R_1=${fmt(R1, 2)}\ \Omega$. Calcula $R_2'$ y $X_{RB}$ a $60\ \text{Hz}$.`,
      solucion: [
        T`$$ R_{RB}=\frac{P_{cc}}{I_1^2}=\frac{${fmt(Pcc, 0)}}{${I1}^2}=${fmt(Rrb, 3)}\ \Omega \qquad R_2'=R_{RB}-R_1=${fmt(R2, 3)}\ \Omega $$`,
        T`$$ Z_{RB}=\frac{V_\varphi}{I_1}=${fmt(Zrb, 3)}\ \Omega \qquad X_{RB,15}=\sqrt{Z_{RB}^2-R_{RB}^2}=${fmt(Xp, 3)}\ \Omega $$`,
        T`$$ X_{RB}(60\ \text{Hz})=X_{RB,15}\cdot\frac{60}{15}=${fmt(X60, 3)}\ \Omega $$`,
      ].join("\n") };
  }));

  // ---------- Par-velocidad ----------
  P.push(S("v-1", "pv", "Par máximo y R2'", "¿Cómo cambian el par máximo y el deslizamiento al par máximo si se aumenta $R_2'$?", T`$\tau_{max}$ **no depende** de $R_2'$; $s_{max}$ es proporcional a $R_2'$:
$$ s_{max}=\frac{R_2'}{\sqrt{R_{TH}^2+(X_{TH}+X_2')^2}} $$
Aumentar $R_2'$ desplaza el par máximo hacia velocidades más bajas (mayor par de partida).`));
  P.push(S("v-2", "pv", "Zonas de la curva", "Describe qué pasa con el signo del par y de la velocidad en las zonas de motor, freno y generador de la curva par–velocidad.", T`Motor: $0<s\le1$ (par en el sentido del giro). Freno (contracorriente): $s>1$, el rotor gira contra el campo y el par frena. Generador: $n>n_s$ ($s<0$), el par se invierte y la máquina convierte potencia mecánica en eléctrica.`));
  P.push(S("v-3", "pv", "Par y tensión", "¿Cómo varía el par inducido con el voltaje de alimentación para un $s$ dado? ¿Y a velocidad síncrona?", T`El par es proporcional a $V^2$ (base del control de velocidad por tensión). A velocidad síncrona ($s=0$) el par inducido es cero.`));
  P.push(S("v-4", "pv", "Zona lineal", "¿Por qué entre vacío y plena carga la curva par–velocidad es casi una recta?", T`Porque $R_2'/s\gg X_2'$: la corriente del rotor y el par crecen casi proporcionalmente con $s$.`));
  P.push(K("k-v1", "pv", "Par de partida", () => {
    const Vp = pick([230, 265, 400]), R1 = pick([0.1, 0.15]), R2 = pick([0.15, 0.2, 0.3]), X = pick([0.8, 1.0, 1.2]), f = 60, p = pick([4, 6]);
    const ws = 2 * Math.PI * (120 * f / p) / 60, tau = 3 * Vp * Vp * R2 / (ws * ((R1 + R2) ** 2 + X * X));
    return { enunciado: T`Un motor de $${p}$ polos, $60\ \text{Hz}$, tiene por fase $V_\varphi=${Vp}\ \text{V}$, $R_1=${fmt(R1, 2)}\ \Omega$, $R_2'=${fmt(R2, 2)}\ \Omega$ y $X_1+X_2'=${fmt(X, 1)}\ \Omega$. Calcula el par de partida (rama paralela despreciada).`,
      solucion: T`$$ \omega_s=\frac{2\pi\cdot ${fmt(120 * f / p, 0)}}{60}=${fmt(ws, 1)}\ \text{rad/s} $$
$$ \tau_{part}=\frac{3\,V_\varphi^2R_2'}{\omega_s\left[(R_1+R_2')^2+(X_1+X_2')^2\right]}=\frac{3\cdot ${Vp}^2\cdot ${fmt(R2, 2)}}{${fmt(ws, 1)}\left[(${fmt(R1 + R2, 2)})^2+${fmt(X, 1)}^2\right]}=${fmt(tau, 1)}\ \text{N·m} $$` };
  }));
  P.push(K("k-v2", "pv", "Deslizamiento al par máximo", () => {
    const R1 = pick([0.1, 0.15]), R2 = pick([0.15, 0.2, 0.3]), X1 = pick([0.4, 0.5]), X2 = X1;
    const smax = R2 / Math.sqrt(R1 * R1 + (X1 + X2) ** 2), n = pick([1800, 1500]), nm = n * (1 - smax);
    return { enunciado: T`Un motor con $R_1=${fmt(R1, 2)}\ \Omega$, $R_2'=${fmt(R2, 2)}\ \Omega$ y $X_1=X_2'=${fmt(X1, 1)}\ \Omega$ tiene $n_s=${n}\ \text{r/min}$. Con la rama paralela despreciada ($R_{TH}\approx R_1$, $X_{TH}\approx X_1$), calcula $s_{max}$ y la velocidad a la que ocurre el par máximo.`,
      solucion: T`$$ s_{max}=\frac{R_2'}{\sqrt{R_{TH}^2+(X_{TH}+X_2')^2}}=\frac{${fmt(R2, 2)}}{\sqrt{${fmt(R1, 2)}^2+${fmt(X1 + X2, 1)}^2}}=${fmt(smax, 3)} $$
$$ n_{max}=(1-s_{max})\,n_s=${fmt(nm, 0)}\ \text{r/min} $$` };
  }));

  window.PREGUNTAS = P;
  window.GRUPOS = [
    { id: "tri", nombre: "Conexiones trifásicas", corto: "TT" },
    { id: "rel", nombre: "Reloj y paralelo", corto: "RP" },
    { id: "pu", nombre: "Sistema por unidad", corto: "PU" },
    { id: "mi", nombre: "Campo y deslizamiento", corto: "MI" },
    { id: "ec", nombre: "Circuito y potencia", corto: "EC" },
    { id: "pr", nombre: "Pruebas", corto: "PR" },
    { id: "pv", nombre: "Par–velocidad", corto: "PV" },
  ];
})();
