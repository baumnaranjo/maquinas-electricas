# Síntesis PEP3 — Generador síncrono

**Máquinas Eléctricas – Conversión de Energía Eléctrica**
Fuente principal: Chapman, *Máquinas Eléctricas* (5ª ed. en español), **Capítulo 4, pp. 147–199** (equivalente en la 4ª ed. en inglés: *Synchronous Generators*, cap. 5). Apoyo: clases 17–20 (Generador síncrono I–IV).

> **Convención de este documento:** todo es **por fase** y con carga **balanceada**, salvo que se indique lo contrario. Se modela el rotor como **cilíndrico** (polos no salientes); el efecto de polos salientes queda fuera del curso.

---

## 0. Qué entra y qué no entra en la PEP3

| Entra | No entra (en esta síntesis) |
|---|---|
| Construcción, tipos de rotor, excitación (Cap. 4.1) | Conexión en paralelo y sincronización, reparto de carga (4.9) |
| Velocidad y frecuencia (4.2) | Transitorios, cortocircuito súbito, estabilidad transitoria (4.10) |
| Voltaje interno generado (4.3) | Polos salientes, ejes d–q (Apéndice C) |
| Circuito equivalente y diagrama fasorial (4.4–4.5) | Cargas desbalanceadas |
| Potencia, pérdidas, eficiencia y par (4.6) | |
| Ensayos de vacío, cortocircuito y resistencia DC; SCR (4.7) | |
| Operación aislada, regulación de voltaje, ajuste de $`I_{F}`$ (4.8) | |
| Generador en barra infinita, diagrama PQ y cuadrantes (Clase 20) | |
| Valores nominales, límites de operación y curva de capacidad (4.11) | |

---

## 1. Construcción

- **Rotor** = devanado de **campo** (alimentado con CC, o imán permanente) → crea el campo $`B_{R}`$. **Estator** = devanado de **armadura** (inducido) → aquí se induce el voltaje trifásico.
- Un motor primario (turbina, diésel) hace girar el rotor → campo magnético giratorio → voltajes trifásicos en el estator.
- **Tipos de rotor**
  - **No saliente (cilíndrico):** 2 o 4 polos, alta velocidad (turbogeneradores de vapor).
  - **Saliente:** 4 o más polos, baja velocidad (centrales hidráulicas).
- Rotor laminado para reducir pérdidas por corrientes parásitas.
- **¿Cómo se alimenta el campo (que gira)?**
  1. **Anillos rozantes y escobillas** desde fuente CC externa. Desventajas: mantenimiento y caída de tensión en escobillas. Usado en máquinas pequeñas (es lo más barato).
  2. **Excitatriz sin escobillas (brushless):** pequeño generador CA con **campo en el estator** y **armadura en el rotor**; su salida trifásica se rectifica (rectificador también en el eje) y alimenta el campo principal. Se controla $`I_{F}`$ principal ajustando la corriente de campo de la excitatriz. Sin contacto mecánico → menos mantenimiento.
  3. **Excitador piloto:** pequeño generador de imanes permanentes en el eje que alimenta el campo de la excitatriz → el generador no necesita potencia eléctrica externa.

---

## 2. Velocidad de rotación

```math
\begin{aligned}
& n_{s} = 120 \cdot f_{e} / P\quad (n_{s}\text{ en } \mathrm{r/min}, f_{e}\text{ en Hz}, P = n^{\circ}\text{ de polos}) \\
& \omega _{m} = 2\pi  \cdot n_{s} / 60\quad (\mathrm{rad/s})
\end{aligned}
```

- La frecuencia eléctrica está **atada** a la velocidad mecánica: por eso el motor primario debe mantener **velocidad constante** sin importar la carga.
- Ejemplos: 2 polos, 60 Hz → 3600 r/min. 4 polos, 50 Hz → 1500 r/min. 4 polos, 60 Hz → 1800 r/min.

---

## 3. Voltaje interno generado $`E_{A}`$

```math
\begin{aligned}
& E_{A} = K \cdot \varphi  \cdot \omega
\end{aligned}
```

- $`K`$ depende de la construcción. $`\varphi`$ depende de la corriente de campo $`I_{F}`$.
- Gráfico $`E_{A}`$ vs $`I_{F}`$ = **curva de magnetización / característica de circuito abierto (OCC)**: lineal al inicio (línea de entrehierro) y luego se **satura**.
- Con $`\omega`$ constante: **$`E_{A} \propto \varphi  \propto I_{F}`$** (en la zona lineal). Subir $`I_{F}`$ sube $`E_{A}`$.
- **Cambio de frecuencia:** el flujo máximo está limitado. Un generador de 60 Hz operado a 50 Hz debe **reducir su voltaje a 50/60 = 83,3 %** (y al revés para 50 → 60 Hz).

---

## 4. Circuito equivalente por fase

### 4.1 Origen de $`X_{S}`$

$`V_{\varphi }`$ (voltaje en terminales de la fase) es distinto de $`E_{A}`$ cuando circula corriente por la armadura, por:

1. **Reacción de armadura:** la corriente del estator crea su propio campo $`B_{S}`$ que distorsiona el del rotor. Se modela como $`E_{\mathrm{estat}} = -j X\cdot I_{A}`$.
2. **Autoinductancia** de las bobinas del estator, $`X_{A}`$.
3. **Resistencia** de las bobinas, $`R_{A}`$.

Se combinan reacción de armadura y autoinductancia en la **reactancia síncrona**:

```math
\begin{aligned}
& X_{S} = X + X_{A} \\
& V_{\varphi } = E_{A} - R_{A}\cdot I_{A} - j X_{S}\cdot I_{A}\quad \Leftrightarrow\quad E_{A} = V_{\varphi } + R_{A}\cdot I_{A} + j X_{S}\cdot I_{A}
\end{aligned}
```

- Observación práctica: normalmente $`X_{S} \gg R_{A}`$, por lo que $`R_{A}`$ se desprecia en análisis **cualitativos**; para resultados **numéricos** se incluye.
- **Circuito por fase:** fuente $`E_{A}`$ en serie con $`R_{A}`$ y $`j X_{S}`$, que alimenta la carga a $`V_{\varphi }`$. El circuito de campo ($`R_{F}`$, $`L_{F}`$, fuente CC) es independiente y solo fija $`E_{A}`$.

![Circuito equivalente por fase del generador síncrono](img/circuito_equivalente.svg)

### 4.2 Conexión del estator (¡error clásico!)

| | **Y (estrella)** | **Δ (delta)** |
|---|---|---|
| Voltaje | $`V_{T} = \sqrt{3} \cdot V_{\varphi }`$ | $`V_{T} = V_{\varphi }`$ |
| Corriente | $`I_{L} = I_{A}`$ | $`I_{L} = \sqrt{3} \cdot I_{A}`$ |

