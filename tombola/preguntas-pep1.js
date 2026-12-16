// Banco de la ruleta PEP1: circuitos magnéticos, ley de Faraday y transformador monofásico.
// Textos en LaTeX ($...$ y $$...$$). Las preguntas de cálculo sortean datos propios en cada salida.
(function () {
  const { fmt, pick, sg, sci, T, S, K } = window.RU;
  const MU0 = 4 * Math.PI * 1e-7;
  const P = [];

  // ---------- Circuitos magnéticos ----------
  P.push(S("m-1", "mag", "Analogía magnético-eléctrica", "Completa la analogía entre circuito magnético y eléctrico: ¿qué magnitud magnética corresponde al voltaje, a la corriente y a la resistencia? ¿Cuándo deja de valer?", T`Fuerza magnetomotriz $\mathcal{F}=N\,i$ ↔ voltaje; flujo $\varphi$ ↔ corriente; reluctancia $\mathcal{R}=\dfrac{l}{\mu A}$ ↔ resistencia:
$$ \mathcal{F} = \varphi\,\sum \mathcal{R}_k $$
Solo vale mientras el núcleo es lineal ($\mu$ constante); con saturación o histéresis importante no se usan reluctancias.`));
  P.push(S("m-2", "mag", "Ley de Ampère", "Enuncia la ley de Ampère para un núcleo con $H$ constante en cada tramo y explica qué es la fuerza magnetomotriz.", T`$$ \oint H\cdot dl = N\,i \qquad\Rightarrow\qquad N\,i=\sum_k H_k\,l_k $$
La fuerza magnetomotriz $\mathcal{F}=N\,i$ (en A·v) es la «fuente» que impulsa el flujo en el circuito magnético.`));
  P.push(S("m-3", "mag", "Entrehierro", "¿Por qué un entrehierro muy pequeño puede dominar la reluctancia total del circuito? ¿Qué ventaja trae?", T`El aire tiene $\mu_0$ mucho menor que el hierro ($\mu_r$ de $2000$ a $6000$), así que:
$$ \mathcal{R}_g=\frac{g}{\mu_0 A_g} \gg \mathcal{R}_c $$
Aunque $g$ sea de décimas de milímetro, el flujo queda controlado por $\mathcal{R}_g$: el circuito se linealiza y se evita saturar el hierro, a costa de necesitar más corriente para el mismo flujo.`));
  P.push(S("m-4", "mag", "Efecto marginal", "¿Qué es el efecto marginal (fringing) en un entrehierro y cómo cambia el área efectiva?", T`El flujo se «abomba» en el entrehierro, de modo que el área efectiva $A_g$ es **mayor** que la del núcleo $A_c$. Si el enunciado dice que se desprecia el fringing, se usa $A_g=A_c$.`));
  P.push(S("m-5", "mag", "Histéresis", "Explica qué es la histéresis, qué representan $B_r$ y $H_c$ y qué significa el área del lazo.", T`El flujo depende de la historia del material: no recorre el mismo camino al subir y al bajar la corriente. $B_r$ es el flujo remanente (con $\mathcal{F}=0$) y $H_c$ la fuerza coercitiva necesaria para llevar $B$ a cero. El área del lazo es proporcional a la energía perdida por ciclo: son las pérdidas por histéresis.`));
  P.push(S("m-6", "mag", "Saturación", "¿Qué le pasa a $B$ cuando todos los dominios magnéticos están alineados? ¿Por qué no se pueden usar reluctancias constantes en ese caso?", T`El material se satura: $B$ casi no crece aunque $H$ aumente, y la pendiente $\mu$ cae hacia $\mu_0$. Como $\mu$ deja de ser constante, $\mathcal{R}$ no es constante y se debe trabajar con la ley de Ampère y la curva $B$–$H$.`));
  P.push(S("m-7", "mag", "Núcleo despreciado", "Al diseñar un inductor con entrehierro, ¿qué error se comete si se desprecia la reluctancia del núcleo ($\\mu_r\\to\\infty$)?", T`Se obtiene un entrehierro **mayor** que el necesario:
$$ g_\infty=\frac{\mu_0 A_c N^2}{L} $$
Con el núcleo real, $\mathcal{R}_c\neq0$ aporta reluctancia extra y la inductancia resultante queda **por debajo** de la pedida.`));

  P.push(K("k-m1", "mag", "Reluctancia de un tramo", () => {
    const l = pick([0.3, 0.4, 0.5, 0.6]), A = pick([4, 6, 8, 10]), mr = pick([2000, 3000, 4000]);
    const Rr = l / (mr * MU0 * A * 1e-4);
    return { enunciado: T`Un tramo de núcleo tiene longitud media $l=${fmt(l, 2)}\ \text{m}$, sección $A=${A}\ \text{cm}^2$ y $\mu_r=${mr}$. Calcula su reluctancia.`,
      solucion: T`Pasando todo a SI: $A=${A}\cdot10^{-4}\ \text{m}^2$.
$$ \mathcal{R}=\frac{l}{\mu_r\,\mu_0\,A}=\frac{${fmt(l, 2)}}{${mr}\cdot 4\pi\cdot10^{-7}\cdot ${A}\cdot10^{-4}}=${sci(Rr, 2)}\ \text{A·v/Wb} $$` };
  }));
  P.push(K("k-m2", "mag", "Flujo y densidad de flujo", () => {
    const N = pick([100, 200, 300, 500]), i = pick([0.5, 1, 2]), Rr = pick([2e4, 4e4, 8e4, 1.5e5]), A = pick([4, 6, 10]);
    const phi = N * i / Rr, B = phi / (A * 1e-4);
    return { enunciado: T`Una bobina de $N=${N}$ vueltas con $i=${fmt(i, 1)}\ \text{A}$ excita un núcleo cuya reluctancia total es $\mathcal{R}=${sci(Rr, 1)}\ \text{A·v/Wb}$ y de sección $A=${A}\ \text{cm}^2$. Calcula el flujo y la densidad de flujo.`,
      solucion: T`$$ \mathcal{F}=N\,i=${N}\cdot ${fmt(i, 1)}=${fmt(N * i, 0)}\ \text{A·v} \qquad \varphi=\frac{\mathcal{F}}{\mathcal{R}}=${fmt(phi * 1e3, 3)}\ \text{mWb} $$
$$ B=\frac{\varphi}{A}=\frac{${sci(phi, 2)}}{${A}\cdot10^{-4}}=${fmt(B, 2)}\ \text{T} $$` };
  }));
  P.push(K("k-m3", "mag", "Inductor con entrehierro", () => {
    const N = pick([100, 150, 200]), A = pick([4, 5, 6]), lc = pick([0.2, 0.25, 0.3]), mr = pick([2000, 3000, 4000]), g = pick([0.3, 0.5, 0.8]);
    const Rc = lc / (mr * MU0 * A * 1e-4), Rg = g * 1e-3 / (MU0 * A * 1e-4), Rt = Rc + Rg, L = N * N / Rt;
    return { enunciado: T`Un inductor tiene $N=${N}$ vueltas, $A_c=${A}\ \text{cm}^2$, longitud media del núcleo $l_c=${fmt(lc * 100, 0)}\ \text{cm}$, $\mu_r=${mr}$ y entrehierro $g=${fmt(g, 1)}\ \text{mm}$ (sin fuga ni fringing). Calcula su inductancia y qué porcentaje de la reluctancia aporta el entrehierro.`,
      solucion: [
        T`$$ \mathcal{R}_c=\frac{l_c}{\mu_r\mu_0 A_c}=${sci(Rc, 2)}\ \text{A·v/Wb} \qquad \mathcal{R}_g=\frac{g}{\mu_0 A_c}=${sci(Rg, 2)}\ \text{A·v/Wb} $$`,
        T`$$ \mathcal{R}_{tot}=\mathcal{R}_c+\mathcal{R}_g=${sci(Rt, 3)}\ \text{A·v/Wb} \qquad L=\frac{N^2}{\mathcal{R}_{tot}}=${fmt(L * 1e3, 2)}\ \text{mH} $$`,
        T`$$ \frac{\mathcal{R}_g}{\mathcal{R}_{tot}}=${fmt(Rg / Rt * 100, 1)}\,\% $$`,
      ].join("\n") };
  }));

  // ---------- Faraday y pérdidas ----------
  P.push(S("f-1", "far", "Ley de Faraday y Lenz", "Enuncia la ley de Faraday y explica el significado del signo menos (ley de Lenz).", T`$$ e=-N\frac{d\varphi}{dt} $$
Un flujo variable que atraviesa las espiras induce un voltaje proporcional a la tasa de cambio del flujo. El signo menos (Lenz) indica que la polaridad es tal que, si se cortocircuitaran los terminales, la corriente crearía un flujo que **se opone** al cambio que lo produce.`));
  P.push(S("f-2", "far", "Flujo máximo y V/f", "Con tensión sinusoidal impuesta, ¿de qué depende el flujo máximo en el núcleo? ¿Qué pasa si la tensión sube o la frecuencia baja?", T`$$ \varphi_{max}=\frac{V_{rms}}{4{,}44\,f\,N} $$
Depende de $V/f$, no de la corriente (la corriente se ajusta). Si $V$ sube o $f$ baja, $\varphi_{max}$ sube y el núcleo puede saturar, con un fuerte aumento de la corriente de vacío.`));
  P.push(S("f-3", "far", "Fase entre flujo y voltaje", "Si el flujo es sinusoidal, ¿cómo es el voltaje inducido respecto del flujo?", T`Con $\varphi(t)=\varphi_{max}\sin\omega t$:
$$ v(t)=N\frac{d\varphi}{dt}=\omega N\varphi_{max}\cos\omega t $$
El voltaje es sinusoidal y **adelanta 90°** al flujo.`));
  P.push(S("f-4", "far", "Corrientes parásitas", "¿Qué son las corrientes parásitas y de qué dos formas se reducen sus pérdidas?", T`Son corrientes en lazos cerrados dentro del propio núcleo, inducidas por el flujo variable, que producen pérdidas $I^2R$ en el hierro. Se reducen: (1) **laminando** el núcleo (láminas de $0{,}3$–$0{,}7\ \text{mm}$ aisladas con barniz, que limitan el tamaño de los lazos) y (2) **aumentando la resistividad** con silicio en el acero.`));
  P.push(S("f-5", "far", "Pérdidas en el núcleo", "¿Cuáles son las pérdidas en el núcleo de un transformador y cómo se representan en el circuito equivalente?", T`Histéresis más corrientes parásitas. Se agrupan en la resistencia en paralelo $r_p$ de la rama de excitación:
$$ P_{Fe}=\frac{V_1^2}{r_p} $$
y son casi independientes de la carga.`));

  P.push(K("k-f1", "far", "Voltaje en un inductor", () => {
    const f = pick([50, 60]), N = pick([100, 200, 400, 800]), Bm = pick([1.0, 1.2, 1.4]), A = pick([20, 30, 50]);
    const phi = Bm * A * 1e-4, V = 4.44 * f * N * phi;
    return { enunciado: T`Un núcleo de sección $A=${A}\ \text{cm}^2$ con una bobina de $N=${N}$ vueltas se alimenta a $${f}\ \text{Hz}$ con $B_{max}=${fmt(Bm, 1)}\ \text{T}$. ¿Cuál es el voltaje rms aplicado?`,
      solucion: T`$$ \varphi_{max}=B_{max}A=${fmt(Bm, 1)}\cdot ${A}\cdot10^{-4}=${fmt(phi * 1e3, 2)}\ \text{mWb} $$
$$ V_{rms}=4{,}44\,f\,N\,\varphi_{max}=4{,}44\cdot ${f}\cdot ${N}\cdot ${sci(phi, 2)}=${fmt(V, 1)}\ \text{V} $$` };
  }));
  P.push(K("k-f2", "far", "Voltaje por tramos", () => {
    const N = pick([100, 200, 300]), phiM = pick([0.2, 0.4, 0.6]), t1 = pick([1, 2, 4]), t2 = pick([1, 2]), t3 = pick([2, 4, 5]);
    const v1 = N * phiM * 1e-3 / (t1 * 1e-3), v3 = -N * phiM * 1e-3 / (t3 * 1e-3);
    return { enunciado: T`Por una bobina de $N=${N}$ vueltas el flujo sube linealmente de $0$ a $${fmt(phiM, 1)}\ \text{mWb}$ en $${t1}\ \text{ms}$, se mantiene constante $${t2}\ \text{ms}$ y baja linealmente a $0$ en $${t3}\ \text{ms}$. Calcula el voltaje en cada tramo.`,
      solucion: T`$$ v_1=N\frac{\Delta\varphi}{\Delta t}=${N}\cdot\frac{${fmt(phiM, 1)}\cdot10^{-3}}{${t1}\cdot10^{-3}}=${fmt(v1, 1)}\ \text{V} \qquad v_2=0\ \text{V} \qquad v_3=-${N}\cdot\frac{${fmt(phiM, 1)}\cdot10^{-3}}{${t3}\cdot10^{-3}}=${fmt(v3, 1)}\ \text{V} $$
Flujo lineal ⇒ voltaje constante (escalones).` };
  }));

  // ---------- Transformador ideal ----------
  P.push(S("i-1", "ide", "Transformador ideal", "¿Qué tres condiciones cumple un transformador ideal?", T`(1) Permeabilidad infinita ($\mathcal{R}_{nucleo}=0$); (2) sin flujos de fuga: todo el flujo enlaza ambos enrollados; (3) sin resistencia en los enrollados ni pérdidas en el núcleo. Resultado: $S_1=S_2$.`));
  P.push(S("i-2", "ide", "Relaciones V, I y Z", "Escribe las relaciones de voltaje, corriente e impedancia de un transformador ideal con razón $a=N_1/N_2$.", T`$$ \frac{V_1}{V_2}=a \qquad \frac{I_1}{I_2}=\frac{1}{a} \qquad Z_c'=a^2 Z_c $$
$V_1I_1=V_2I_2$ (sin pérdidas). Los voltajes están en fase entre sí, y las corrientes también.`));
  P.push(S("i-3", "ide", "Polaridad", "¿Qué indican los puntos de polaridad en un transformador? ¿Qué pasa si $i_1$ entra por el punto e $i_2$ sale por el punto?", T`Indican los terminales con la misma polaridad instantánea. Si $i_1$ entra por el punto e $i_2$ sale por el punto, las fuerzas magnetomotrices se restan (polaridad sustractiva) y $\dfrac{I_1}{I_2}=\dfrac{N_2}{N_1}$ con signo positivo.`));
  P.push(S("i-4", "ide", "Referir impedancias", "Para pasar una impedancia del secundario al primario, ¿por cuánto se multiplica? ¿Y los voltajes y las corrientes? ¿Cambia el ángulo?", T`Impedancia $\times a^2$, voltaje $\times a$, corriente $\div a$ (con $a=V_{AT}/V_{BT}$ al pasar de BT a AT). El ángulo de la impedancia no cambia; solo se escala por $a^2$.`));
  P.push(K("k-i1", "ide", "Trafo ideal: corrientes y carga", () => {
    const S = pick([10, 20, 50, 100]), V1 = pick([4800, 8000, 13200]), V2 = pick([120, 240, 480]), a = V1 / V2;
    const I1 = S * 1000 / V1, I2 = S * 1000 / V2, Zc = V2 * V2 / (S * 1000), Zp = a * a * Zc;
    return { enunciado: T`Un transformador monofásico ideal de $${S}\ \text{kVA}$, $${V1}/${V2}\ \text{V}$, alimenta una carga nominal. Calcula $a$, las corrientes $I_1$ e $I_2$, la impedancia de carga y la impedancia vista desde el primario.`,
      solucion: [
        T`$$ a=\frac{${V1}}{${V2}}=${fmt(a, 2)} \qquad I_1=\frac{S}{V_1}=\frac{${S}\,000}{${V1}}=${fmt(I1, 2)}\ \text{A} \qquad I_2=\frac{${S}\,000}{${V2}}=${fmt(I2, 1)}\ \text{A} $$`,
        T`$$ Z_c=\frac{V_2^2}{S}=\frac{${V2}^2}{${S}\,000}=${fmt(Zc, 3)}\ \Omega \qquad Z_c'=a^2 Z_c=${fmt(a, 2)}^2\cdot ${fmt(Zc, 3)}=${fmt(Zp, 1)}\ \Omega $$`,
      ].join("\n") };
  }));

  // ---------- Trafo real y ensayos ----------
  P.push(S("r-1", "rea", "Corriente de vacío", "¿Qué es la corriente de vacío $I_0$? ¿Cuáles son sus dos componentes y cómo se modelan?", T`Es la corriente que circula por el primario con el secundario abierto. Tiene una componente de magnetización $I_m$ (atrasada $90^\circ$ de $V_1$, modelada por $X_m$) y una de pérdidas en el núcleo $I_p$ (en fase con $V_1$, modelada por $r_p$): $I_0=I_p+I_m$.`));
  P.push(S("r-2", "rea", "Flujos de fuga", "¿Qué representan las reactancias $x_1$ y $x_2$ y las resistencias $r_1$ y $r_2$ en el circuito equivalente del transformador real?", T`$x_1$, $x_2$: los flujos de fuga de cada enrollado (flujo que no enlaza al otro), en serie con cada enrollado. $r_1$, $r_2$: la resistencia de cada enrollado, que produce caídas $r\,I$ y pérdidas Joule $P_{Cu}$.`));
  P.push(S("r-3", "rea", "Ensayo de circuito abierto", "En el ensayo de circuito abierto, ¿qué se alimenta, con qué valores y qué parámetros se obtienen? ¿Por qué se desprecia la rama serie?", T`Se alimenta un enrollado (normalmente el de BT) a tensión y frecuencia nominales con el otro abierto, midiendo $V_1$, $I_0$ y $P_0$. La corriente es pequeña, así que las pérdidas en la rama serie son despreciables y se identifican solo $r_p$ y $X_m$:
$$ r_p=\frac{V_1^2}{P_0} \qquad Q_0=\sqrt{(V_1I_0)^2-P_0^2} \qquad X_m=\frac{V_1^2}{Q_0} $$`));
  P.push(S("r-4", "rea", "Ensayo de cortocircuito", "En el ensayo de cortocircuito, ¿por qué se alimenta a voltaje reducido y qué parámetros se obtienen?", T`Se alimenta un enrollado (normalmente el de AT) con el otro en cortocircuito, a voltaje reducido para que circule la corriente nominal. Con tan poco voltaje la rama de excitación es despreciable y se mide la impedancia serie total:
$$ R_{eq}=\frac{P_{cc}}{I_1^2} \qquad X_{eq}=\frac{\sqrt{(V_1I_1)^2-P_{cc}^2}}{I_1^2} $$`));
  P.push(S("r-5", "rea", "Referir los ensayos", "Si el ensayo de vacío se hizo en BT y el de cortocircuito en AT, ¿cómo se arma el circuito equivalente referido a AT?", T`Hay que referir al mismo lado: los valores de vacío ($r_p$, $X_m$) se multiplican por $a^2$ para llevarlos a AT, o los de cortocircuito ($R_{eq}$, $X_{eq}$) se dividen por $a^2$ para llevarlos a BT. Si no hay más información, $r_1=r_2'$ y $x_1=x_2'$.`));

  P.push(K("k-r1", "rea", "Ensayo de vacío", () => {
    const V = pick([120, 240, 400]), I0 = pick([3, 5, 7]), P0 = Math.round(V * I0 * pick([0.15, 0.2, 0.3]) / 10) * 10;
    const rp = V * V / P0, Q0 = Math.sqrt((V * I0) ** 2 - P0 ** 2), Xm = V * V / Q0;
    return { enunciado: T`En un ensayo de circuito abierto (lado de BT) se midió $V=${V}\ \text{V}$, $I_0=${I0}\ \text{A}$ y $P_0=${P0}\ \text{W}$. Calcula $r_p$ y $X_m$ referidos al lado de BT.`,
      solucion: T`$$ r_p=\frac{V^2}{P_0}=\frac{${V}^2}{${P0}}=${fmt(rp, 1)}\ \Omega $$
$$ Q_0=\sqrt{(V I_0)^2-P_0^2}=\sqrt{${fmt(V * I0, 0)}^2-${P0}^2}=${fmt(Q0, 1)}\ \text{VAr} \qquad X_m=\frac{V^2}{Q_0}=${fmt(Xm, 1)}\ \Omega $$` };
  }));
  P.push(K("k-r2", "rea", "Ensayo de cortocircuito", () => {
    const V = pick([300, 400, 489]), I = pick([2.5, 4, 5]), Pcc = pick([200, 240, 300]);
    const Req = Pcc / (I * I), Q = Math.sqrt((V * I) ** 2 - Pcc ** 2), Xeq = Q / (I * I);
    return { enunciado: T`En un ensayo de cortocircuito (lado de AT, corriente nominal) se midió $V=${V}\ \text{V}$, $I=${fmt(I, 1)}\ \text{A}$ y $P_{cc}=${Pcc}\ \text{W}$. Calcula $R_{eq}$ y $X_{eq}$ referidos al lado de AT.`,
      solucion: T`$$ R_{eq}=\frac{P_{cc}}{I^2}=\frac{${Pcc}}{${fmt(I, 1)}^2}=${fmt(Req, 1)}\ \Omega $$
$$ Q_{cc}=\sqrt{(VI)^2-P_{cc}^2}=${fmt(Q, 1)}\ \text{VAr} \qquad X_{eq}=\frac{Q_{cc}}{I^2}=${fmt(Xeq, 1)}\ \Omega $$` };
  }));

  // ---------- Regulación y eficiencia ----------
  P.push(S("e-1", "reg", "Definición de regulación", "Define la regulación de voltaje de un transformador. ¿Con qué se calcula y qué fp hay que indicar?", T`$$ \text{Reg}\,\%=\frac{V_1/a-V_2}{V_2}\cdot100 $$
con $V_2$ a plena carga y voltaje primario constante. Depende del factor de potencia de la carga, por lo que siempre hay que decir con cuál se calcula.`));
  P.push(S("e-2", "reg", "Regulación negativa", "¿Puede ser negativa la regulación de un transformador? ¿Con qué tipo de carga?", T`Sí: con carga capacitiva (fp en adelanto) la caída reactiva se compensa y $V_2$ **sube** al cargar, por lo que la regulación puede ser cero o negativa. Con carga resistiva o inductiva es positiva.`));
  P.push(S("e-3", "reg", "Eficiencia máxima", "¿A qué carga es máxima la eficiencia de un transformador? ¿Cómo depende cada tipo de pérdida de la carga?", T`Las pérdidas en el fierro son casi constantes y las del cobre crecen con $x^2$. La eficiencia es máxima cuando $P_{Cu}=P_{Fe}$:
$$ x_{opt}=\sqrt{\frac{P_{Fe}}{P_{Cu,nom}}} $$`));
  P.push(S("e-4", "reg", "Sistema por unidad", "¿Qué ventajas tiene el sistema por unidad en transformadores?", T`$$ Z_{pu}=\frac{Z}{Z_{base}} \qquad Z_{base}=\frac{V_{base}^2}{S_{base}} $$
El transformador ideal desaparece ($a=1$): los parámetros valen lo mismo vistos desde AT o BT. Permite comparar equipos de distinta potencia (típicamente $Z_{eq,pu}$ entre $0{,}01$ y $0{,}10$).`));
  P.push(K("k-e1", "reg", "Eficiencia a carga parcial", () => {
    const Sn = pick([10, 20, 50, 100]), fp = pick([0.8, 0.9, 1.0]), Pfe = pick([150, 300, 400]), Pcu = pick([200, 400, 600]), x = pick([0.25, 0.5, 0.75, 1.0]);
    const Ps = x * Sn * 1000 * fp, Pc = x * x * Pcu, eta = Ps / (Ps + Pfe + Pc) * 100;
    return { enunciado: T`Un transformador de $${Sn}\ \text{kVA}$ tiene $P_{Fe}=${Pfe}\ \text{W}$ y $P_{Cu}=${Pcu}\ \text{W}$ a corriente nominal. Calcula su eficiencia al $${fmt(x * 100, 0)}\,\%$ de la carga con $\cos\psi=${fmt(fp, 1)}$.`,
      solucion: T`$$ P_{sal}=x\,S_{nom}\cos\psi=${fmt(x, 2)}\cdot ${Sn}\,000\cdot ${fmt(fp, 1)}=${fmt(Ps, 0)}\ \text{W} \qquad P_{Cu}(x)=x^2P_{Cu,nom}=${fmt(Pc, 1)}\ \text{W} $$
$$ \eta=\frac{P_{sal}}{P_{sal}+P_{Fe}+P_{Cu}(x)}=\frac{${fmt(Ps, 0)}}{${fmt(Ps, 0)}+${Pfe}+${fmt(Pc, 1)}}=${fmt(eta, 2)}\,\% $$` };
  }));
  P.push(K("k-e2", "reg", "Carga de máxima eficiencia", () => {
    const Sn = pick([10, 20, 50]), Pfe = pick([200, 300, 400, 500]), Pcu = pick([150, 250, 400, 600]);
    const x = Math.sqrt(Pfe / Pcu), fp = 1, Ps = x * Sn * 1000 * fp, eta = Ps / (Ps + 2 * Pfe) * 100;
    return { enunciado: T`Un transformador de $${Sn}\ \text{kVA}$ tiene $P_{Fe}=${Pfe}\ \text{W}$ y $P_{Cu,nom}=${Pcu}\ \text{W}$. ¿A qué fracción de la carga nominal es máxima su eficiencia y cuánto vale (con $\cos\psi=1$)?`,
      solucion: T`$$ x_{opt}=\sqrt{\frac{P_{Fe}}{P_{Cu,nom}}}=\sqrt{\frac{${Pfe}}{${Pcu}}}=${fmt(x, 2)} $$
En ese punto $P_{Cu}=P_{Fe}$, así que:
$$ \eta_{max}=\frac{${fmt(Ps, 0)}}{${fmt(Ps, 0)}+2\cdot ${Pfe}}=${fmt(eta, 2)}\,\% $$` };
  }));
  P.push(K("k-e3", "reg", "Regulación en por unidad", () => {
    const R = pick([0.01, 0.012, 0.015]), X = pick([0.04, 0.06, 0.08]), [nombre, fp, sgn] = pick([["en atraso", 0.8, -1], ["unitario", 1, 0], ["en adelanto", 0.8, 1]]);
    const psi = Math.acos(fp), ir = Math.cos(psi), ii = sgn * Math.sin(psi);
    const vr = 1 + (ir * R - ii * X), vi = ir * X + ii * R, V1 = Math.hypot(vr, vi), reg = (V1 - 1) * 100;
    return { enunciado: T`Un transformador tiene $Z_{eq}=${fmt(R, 3)}+j${fmt(X, 2)}\ \text{pu}$ (se desprecia la rama de excitación). Con carga nominal y factor de potencia ${fp === 1 ? "unitario" : "$" + fmt(fp, 1) + "$ " + nombre}, calcula $V_1$ en pu y la regulación.`,
      solucion: T`Con $V_2=1\angle0^\circ$ e $I=1\angle ${fmt(sgn * psi * 180 / Math.PI, 1)}^\circ\ \text{pu}$:
$$ V_1=V_2+I\,Z_{eq}=${fmt(vr, 4)} ${sg(vi)} j${fmt(Math.abs(vi), 4)} \quad\Rightarrow\quad |V_1|=${fmt(V1, 4)}\ \text{pu} $$
$$ \text{Reg}=\frac{V_1-V_2}{V_2}\cdot100=${fmt(reg, 2)}\,\% $$` };
  }));

  window.PREGUNTAS = P;
  window.GRUPOS = [
    { id: "mag", nombre: "Circuitos magnéticos", corto: "CM" },
    { id: "far", nombre: "Faraday y pérdidas", corto: "FA" },
    { id: "ide", nombre: "Trafo ideal", corto: "TI" },
    { id: "rea", nombre: "Trafo real y ensayos", corto: "TR" },
    { id: "reg", nombre: "Regulación y eficiencia", corto: "RE" },
  ];
})();