$`V_{T}`$ = voltaje de línea en terminales; $`V_{\varphi }`$, $`I_{A}`$ = voltaje y corriente **de fase** del generador.
**Carga en Δ conectada a generador en Y:** convertir la carga a su equivalente en Y: $`Z_{Y} = Z_{\Delta } / 3`$ antes de resolver el circuito por fase.

---

## 5. Diagrama fasorial

Se toma $`V_{\varphi }`$ como referencia ($`\angle 0^{\circ}`$). Se parte de $`V_{\varphi }`$, se suma $`R_{A}\cdot I_{A}`$ (en fase con $`I_{A}`$) y luego $`j X_{S}\cdot I_{A}`$ (adelantado 90° respecto de $`I_{A}`$); el resultado es $`E_{A}`$.

- **Ángulo de par (interno) $`\delta`$:** ángulo entre $`E_{A}`$ y $`V_{\varphi }`$. Es proporcional a la potencia entregada.
- **Ángulo $`\theta`$:** ángulo entre $`V_{\varphi }`$ e $`I_{A}`$ (ángulo del factor de potencia).
- **Ángulo $`\gamma`$:** ángulo entre $`E_{A}`$ e $`I_{A}`$ ($`\gamma  = \theta  + \delta`$ para carga en atraso).

**Animación:** $`V_{\varphi }`$ y $`E_{A}`$ giran a la misma velocidad angular; el ángulo de par $`\delta`$ entre ellos se mantiene fijo (eso es "síncrono"). A la derecha, la proyección de cada fasor es la señal senoidal en el tiempo.

![Animación: fasores girando y su proyección senoidal](img/animacion_fasores.svg)

| Carga | $`I_{A}`$ respecto de $`V_{\varphi }`$ | $`E_{A}`$ necesario (mismo $`V_{\varphi }`$, mismo $`\vert I_{A}\vert`$) | Si $`I_{F}`$ queda fija, el voltaje terminal… |
|---|---|---|---|
| **FP en atraso** (inductiva) | atrasada | **mayor** | **baja** bastante |
| **FP unitario** (resistiva) | en fase | intermedio | baja un poco |
| **FP en adelanto** (capacitiva) | adelantada | **menor** | **sube** |

Consecuencia: para mantener el mismo $`V_{T}`$, una carga **en atraso** exige **más $`I_{F}`$** que una carga en adelanto.

![Diagramas fasoriales para FP en atraso, unitario y en adelanto](img/fasorial_fp.svg)

---

## 6. Potencia, pérdidas, eficiencia y par

### 6.1 Potencias de salida (trifásicas)

```math
\begin{aligned}
& P_{\mathrm{sal}} = 3\cdot V_{\varphi }\cdot I_{A}\cdot \cos \theta  = \sqrt{3}\cdot V_{L}\cdot I_{L}\cdot \cos \theta \\
& Q_{\mathrm{sal}} = 3\cdot V_{\varphi }\cdot I_{A}\cdot \operatorname{sen} \theta  = \sqrt{3}\cdot V_{L}\cdot I_{L}\cdot \operatorname{sen} \theta \\
& S\quad = 3\cdot V_{\varphi }\cdot I_{A}\quad = \sqrt{3}\cdot V_{L}\cdot I_{L}
\end{aligned}
```

### 6.2 Flujo de potencia (de eje a salida)

```
P_entr (eje) = τ_ap · ω_m
      │  − pérdidas mecánicas (fricción y ventilación)
      │  − pérdidas en el núcleo
      ▼
P_conv = τ_ind · ω_m = 3·E_A·I_A·cosγ
      │  − pérdidas eléctricas en el cobre: P_Cu = 3·I_A²·R_A
      ▼
P_sal = 3·V_φ·I_A·cosθ
```

```math
\begin{aligned}
& P_{\mathrm{entr}} = P_{\mathrm{sal}} + 3\cdot I_{A}^{2}\cdot R_{A} + P_{\text{núcleo}} + P_{\text{fricción}}/\text{vent}. (+\text{ dispersas},\text{ si las dan}) \\
& \eta  = P_{\mathrm{sal}} / P_{\mathrm{entr}} \times 100 \% \\
& \tau _{\mathrm{ap}} = P_{\mathrm{entr}} / \omega _{m}\quad (\text{par que debe aplicar el motor primario en el eje}) \\
& \tau _{\mathrm{ind}} = P_{\mathrm{conv}} / \omega _{m}
\end{aligned}
```

- Las pérdidas del circuito de campo $`I_{F}^{2}\cdot R_{F}`$ se incluyen **solo si el enunciado las pide/da**. En los problemas del curso, normalmente se desprecian.
- Las pérdidas mecánicas y de núcleo suelen darse **a la frecuencia nominal** (p. ej. 60 Hz); si la máquina opera a otra frecuencia, el enunciado dirá cómo ajustarlas.

### 6.3 Potencia con $`R_{A}`$ despreciable

```math
\begin{aligned}
& P = 3\cdot V_{\varphi }\cdot E_{A}\cdot \operatorname{sen} \delta  / X_{S}\quad \tau _{\mathrm{ind}} = 3\cdot V_{\varphi }\cdot E_{A}\cdot \operatorname{sen} \delta  / (\omega _{m}\cdot X_{S}) \\
& P_{\text{máx}} = 3\cdot V_{\varphi }\cdot E_{A} / X_{S}\quad (\delta  = 90^{\circ})\quad \leftarrow \text{ límite de estabilidad estática}
\end{aligned}
```

- Con $`V_{\varphi }`$ constante: $`P \propto I_{A}\cdot \cos \theta  \propto E_{A}\cdot \operatorname{sen} \delta`$ y $`Q \propto I_{A}\cdot \operatorname{sen} \theta`$. Útil para dibujar fasoriales cuando cambia la carga. La fórmula de $`Q`$ en función de $`\delta`$ está en la sección 10.1.
- **Efecto de la excitación:** $`P_{\text{máx}}`$ es proporcional a $`E_{A}`$. Con la misma $`P`$, más $`I_{F}`$ significa menor $`\delta`$ y más margen de estabilidad.
- En máquinas reales, $`\delta`$ a plena carga es típicamente **20°–30°**, por lo que la reserva de potencia/par instantáneo máximo es al menos el doble de la nominal.

---

## 7. Determinación de parámetros (ensayos)

Hay que hallar: relación $`I_{F}`$–$`E_{A}`$, $`X_{S}`$ y $`R_{A}`$.

### 7.1 Ensayo de circuito abierto (OCC)

- Rotor a **velocidad nominal**, terminales abiertos, subir $`I_{F}`$ desde 0 y medir $`V_{T}`$.
- Con $`I_{A} = 0`$: $`E_{A} = V_{\varphi }`$. Si la máquina es Y: **$`E_{A} = V_{T,\mathrm{oc}} / \sqrt{3}`$**.
- Entrega la curva $`E_{A}(I_{F})`$.

### 7.2 Ensayo de cortocircuito (SCC)

- Terminales en cortocircuito, subir $`I_{F}`$ y medir $`I_{A}`$ (= $`I_{L}`$ en Y).
- Resulta una **recta**: con $`V_{\varphi } = 0`$ el campo neto es muy pequeño, la máquina no se satura ($`B_{S}`$ casi cancela $`B_{R}`$).
- Con los terminales en corto, $`I_{A} = E_{A} / (R_{A} + j X_{S})`$ → $`\vert I_{A}\vert = E_{A} / \sqrt{R_{A}^{2} + X_{S}^{2}}`$.

### 7.3 Reactancia síncrona

![Ensayos OCC y SCC para calcular X_S](img/occ_scc.svg)

Para **una misma corriente de campo** $`I_{F}`$:

```math
\begin{aligned}
& Z_{S} = E_{A}(\mathrm{OCC}) / I_{A}(\mathrm{SCC}) = \sqrt{R_{A}^{2} + X_{S}^{2}} \\
& X_{S} = \sqrt{Z_{S}^{2} - R_{A}^{2}} \approx\quad E_{A}(\mathrm{OCC}) / I_{A}(\mathrm{SCC})\quad (\text{si } R_{A} \ll X_{S})
\end{aligned}
```

- **Es aproximada** porque $`E_{A}`$ viene de la OCC (puede estar saturada) e $`I_{A}`$ de la SCC (no saturada).
- **Exacta en la zona lineal** (línea de entrehierro) → $`X_{S}`$ **no saturada**. A mayor $`I_{F}`$ (saturación) $`X_{S}`$ disminuye.
- Usar el $`X_{S}`$ calculado a la $`I_{F}`$ más cercana a las condiciones de carga del problema (en general, la corriente de campo para la cual $`I_{A,\mathrm{sc}}`$ es la nominal → $`X_{S}`$ saturada).

### 7.4 Resistencia del devanado (prueba DC)

Se aplica $`V_{\mathrm{DC}}`$ entre dos terminales con la máquina detenida y se mide $`I_{\mathrm{DC}}`$ (la reactancia es 0 en CC).

```math
\begin{aligned}
& Y : R_{A} = V_{\mathrm{DC}} / (2\cdot I_{\mathrm{DC}})\quad (\text{la corriente pasa por dos fases en serie}) \\
& \Delta  : R_{A} = (3/2)\cdot V_{\mathrm{DC}} / I_{\mathrm{DC}}\quad (R_{\mathrm{medida}} = R_{\varphi } \parallel 2R_{\varphi } = 2R_{\varphi }/3)
\end{aligned}
```

La resistencia en CA es algo mayor (efecto pelicular), pero esta aproximación es la usada en el curso.

### 7.5 Relación de cortocircuito (SCR)

```math
\begin{aligned}
& \mathrm{SCR} = I_{F} (\text{para } V_{\mathrm{nom}}\text{ en vacío}) / I_{F} (\text{para } I_{\mathrm{nom}}\text{ en cortocircuito}) = 1 / X_{S,\mathrm{pu}} (\text{saturada})
\end{aligned}
```

No agrega información nueva respecto de $`X_{S}`$ saturada, pero se usa en la industria.

---

## 8. Sistema por unidad (p.u.)

Con bases trifásicas $`S_{\mathrm{base}}`$ y $`V_{\mathrm{base},L}`$ (tensión de línea):

```math
\begin{aligned}
& I_{\mathrm{base}} = S_{\mathrm{base}} / (\sqrt{3}\cdot V_{\mathrm{base},L}) \\
& Z_{\mathrm{base}} = V_{\mathrm{base},L}^{2} / S_{\mathrm{base}}\quad (= 3\cdot V_{\mathrm{base},\varphi }^{2} / S_{\mathrm{base}}) \\
& X_{S,\mathrm{pu}} = X_{S} / Z_{\mathrm{base}}\quad R_{A,\mathrm{pu}} = R_{A} / Z_{\mathrm{base}}
\end{aligned}
```

- Normalmente las bases son los **valores nominales** de la placa (MVA y kV de línea).
- En p.u. el circuito equivalente es el mismo, con $`V_{\varphi }`$, $`E_{A}`$, $`I_{A}`$ en p.u. (y $`V_{\mathrm{base},\varphi } = 1{,}0 p.u.`$ a tensión nominal).
- Se convierte de vuelta: $`X_{\mathrm{real}} = X_{\mathrm{pu}} \cdot Z_{\mathrm{base}}`$.

---

## 9. Generador que opera solo (aislado)

Se supone velocidad constante y $`I_{F}`$ constante (flujo constante) salvo que se indique.

### 9.1 Efecto de la carga con $`I_{F}`$ constante

$`E_{A}`$ es **constante**; lo que cambia es $`V_{\varphi }`$:

- Carga **en atraso** (+Q inductiva): $`V_{\varphi }`$ y $`V_{T}`$ **caen significativamente**.
- Carga a **FP unitario**: $`V_{\varphi }`$ cae ligeramente.
- Carga **en adelanto** (−Q capacitiva): $`V_{\varphi }`$ y $`V_{T}`$ **suben**.
- **Rechazo de carga** (se desconecta la carga): $`I_{A} \to 0`$ ⇒ $`V_{\varphi } = E_{A}`$. Con $`I_{F}`$ fija el voltaje terminal sube hasta $`E_{A}`$.

### 9.2 Regulación de voltaje

```math
\begin{aligned}
& \mathrm{VR} = (V_{\mathrm{sc}} - V_{\mathrm{pc}}) / V_{\mathrm{pc}} \times 100 \%\quad (V_{\mathrm{sc}} = E_{A},\text{ voltaje } \sin \text{ carga a la misma } I_{F})
\end{aligned}
```

- Atraso → VR positiva y grande. FP unitario → VR positiva pequeña. Adelanto → VR puede ser **negativa**.

### 9.3 Control del voltaje terminal

Se corrige variando el **flujo**, es decir, $`I_{F}`$ (ya que $`f`$ debe permanecer constante):

$`↓R_{F} \to ↑I_{F} \to ↑\varphi  \to ↑E_{A} \to ↑V_{\varphi } y V_{T}`$   (y al revés para bajar el voltaje).

Procedimiento para hallar la $`I_{F}`$ requerida con carga: calcular $`E_{A} = V_{\varphi } + R_{A}\cdot I_{A} + j X_{S}\cdot I_{A}`$ y leer $`I_{F}`$ en la OCC (a la velocidad y frecuencia nominales).

---

## 10. Generador en barra infinita y diagrama PQ

En esta sección $`R_{A} \approx 0`$ y las potencias son **trifásicas** (factor 3). Las láminas de la Clase 20 usan otros símbolos para lo mismo: $`E_{g} = E_{A}`$, $`V = V_{\varphi }`$, $`I = I_{A}`$, $`\varphi  = \theta`$; además escriben las potencias **por fase** (sin el 3).

### 10.1 P y Q a partir del diagrama fasorial

Con $`V_{\varphi }`$ como referencia, $`E_{A} = V_{\varphi } + j X_{S}\cdot I_{A}`$ tiene dos proyecciones:

```math
\begin{aligned}
& E_{A}\cdot \operatorname{sen} \delta  = X_{S}\cdot I_{A}\cdot \cos \theta \\
& E_{A}\cdot \cos \delta  = V_{\varphi } + X_{S}\cdot I_{A}\cdot \operatorname{sen} \theta
\end{aligned}
```

Al despejar $`I_{A}\cdot \cos \theta`$ e $`I_{A}\cdot \operatorname{sen} \theta`$ y multiplicar por $`3V_{\varphi }`$:

```math
\begin{aligned}
& P = \frac{3\cdot V_{\varphi }\cdot E_{A}}{X_{S}}\cdot \operatorname{sen} \delta \\
& Q = \frac{3\cdot V_{\varphi }\cdot (E_{A}\cdot \cos \delta  - V_{\varphi })}{X_{S}}
\end{aligned}
```

- **Sobreexcitado:** $`E_{A}\cdot \cos \delta  > V_{\varphi }`$ → $`Q > 0`$, **entrega** reactivos ($`I_{A}`$ en atraso).
- **Subexcitado:** $`E_{A}\cdot \cos \delta  < V_{\varphi }`$ → $`Q < 0`$, **absorbe** reactivos ($`I_{A}`$ en adelanto).
- Si $`E_{A}\cdot \cos \delta  = V_{\varphi }`$ → $`Q = 0`$ y FP unitario. Ojo: se compara $`E_{A}\cdot \cos \delta`$, no $`E_{A}`$.

### 10.2 Del fasorial al diagrama PQ

Se multiplican los tres lados del triángulo de voltajes por $`3V_{\varphi }/X_{S}`$:

| Lado del fasorial [V] | Lado en el diagrama PQ [kVA] |
|---|---|
| $`V_{\varphi }`$ | $`3V_{\varphi }^{2}/X_{S}`$ |
| $`E_{A}`$ | $`3V_{\varphi }E_{A}/X_{S}`$ |
| $`X_{S}I_{A}`$ | $`3V_{\varphi }I_{A} = S`$ |

![Del diagrama fasorial al diagrama PQ](img/diagrama_pq.svg)

- El origen de los ejes PQ queda en la punta de $`V_{\varphi }`$. El vértice del triángulo, donde se mide $`\delta`$, queda en $`P = 0`$, $`Q = -3V_{\varphi }^{2}/X_{S}`$.
- La punta de $`E_{A}`$ es el **punto de operación** $`(P, Q)`$. El ángulo $`\theta`$ se ve entre $`S`$ y el eje $`P`$.

### 10.3 Los cuatro cuadrantes

Con $`P`$ y $`Q`$ positivas cuando la máquina las **entrega**:

| | $`Q < 0`$ (absorbe) | $`Q > 0`$ (entrega) |
|---|---|---|
| $`P > 0`$, $`\delta  > 0`$ | Generador subexcitado | Generador sobreexcitado |
| $`P < 0`$, $`\delta  < 0`$ | Motor subexcitado (inductivo) | Motor sobreexcitado (capacitivo) |

![Los cuatro cuadrantes del diagrama PQ](img/cuadrantes_pq.svg)

En los motores la corriente **entra** a la máquina: $`V_{\varphi } = E_{A} + j X_{S}\cdot I_{A}`$.

### 10.4 Barra infinita: qué se controla y con qué

Una barra infinita es una red tan grande que **$`V_{\varphi }`$ y $`\omega`$ son constantes**, haga lo que haga el generador. Solo quedan dos mandos:

| Mando | Cambia | Controla |
|---|---|---|
| Par del motor primario | $`P_{\mathrm{mec}}`$ | **$`P`$** |
| Corriente de campo $`I_{F}`$ | $`E_{A}`$ | **$`Q`$** |

Diferencia con el generador aislado (sección 9): ahí $`I_{F}`$ ajusta el **voltaje**; en barra infinita el voltaje no cambia y $`I_{F}`$ ajusta los **reactivos**.

### 10.5 Caso I: P constante, $`E_{A}`$ variable

Se mueve solo $`I_{F}`$. Como $`P`$, $`V_{\varphi }`$ y $`X_{S}`$ son constantes, **$`E_{A}\cdot \operatorname{sen} \delta`$ es constante**: el punto recorre una **recta horizontal** en el diagrama PQ.

- Más $`I_{F}`$ → sube $`E_{A}`$, baja $`\delta`$, sube $`Q`$: más lejos del límite de estabilidad.
- Con $`Q = 0`$ la corriente $`I_{A}`$ es **mínima**, porque $`I_{A} = \sqrt{P^{2}+Q^{2}}/(3V_{\varphi })`$.
- $`E_{A}`$ no puede bajar de $`E_{A,\text{mín}} = P\cdot X_{S}/(3V_{\varphi })`$: ahí $`\delta  = 90^{\circ}`$ y se pierde el sincronismo. Tampoco puede superar su valor máximo (límite de campo).

### 10.6 Caso II: $`E_{A}`$ constante, P variable

Se mueve solo el par, $`\tau  = P/\omega _{m}`$. El punto recorre una **circunferencia** de radio $`3V_{\varphi }E_{A}/X_{S}`$ centrada en $`Q = -3V_{\varphi }^{2}/X_{S}`$.

- Más $`P`$ → sube $`\delta`$ y **$`Q`$ baja sin que nadie la controle**. El FP también cambia.
- Con $`\delta`$ pequeño, $`\cos \delta  \approx 1`$ y $`Q \approx 3V_{\varphi }(E_{A} - V_{\varphi })/X_{S} \approx`$ constante.
- El máximo es $`P_{\text{máx}} = 3V_{\varphi }E_{A}/X_{S}`$ en $`\delta  = 90^{\circ}`$.

![Casos I y II de un generador en barra infinita](img/barra_infinita_casos.svg)

Los puntos 1, 2 y 3 de la figura se calculan en el Ejemplo 5, y los del Caso II en el Ejemplo 6.

---

## 11. Valores nominales y curva de capacidad

### 11.1 Valores de placa

Voltaje, frecuencia, velocidad, **potencia aparente (kVA/MVA)**, **factor de potencia**, corriente de campo, factor de servicio.

- La máquina se especifica en **kVA y no en kW** porque el calentamiento de la armadura es $`3\cdot I_{A}^{2}\cdot R_{A}`$, **independiente del ángulo del factor de potencia**.
- $`S_{\mathrm{nom}} = 3\cdot V_{\varphi ,\mathrm{nom}}\cdot I_{A,\text{máx}} = \sqrt{3}\cdot V_{L,\mathrm{nom}}\cdot I_{L,\text{máx}}`$.
- Dos límites térmicos:
  - **Armadura:** $`\vert I_{A}\vert \le I_{A,\mathrm{nom}}`$  → límite de kVA.
  - **Campo:** $`I_{F} \le I_{F,\text{máx}}`$ → $`E_{A} \le E_{A,\text{máx}}`$ (pérdidas $`I_{F}^{2}\cdot R_{F}`$). Esto fija el **FP nominal** (el generador puede operar con FP más atrasado pero entregando menos kVA).
- El eje es mecánicamente mucho más fuerte que el límite térmico en régimen permanente. Un generador puede entregar breve y temporalmente mucho más que su nominal (incluso hasta 300 %), pero la sobrecarga prolongada quema el aislamiento (clases A, B, F, H; regla empírica: +10 °C reduce a la mitad la vida útil).
- **Factor de servicio** = potencia máxima real / potencia nominal (p. ej. 1,15 → puede operar al 115 % indefinidamente).

### 11.2 Límites de operación y curva de capacidad

Es el diagrama PQ de la sección 10.2 ($`V_{\varphi }`$ constante en su valor nominal) con los límites de la máquina dibujados encima. **$`P`$ va en el eje vertical y $`Q`$ en el horizontal**, como en la Clase 20.

| Límite | Figura en el plano P–Q | Fórmula |
|---|---|---|
| **Corriente de armadura** ($`\vert I_{A}\vert \le I_{A,\mathrm{nom}}`$) | Círculo con centro en el origen | Radio $`S = 3\cdot V_{\varphi }\cdot I_{A,\mathrm{nom}}`$ |
| **Corriente de campo** ($`E_{A} \le E_{A,\text{máx}}`$) | Círculo con centro en $`Q = -3\cdot V_{\varphi }^{2}/X_{S}`$ | Radio $`3\cdot E_{A,\text{máx}}\cdot V_{\varphi } / X_{S}`$ |
| **Potencia del motor primario** (par máximo) | Recta horizontal | $`P_{\text{máx},\mathrm{sal}} \approx P_{\text{máx},\mathrm{entr}} - P_{\mathrm{mec}} - P_{\text{núcleo}}`$ |
| **Estabilidad** | Recta por el vértice, con ángulo $`\delta`$ respecto del eje $`Q`$ | Teórico $`\delta  = 90^{\circ}`$; práctico $`\delta  < 75^{\circ}`$, menor con polos salientes |

![Curva de capacidad del Ejemplo 4-8: límites de armadura, campo y motor primario](img/curva_capacidad.svg)

- Punto de operación seguro: **dentro de todos los límites a la vez**.
- Operación normal: $`0^{\circ} < \delta  < 40^{\circ}`$. El campo también tiene un mínimo, $`E_{A,\text{mín}}`$, que evita acercarse a la pérdida de sincronismo.
- Qué protege cada límite: inducido → calentamiento del **estator**; campo → calentamiento del **rotor**; motor primario → par disponible en el eje.
- Con $`P`$ fijo: $`Q_{\text{máx}}`$ se lee donde la recta $`P =\text{ cte}`$ corta el límite más restrictivo (a bajo $`P`$ y mucha reactiva, suele mandar el campo; con mucho $`P`$, la armadura o el motor primario).
- Con $`P = 0`$: $`Q_{\text{máx}} = 3\cdot E_{A,\text{máx}}\cdot V_{\varphi }/X_{S} - 3\cdot V_{\varphi }^{2}/X_{S}`$.

---

## 12. Receta paso a paso para problemas tipo PEP

**A. Datos de partida**
1. Identificar conexión del estator (Y o Δ) y pasar todo a **valores por fase** ($`V_{\varphi }`$, $`I_{A}`$).
2. Calcular $`\omega _{m} = 2\pi \cdot (120 f/P)/60`$.
3. Si la carga está en Δ y el generador en Y (o al revés), convertir la carga: $`Z_{Y} = Z_{\Delta }/3`$.

**B. Dado $`E_{A}`$ y carga → hallar $`V_{\varphi }`$, $`I_{A}`$ (tipo problema 1 de la PEP3 2026-1)**
1. $`I_{A} = E_{A} / (R_{A} + j X_{S} + Z_{\mathrm{carga},Y})`$.
2. $`V_{\varphi } = I_{A} \cdot Z_{\mathrm{carga},Y}`$. $`V_{T} = \sqrt{3}\cdot V_{\varphi }`$ (Y).
3. Fasorial: $`V_{\varphi }`$ como referencia, $`R_{A}\cdot I_{A}`$ en fase con $`I_{A}`$, $`j X_{S}\cdot I_{A}`$ a +90° de $`I_{A}`$, $`E_{A}`$ es la suma.

**C. Dado $`V_{\varphi }`$, $`I_{A}`$ y FP → hallar $`E_{A}`$, $`\delta`$, $`I_{F}`$**
1. $`\theta  = \pm \arccos (\mathrm{FP})`$ (+ atraso, − adelanto) → $`I_{A} = \vert I_{A}\vert \angle (-\theta )`$.
2. $`E_{A} = V_{\varphi } + R_{A}\cdot I_{A} + j X_{S}\cdot I_{A}`$ → módulo y ángulo $`\delta`$.
3. $`I_{F}`$ desde la OCC con $`E_{A}`$ (recordar $`V_{T,\mathrm{oc}} = \sqrt{3}\cdot E_{A}`$ en Y).

**D. Potencia y eficiencia**
1. $`P_{\mathrm{sal}} = 3\cdot V_{\varphi }\cdot I_{A}\cdot \cos \theta`$.
2. $`P_{\mathrm{Cu}} = 3\cdot I_{A}^{2}\cdot R_{A}`$; $`P_{\mathrm{entr}} = P_{\mathrm{sal}} + P_{\mathrm{Cu}} + P_{\text{núcleo}} + P_{\mathrm{mec}}`$.
3. $`\eta  = P_{\mathrm{sal}}/P_{\mathrm{entr}}`$; $`\tau _{\mathrm{ap}} = P_{\mathrm{entr}}/\omega _{m}`$.

**E. Parámetros a partir de ensayos (tipo problema 2 de la PEP3 2026-1)**
1. Elegir $`I_{F}`$ y leer $`V_{T,\mathrm{oc}}`$ (OCC) e $`I_{\mathrm{sc}}`$ (SCC) **a esa misma $`I_{F}`$**.
2. $`E_{A} = V_{T,\mathrm{oc}}/\sqrt{3}`$ (Y) → $`Z_{S} = E_{A} / I_{\mathrm{sc}}`$ → $`X_{S} = \sqrt{Z_{S}^{2} - R_{A}^{2}}`$.
3. Pasar a p.u.: $`Z_{\mathrm{base}} = V_{L,\mathrm{nom}}^{2} / S_{\mathrm{nom}}`$; $`X_{S,\mathrm{pu}} = X_{S}/Z_{\mathrm{base}}`$; $`R_{A,\mathrm{pu}} = R_{A}/Z_{\mathrm{base}}`$.
4. Corriente nominal: $`I_{\mathrm{nom}} = S_{\mathrm{nom}} / (\sqrt{3}\cdot V_{L,\mathrm{nom}})`$; con FP dado, $`I_{A} = I_{\mathrm{nom}} \angle \mp \arccos (\mathrm{FP})`$.
5. Circuito en p.u.: $`E_{A,\mathrm{pu}} = V_{\mathrm{pu}} + (R_{A,\mathrm{pu}} + j X_{S,\mathrm{pu}})\cdot I_{\mathrm{pu}}`$ con $`V_{\mathrm{pu}} = 1\angle 0^{\circ}`$, $`I_{\mathrm{pu}} = 1\angle -\arccos (\mathrm{FP})`$ a plena carga.

**F. Generador en barra infinita ($`R_{A} \approx 0`$)**
1. Calcular $`V_{\varphi }`$, el vértice $`-3V_{\varphi }^{2}/X_{S}`$ y ver qué queda fijo.
2. **Cambia $`I_{F}`$ (Caso I):** $`P`$ fija → $`\operatorname{sen} \delta _{2} = \operatorname{sen} \delta _{1}\cdot E_{A1}/E_{A2}`$.
3. **Cambia el par (Caso II):** $`E_{A}`$ fijo → $`\operatorname{sen} \delta _{2} = \operatorname{sen} \delta _{1}\cdot P_{2}/P_{1}`$.
4. Con el nuevo $`\delta`$: $`Q = 3V_{\varphi }(E_{A}\cdot \cos \delta  - V_{\varphi })/X_{S}`$. Luego $`S`$, $`I_{A} = S/(3V_{\varphi })`$ y FP $`= P/S`$.

**G. ¿Puede operar en un punto (P, Q)?**
1. Inducido: $`\sqrt{P^{2}+Q^{2}} \le S_{\mathrm{nom}}`$.
2. Motor primario: $`P \le P_{\text{máx},\mathrm{sal}}`$ (restar pérdidas mecánicas y de núcleo).
3. Campo: $`\sqrt{P^{2} + (Q + 3V_{\varphi }^{2}/X_{S})^{2}} \le 3V_{\varphi }E_{A,\text{máx}}/X_{S}`$, con $`E_{A,\text{máx}}`$ del punto nominal.
4. $`Q_{\text{máx}}`$ con $`P`$ dado: $`\sqrt{(3V_{\varphi }E_{A,\text{máx}}/X_{S})^{2} - P^{2}} - 3V_{\varphi }^{2}/X_{S}`$, y comprobar que el inducido no limite antes.

**Errores comunes**
- Mezclar valores de **línea** y de **fase** (olvidar $`\sqrt{3}`$) y confundir Y con Δ.
- Usar $`V_{T}`$ de línea en vez de $`V_{\varphi }`$ al calcular $`E_{A}`$.
- Olvidar convertir la carga en Δ a Y ($`/3`$).
- Leer la OCC con $`V_{T}`$ de línea sin dividir por $`\sqrt{3}`$ (en Y).
- Calcular $`X_{S}`$ con $`E_{A}`$ e $`I_{\mathrm{sc}}`$ de **distinta** $`I_{F}`$.
- Olvidar que la **eficiencia** usa $`P_{\mathrm{entr}} = P_{\mathrm{sal}} +\text{ todas las pérdidas}`$ y que $`\tau _{\mathrm{ap}}`$ usa $`P_{\mathrm{entr}}`$ (no $`P_{\mathrm{conv}}`$).
- Signo del FP: **atraso → $`I_{A}`$ retrasa a $`V_{\varphi }`$** ($`E_{A}`$ es mayor); adelanto → $`E_{A}`$ menor.
- Medir el límite de campo desde el **origen**: su centro es $`Q = -3V_{\varphi }^{2}/X_{S}`$.
- Creer que en barra infinita $`I_{F}`$ cambia el voltaje o la potencia activa: cambia $`Q`$ (y $`\delta`$).
- Olvidar el factor 3 al pasar de las potencias por fase de las láminas a las trifásicas.

---

## 13. Ejemplos resueltos

### Ejemplo 1 — Ensayos para obtener $`R_{A}`$ y $`X_{S}`$ (Chapman, Ej. 4-1)

Generador de 200 kVA, 480 V, 50 Hz, Y, $`I_{F}`$ nominal 5 A. Ensayos: $`V_{T,\mathrm{oc}} = 540\,\mathrm{V}`$ y $`I_{L,\mathrm{sc}} = 300\,\mathrm{A}`$ (a $`I_{F}`$ nominal), y $`10\,\mathrm{V} \mathrm{DC}`$ entre dos terminales con $`25\,\mathrm{A}`$.

![Ejemplo 1: circuito equivalente con los valores obtenidos](img/ejemplo1_circuito.svg)

- $`R_{A} = V_{\mathrm{DC}} / (2\cdot I_{\mathrm{DC}}) = 10/(2\cdot 25) = 0{,}2 \Omega`$.
- $`E_{A} = 540/\sqrt{3} = 311{,}8\,\mathrm{V}`$.
- $`Z_{S} = 311{,}8/300 = 1{,}039 \Omega`$ → $`X_{S} = \sqrt{1{,}039^{2} - 0{,}2^{2}} = 1{,}02 \Omega`$.
- Si se desprecia $`R_{A}`$: $`X_{S} = 311{,}8/300 = 1{,}04 \Omega`$ → el error por despreciar $`R_{A}`$ es mucho menor que el error por saturación.

### Ejemplo 2 — Generador alimentando una carga (Chapman, Ej. 4-2)

4 polos, 480 V, 60 Hz, **Δ**, $`X_{S} = 0{,}1 \Omega`$, $`R_{A} = 0{,}015 \Omega`$. Plena carga: 1200 A, FP 0,8 en atraso. Pérdidas mecánicas 40 kW, de núcleo 30 kW.

![Ejemplo 2: fasoriales a plena carga, FP 0,8 en atraso y en adelanto](img/ejemplo2_fasorial.svg)

1. $`n = 120\cdot 60/4 = 1800 \mathrm{r/min}`$.
2. Δ: $`V_{\varphi } = V_{T} = 480\,\mathrm{V}`$; $`I_{A} = 1200/\sqrt{3} = 692{,}8\,\mathrm{A}`$.
3. $`E_{A} = 480\angle 0^{\circ} + (0{,}015 + j 0{,}1)\cdot 692{,}8\angle -36{,}87^{\circ} = 532\angle 5{,}3^{\circ}\,\mathrm{V}`$ → de la OCC, $`I_{F} \approx 5{,}7\,\mathrm{A}`$ (vacío a 480 V requería 4,5 A).
4. $`P_{\mathrm{sal}} = \sqrt{3}\cdot 480\cdot 1200\cdot 0{,}8 = 798\,\mathrm{kW}`$; $`P_{\mathrm{Cu}} = 3\cdot 692{,}8^{2}\cdot 0{,}015 = 21{,}6\,\mathrm{kW}`$;
   $`P_{\mathrm{entr}} = 798 + 21{,}6 + 30 + 40 = 889{,}6\,\mathrm{kW}`$; $`\eta  = 89{,}75 \%`$.
5. Si se desconecta la carga: $`V_{T}`$ sube a $`E_{A} = 532\,\mathrm{V}`$ (con $`I_{F}`$ fija).
6. Con 1200 A y FP 0,8 **en adelanto**: $`E_{A} = 451\angle -7{,}1^{\circ}`$ → $`I_{F} \approx 4{,}1\,\mathrm{A}`$. Carga en atraso necesita **más** campo.

### Ejemplo 3 — Estilo PEP (generador en Y, carga en Δ)


13,8 kV, 50 MVA, 60 Hz, 4 polos. $`E_{A} = 9526\,\mathrm{V}`$ (por fase), $`X_{S} = 2{,}5 \Omega`$, $`R_{A} = 0{,}2 \Omega`$. Carga balanceada en Δ de $`21{,}75 + j 10{,}14 \Omega`$ por rama. Pérdidas mecánicas 1 MW y de núcleo 1,5 MW.

![Ejemplo 3: circuito por fase con la carga convertida a Y](img/ejemplo3_circuito.svg)

1. Generador en Y (9526·√3 = 16,5 kV de línea en vacío). Carga equivalente en Y: $`Z_{Y} = (21{,}75 + j 10{,}14)/3 = 7{,}25 + j 3{,}38 \Omega`$.
2. $`I_{A} = 9526 / [(0{,}2 + 7{,}25) + j(2{,}5 + 3{,}38)] = 9526 / (7{,}45 + j 5{,}88) \approx 1004\,\mathrm{A}`$.
3. $`V_{\varphi } = I_{A}\cdot \vert Z_{Y}\vert \approx 1004 \cdot 8{,}0 \approx 8{,}03\,\mathrm{kV}`$ → $`V_{T} = \sqrt{3}\cdot V_{\varphi } \approx 13{,}9\,\mathrm{kV}`$.
4. $`P_{\mathrm{sal}} = 3\cdot I_{A}^{2}\cdot R_{\mathrm{carga},Y} = 3\cdot 1004^{2}\cdot 7{,}25 \approx 21{,}9\,\mathrm{MW}`$; $`P_{\mathrm{Cu}} = 3\cdot 1004^{2}\cdot 0{,}2 \approx 0{,}60\,\mathrm{MW}`$.
5. $`P_{\mathrm{entr}} = 21{,}9 + 0{,}60 + 1{,}0 + 1{,}5 \approx 25{,}0\,\mathrm{MW}`$ → $`\eta  \approx 87{,}6 \%`$.
6. $`\omega _{m} = 2\pi \cdot 1800/60 = 188{,}5 \mathrm{rad/s}`$ → $`\tau _{\mathrm{ap}} = 25{,}0\,\mathrm{MW} / 188{,}5 \approx 133 k\mathrm{N·m}`$.
7. Fasorial: $`V_{\varphi }`$ en 0°, $`I_{A}`$ atrasada (carga inductiva), $`E_{A}`$ mayor que $`V_{\varphi }`$ y adelantada un $`\delta`$.

![Ejemplo 3: diagrama fasorial](img/ejemplo3_fasorial.svg)

### Ejemplo 4 — Curva de capacidad (Chapman, Ej. 4-8)

6 polos, 480 V, 50 Hz, Y, 50 kVA FP 0,8 atraso, $`X_{S} = 1{,}0 \Omega`$, turbina de 45 kW, pérdidas mecánicas 1,5 kW y de núcleo 1,0 kW.

**a) Límites de la curva** (figura de la sección 11.2)

- $`V_{\varphi } = 480/\sqrt{3} = 277{,}1\,\mathrm{V}`$; $`I_{A,\text{máx}} = 50\,\mathrm{kVA}/(3\cdot 277{,}1) = 60{,}1\,\mathrm{A}`$ → círculo del inducido de radio 50 kVA.
- Centro del círculo de campo: $`Q = -3\cdot 277{,}1^{2}/1{,}0 = -230{,}4\,\mathrm{kvar}`$.
- $`E_{A,\text{máx}} = 277{,}1 + j 1{,}0\cdot 60{,}1\angle -36{,}87^{\circ} = 316{,}9\angle 8{,}7^{\circ}\,\mathrm{V}`$ → radio $`3\cdot 277{,}1\cdot 316{,}9/1{,}0 = 263{,}5\,\mathrm{kVA}`$.
- Límite del motor primario: $`P_{\text{máx},\mathrm{sal}} \approx 45 - 1{,}5 - 1{,}0 = 42{,}5\,\mathrm{kW}`$.

**b) ¿56 A con FP 0,7 en atraso?**

- $`S = 3\cdot 277{,}1\cdot 56 = 46{,}6\,\mathrm{kVA}`$, $`P = 32{,}6\,\mathrm{kW}`$, $`Q = 33{,}2\,\mathrm{kvar}`$.
- Inducido: 56 A < 60,1 A, cumple. Motor primario: 32,6 kW < 42,5 kW, cumple.
- Campo: la distancia al centro es $`\sqrt{32{,}6^{2} + (33{,}2 + 230{,}4)^{2}} = 265{,}7\,\mathrm{kVA} > 263{,}5`$ → **no cumple**. No puede operar ahí.

**c) Reactivos máximos:** con $`P = 0`$, $`Q_{\text{máx}} = 263{,}5 - 230{,}4 = 33{,}1\,\mathrm{kvar}`$.

**d) Reactivos máximos con 30 kW:** $`Q_{\text{máx}} = \sqrt{263{,}5^{2} - 30^{2}} - 230{,}4 \approx 31{,}3\,\mathrm{kvar}`$ (con todos los decimales). Comprobación: $`S = \sqrt{30^{2} + 31{,}3^{2}} = 43{,}4\,\mathrm{kVA} < 50`$, así que manda el campo.

### Ejemplo 5 — Barra infinita, Caso I: se cambia la excitación

El generador del Ejemplo 1 (200 kVA, 480 V, Y, $`X_{S} = 1{,}02 \Omega`$, $`R_{A}`$ despreciable) entrega 160 kW a una barra infinita de 480 V. Se varía solo $`I_{F}`$.

- $`V_{\varphi } = 277{,}1\,\mathrm{V}`$ y $`3V_{\varphi }^{2}/X_{S} = 225{,}9\,\mathrm{kvar}`$.
- $`E_{A}\cdot \operatorname{sen} \delta  = P\cdot X_{S}/(3V_{\varphi }) = 160\,000\cdot 1{,}02/(3\cdot 277{,}1) = 196{,}3\,\mathrm{V}`$, igual en todos los puntos.
- $`E_{A}\cdot \cos \delta  = V_{\varphi } + Q\cdot X_{S}/(3V_{\varphi })`$. Por ejemplo, con $`Q = 120\,\mathrm{kvar}`$: $`277{,}1 + 147{,}2 = 424{,}4\,\mathrm{V}`$ → $`E_{A} = \sqrt{196{,}3^{2} + 424{,}4^{2}} = 467{,}6\,\mathrm{V}`$ y $`\delta  = 24{,}8^{\circ}`$.

| Punto | $`Q`$ [kvar] | $`E_{A}`$ [V] | $`\delta`$ | $`I_{A}`$ [A] | FP |
|---|---|---|---|---|---|
| 3. Sobreexcitado | 120 | 467,6 | 24,8° | 240,6 | 0,80 en atraso |
| 2. FP unitario | 0 | 339,6 | 35,3° | **192,5** (mínima) | 1,00 |
| 1. Subexcitado | −100 | 249,8 | 51,8° | 226,9 | 0,85 en adelanto |
| Límite de estabilidad | −225,9 | 196,3 | 90° | 332,9 | 0,58 en adelanto |

El último punto es solo teórico: además de perder el sincronismo, excede la corriente nominal del inducido (240,6 A).

### Ejemplo 6 — Barra infinita, Caso II: se cambia el par

El mismo generador parte de 160 kW y 120 kvar ($`E_{A} = 467{,}6\,\mathrm{V}`$). Se baja el par de la turbina hasta 80 kW **sin tocar** $`I_{F}`$.

- Radio: $`P_{\text{máx}} = 3\cdot 277{,}1\cdot 467{,}6/1{,}02 = 381{,}1\,\mathrm{kW}`$.
- $`\delta  = \arcsin (80/381{,}1) = 12{,}1^{\circ}`$ (antes 24,8°).
- $`Q = 381{,}1\cdot \cos 12{,}1^{\circ} - 225{,}9 = 146{,}7\,\mathrm{kvar}`$: **subió de 120 a 146,7 kvar** aunque nadie movió el campo.
- $`S = \sqrt{80^{2} + 146{,}7^{2}} = 167{,}1\,\mathrm{kVA}`$ → $`I_{A} = 201\,\mathrm{A}`$, FP = 0,48 en atraso.
- Si la potencia baja a 0: $`Q = 381{,}1 - 225{,}9 = 155{,}2\,\mathrm{kvar}`$. De 80 a 0 kW, $`Q`$ cambia solo 8,5 kvar: con $`\delta`$ pequeño es casi constante.

---

## 14. Preguntas de autoevaluación

1. ¿Por qué un generador de 60 Hz, 2 polos gira a 3600 r/min y qué ocurre con la frecuencia si el motor primario se frena?
2. ¿Qué tres efectos explican que $`V_{\varphi } \ne E_{A}`$? ¿Cuáles se agrupan en $`X_{S}`$?
3. Dibuje los fasoriales para FP atraso, unitario y adelanto con la misma $`\vert V_{\varphi }\vert`$ e $`\vert I_{A}\vert`$. ¿En cuál se necesita mayor $`I_{F}`$?
4. Un generador está en vacío a 13,8 kV y se le conecta una carga en atraso sin tocar $`I_{F}`$. ¿Qué pasa con $`V_{T}`$? ¿Qué hace el operador para corregirlo?
5. ¿Por qué la SCC es una recta y la OCC no? ¿Por qué $`X_{S}`$ calculado es solo aproximado?
6. ¿Por qué los generadores se especifican en kVA y no en kW?
7. ¿Qué límite aparece en la curva de capacidad cuando el generador entrega mucha potencia reactiva inductiva? ¿Y cuando entrega mucha potencia activa?
8. Un generador de 60 Hz, 480 V se llevará a operar a 50 Hz. ¿A qué voltaje máximo puede operar?
9. Un generador en barra infinita aumenta su corriente de campo sin tocar la turbina. ¿Qué pasa con $`E_{A}`$, $`\delta`$, $`P`$ y $`Q`$? ¿Cómo se mueve el punto en el diagrama PQ?
10. ¿Qué cambia al mover $`I_{F}`$ en un generador aislado y qué cambia en uno conectado a barra infinita?
11. ¿Por qué un generador muy subexcitado está más cerca de perder el sincronismo?
12. Con $`P`$ constante, ¿para qué factor de potencia es mínima la corriente del inducido? Justifique con el diagrama PQ.
13. Dibuje la curva de capacidad con sus límites e indique qué parte de la máquina protege cada uno.
14. El generador del Ejemplo 5 entrega 120 kW con $`E_{A} = 400\,\mathrm{V}`$. Calcule $`\delta`$, $`Q`$, $`I_{A}`$ y el FP. ¿Está sobreexcitado o subexcitado?
15. ¿Puede el generador del Ejemplo 4 entregar 40 kW con FP 0,9 en atraso? Revise los tres límites.

<details>
<summary>Respuestas de los ejercicios 14 y 15</summary>

**14.** $`P_{\text{máx}} = 326{,}0\,\mathrm{kW}`$ → $`\delta  = 21{,}6^{\circ}`$; $`Q = 77{,}3\,\mathrm{kvar}`$ (sobreexcitado); $`I_{A} = 171{,}7\,\mathrm{A}`$; FP = 0,84 en atraso.

**15.** $`S = 40/0{,}9 = 44{,}4\,\mathrm{kVA} < 50`$; $`P = 40\,\mathrm{kW} < 42{,}5`$; $`Q = 19{,}4\,\mathrm{kvar}`$ y $`\sqrt{40^{2} + (19{,}4 + 230{,}4)^{2}} = 253{,}0\,\mathrm{kVA} < 263{,}5`$. Cumple los tres límites: **sí puede**.

</details>

---

## Referencias

- Chapman, S. *Máquinas Eléctricas*, 5ª ed. (español), Cap. 4: 4.1–4.8 (pp. 147–173) y 4.11 (pp. 191–198). Ejemplos 4-1, 4-2, 4-8.
- Chapman, S. *Electric Machinery Fundamentals*, 4ª ed. (inglés), cap. *Synchronous Generators*.
- Clases 17 a 20, "Generador síncrono I–IV". La sección 10 y los Ejemplos 5 y 6 siguen la Clase 20 (diagrama PQ y barra infinita).
- Problemas tipo: PEP3 2026-1 (problemas 1 y 2).
