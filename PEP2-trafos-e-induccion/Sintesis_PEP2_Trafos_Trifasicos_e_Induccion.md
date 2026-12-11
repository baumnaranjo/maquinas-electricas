# Síntesis PEP2 — Transformadores trifásicos y máquina de inducción

**Máquinas Eléctricas – Conversión de Energía Eléctrica**
Fuente principal: Chapman, *Máquinas Eléctricas* (5ª ed. en español): **Cap. 2** (sistema por unidad, 2.6, pp. 72–77; transformadores trifásicos, 2.10, pp. 90–98) y **Cap. 6** (motores de inducción, 6.1–6.5, pp. 231–259; determinación de parámetros, 6.11, pp. 282–289). Apoyo: clases 10 a 17.

> **Convención de este documento:** análisis **por fase** con sistemas trifásicos **balanceados**. Se supone conocido el transformador monofásico (circuito equivalente, regulación, eficiencia).

---

## 0. Qué entra y qué no entra en la PEP2

| Entra | No entra (en esta síntesis) |
|---|---|
| Conexiones Y–Y, Δ–Δ, Y–Δ, Δ–Y, relaciones de tensión y corriente | Autotransformador |
| Designación normalizada (Yd1, Dy1…) y regla del reloj | Transformación trifásica con dos transformadores (V–V, Scott) |
| Condiciones para operar en paralelo | Transformadores para instrumentos |
| Sistema por unidad trifásico y regulación de tensión | Arranque y control de velocidad del motor de inducción (6.8–6.10) |
| Campo magnético giratorio, velocidad síncrona, deslizamiento | Controladores de estado sólido |
| Circuito equivalente, potencia, pérdidas y eficiencia del motor de inducción | Clases NEMA de diseño del rotor (solo la regla para repartir $`X_{\mathrm{RB}}`$) |
| Pruebas de vacío, rotor bloqueado y CC; cálculo de parámetros | Generador de inducción (solo se nombra la zona de la curva) |
| Curva par–velocidad, par de partida y par máximo | |

---

# PARTE A — TRANSFORMADORES TRIFÁSICOS

## 1. Bancos y transformadores de núcleo común

Hay dos formas de obtener un transformador trifásico:

- **Banco** de tres transformadores monofásicos idénticos (uno por fase).
- **Transformador trifásico propiamente tal**, con los tres pares de enrollados sobre un núcleo común (tres columnas).

En ambos casos, cada enrollado primario se conecta a una fase de la alimentación y los secundarios entregan el sistema trifásico en otro nivel de tensión. El análisis es el mismo: **un circuito equivalente por fase**.

## 2. Las cuatro conexiones

Los primarios y secundarios se pueden conectar en **Y** (estrella, cada enrollado entre fase y neutro) o en **Δ** (delta, cada enrollado entre dos fases). La notación indica primero el primario y luego el secundario.

![Las cuatro conexiones de transformadores trifásicos](img/trafo_conexiones.svg)

Sea $`a`$ la **razón de transformación por enrollado** ($`a = V_{\mathrm{enr1}} / V_{\mathrm{enr2}}`$):

| Conexión | $`V_{\mathrm{LL1}} / V_{\mathrm{LL2}}`$ | Desfase | Aplicación típica |
|---|---|---|---|
| **Y–Y** | $`a`$ | 0° | Tensiones altas (> 30 kV): cada enrollado soporta solo $`1/\sqrt{3}`$ de la tensión de línea. Corrientes de línea relativamente bajas. |
| **Δ–Δ** | $`a`$ | 0° | Tensiones bajas (≤ 30 kV): la corriente de enrollado se reduce $`1/\sqrt{3}`$. Tolera cargas desbalanceadas y armónicos. |
| **Y–Δ** | $`\sqrt{3}\cdot a`$ | 30° | Reductor (Y en AT, Δ en BT). |
| **Δ–Y** | $`a/\sqrt{3}`$ | 30° | Elevador (Δ en BT, Y en AT). Transformadores de distribución (13 kV / 380 V): Δ–Y para tener **neutro** en los consumos. |

Relaciones por conexión:

```math
\begin{aligned}
& Y : V_{\mathrm{enr}} = V_{\mathrm{LL}} / \sqrt{3}\quad I_{\mathrm{enr}} = I_{L} \\
& \Delta  : V_{\mathrm{enr}} = V_{\mathrm{LL}}\quad I_{\mathrm{enr}} = I_{L} / \sqrt{3} \\
& V_{\mathrm{LL2}} = V_{\mathrm{LL1}} \cdot k / a\quad k = 1 (\mathrm{YY}, \Delta \Delta ); k = 1/\sqrt{3} (Y\Delta ); k = \sqrt{3} (\Delta Y) \\
& S_{3\varphi } = \sqrt{3} \cdot V_{\mathrm{LL}} \cdot I_{L} = 3 \cdot V_{\mathrm{enr}} \cdot I_{\mathrm{enr}}
\end{aligned}
```

- En una conexión Y se tiene $`V_{\mathrm{fase}} = V_{\text{línea}} / \sqrt{3}`$ y $`\theta _{\mathrm{fase}} = \theta _{\text{línea}} - 30^{\circ}`$.
- Cuando se pide **la tensión en la carga** al cambiar de conexión, los enrollados **no cambian**: lo que se conserva es $`a`$ (razón de enrollados). Cambia el valor de $`k`$.
- **Cuidado con el significado de la placa.** Una placa «12 kV / 380 V» puede referirse a la razón de enrollados o a las tensiones de línea de una conexión dada (p. ej. 13 800 / 208 V Δ–Y). Antes de calcular $`a`$, aclare qué indica el enunciado.

### Ubicación en el sistema eléctrico de potencia

- Centrales: generan a menos de 20 kV → transformadores **elevadores Δ–Y** para transmisión.
- Subestaciones elevan o reducen por tramos.
- Llegada a centros de consumo: reductores **Y–Δ** (10 o 15 kV, red de distribución trifilar).
- Distribución: **Δ–Y** que entrega 380 V (220 V fase–neutro) con neutro.

## 3. Designación normalizada y regla del reloj

La designación usa **dos letras y un número**:

- **1ª letra mayúscula:** conexión del lado de **alta tensión** (Y o D).
- **2ª letra minúscula:** conexión del lado de **baja tensión** (y o d).
- **Número $`n`$:** el voltaje fase–neutro de AT **adelanta** al de BT en $`n \times 30^{\circ}`$.

![Regla del reloj: ejemplo Yd1](img/trafo_reloj.svg)

Ejemplo: **Yd7** = AT en estrella, BT en delta, $`V_{\mathrm{AT}}`$ adelanta 210° a $`V_{\mathrm{BT}}`$.

| Familia | Desfases | Observación |
|---|---|---|
| **Yy / Dd** | siempre **pares** (0, 2, 4, 6, 8, 10) | Polaridad sustractiva → 0; aditiva → 6. Los habituales: Yy0, Yy6, Dd0, Dd6. |
| **Yd / Dy** | siempre **impares** (1, 3, 5, 7, 9, 11) | Normas IEC: Yd1 y Yd7 (y Dy1, Dy7). Normas VDE: Yd5 y Yd11 (y Dy5, Dy11). |

- En **Yd** se enumera el adelanto (AT adelanta a BT); en **Dy** se enumera el retraso.
- Las permutaciones cíclicas de fases cambian el número en pasos de 4 (p. ej. Yd1 → Yd5 → Yd9).

### 3.1 De dónde salen los grupos de conexión (Clase 10)

> Esta subsección viene de la clase de designación normalizada; **no está en Chapman**.

**Regla del reloj.** $`V_{\mathrm{AT}}`$ (fase–neutro) se dibuja en las **12**; los fasores giran en sentido antihorario y la **hora a la que apunta $`V_{\mathrm{BT}}`$** da el desfase: cada hora = 30°. Ejemplo: en un **Yd1**, $`V_{\mathrm{BT}}`$ está en la 1.

![Grupos de conexión posibles](img/grupos_conexion.svg)

**Cómo se obtienen los números** (se parte de una conexión base y se cambian conexiones o polaridad):

- **Permutación cíclica de fases:** conectar cada devanado de BT a otra fase (a→b→c) **suma 4 horas (120°)**.
- **Inversión de polaridad** (invertir los terminales de cada devanado de BT, polaridad aditiva): suma **6 horas (180°)**.

**Yy** — seis grupos distintos con la misma conexión física (devanado BT de la columna $`a'`$ conectado a la barra indicada):

| Polaridad | Barra de BT | $`V_{a}''`$ respecto de $`V_{a}'`$ | Designación |
|---|---|---|---|
| sustractiva | $`a''`$ | en fase | **Yy0** |
| sustractiva | $`c''`$ | retrasa 120° | **Yy4** |
| sustractiva | $`b''`$ | retrasa 240° | **Yy8** |
| aditiva | $`a''`$ | retrasa 180° | **Yy6** |
| aditiva | $`c''`$ | retrasa 300° | **Yy10** |
| aditiva | $`b''`$ | retrasa 60° | **Yy2** |

- Yy10 tiene polaridad inversa a Yy4, y Yy2 inversa a Yy8. Siempre resultan **números pares**.
- **Dd:** igual que Yy. Dd0 con los terminales de BT invertidos (cada tensión de línea de BT cambia de signo) pasa a **Dd6**. Los que se fabrican usualmente: **Yy0, Yy6, Dd0, Dd6**.

**Yd / Dy** — siempre **números impares** (desfase de 30° ± múltiplos de 120° o 180°):

- Razonamiento del **Yd1**: en AT (estrella) la tensión de línea $`V_{a}'b'`$ adelanta 30° a $`V_{a}'`$. En BT (delta) el devanado de la misma columna da directamente la tensión de línea $`V_{a}''b''`$, que queda **en fase con $`V_{a}'`$**. Como $`V_{a}''`$ (fase–neutro equivalente) retrasa 30° a $`V_{a}''b''`$, resulta que $`V_{a}''`$ retrasa 30° a $`V_{a}'`$ ⇒ **Yd1**.
- Polaridad inversa: **Yd7**. Permutaciones cíclicas: Yd1 → **Yd5** → **Yd9**; Yd7 → **Yd11** → **Yd3**.
- En **Yd** se enumeran los ángulos en **adelanto**; en **Dy**, en **retraso**; los desfases posibles son los mismos.
- Se fabrican: **IEC (americana)** Yd1 (preferente) y Yd7; **VDE (europea)** Yd5 (preferente) y Yd11; análogamente Dy1, Dy7 (IEC) y Dy5, Dy11 (VDE).

**Desfases en cascada.** Si la energía pasa por varios transformadores en serie, **las horas se suman** (módulo 12). Esto sirve para comparar dos caminos de un sistema de potencia.

**Ejemplo SEP (clase):** una central alimenta dos barras de 12 kV. Camino 1: dos transformadores Yd1 en cascada (1 + 1 = **2 horas**, −60°). Camino 2: Yd5, Yd6 e Yd1 (5 + 6 + 1 = 12 ≡ **0 horas**). Si se quieren unir ambas barras de 12 kV (continuidad de servicio ante fallas de línea), hay un desfase de 2 horas (−60°) y es necesario unirlas **a través de un transformador Dd2**.

### Conexión en paralelo de transformadores trifásicos

Deben cumplirse las mismas condiciones que en monofásicos, más una:

1. Tensiones de línea primarias nominales aproximadamente iguales.
2. Razones de transformación $`V_{\mathrm{LL1}}/V_{\mathrm{LL2}}`$ iguales.
3. Impedancias en **por unidad sobre su propia base** similares.
4. **Mismo desfase** (la diferencia de tensión en vacío entre los terminales secundarios que se unirán debe ser nula).


*Regla del reloj en paralelo:* se pueden conectar dos transformadores si sus horas son de la **misma familia** (ambas pares o ambas impares) y, tras **reordenar fases** (cada permutación cíclica suma 4 horas), quedan en la **misma hora**. Ejemplo (Fig. 14 de la clase): un **Dy1** con un **Yd9**: con las primarias a', b', c' unidas, $`V_{a}''`$ del A está en la 1 y el del B en la 9; permutando fases de B (9 + 4 = 13 ≡ 1) el desfase es nulo, y se unen **a''A con b''B, b''A con c''B y c''A con a''B**. Un Yy0 con un Yd1 **no** puede ir en paralelo (familias distintas: ninguna permutación o inversión lo corrige).

## 4. Sistema por unidad trifásico

Se trabaja con el circuito equivalente de **una fase**. Con la potencia aparente trifásica dada:

```math
\begin{aligned}
& S_{\mathrm{fase},\mathrm{base}} = S_{3\varphi ,\mathrm{base}} / 3 \\
& I_{L,\mathrm{base}}\quad = S_{3\varphi ,\mathrm{base}} / (\sqrt{3} \cdot V_{\mathrm{LL},\mathrm{base}}) \\
& Z_{\mathrm{base}}\quad = 3 \cdot V_{\mathrm{fase},\mathrm{base}}^{2} / S_{3\varphi ,\mathrm{base}} = V_{\mathrm{LL},\mathrm{base}}^{2} / S_{3\varphi ,\mathrm{base}} \\
& Z_{\mathrm{ohm}}\quad = Z_{\mathrm{pu}} \cdot Z_{\mathrm{base}}\quad Z_{\mathrm{pu}} = Z_{\mathrm{ohm}} / Z_{\mathrm{base}}
\end{aligned}
```

- Las bases habituales son los **valores nominales de placa** (kVA/MVA trifásicos y kV de línea).
- La impedancia en pu **no depende de la conexión** (Y o Δ); lo que cambia es la tensión de enrollado que se usa para la $`Z_{\mathrm{base}}`$ en ohm.
- **Cambio de base:** $`Z_{\mathrm{pu},\mathrm{nueva}} = Z_{\mathrm{pu},\mathrm{vieja}} \cdot (V_{\mathrm{base},\mathrm{vieja}}^{2} / S_{\mathrm{base},\mathrm{vieja}}) \cdot (S_{\mathrm{base},\mathrm{nueva}} / V_{\mathrm{base},\mathrm{nueva}}^{2})`$.
- **Regulación de un banco trifásico:** basta calcularla para una fase (las tensiones de una fase son de fase):

```math
\begin{aligned}
& \text{Reg } = (V_{\mathrm{fase1}} - V_{\mathrm{fase2}}') / V_{\mathrm{fase2}}' \times 100 \% \\
& V_{\mathrm{fase1}} = a\cdot V_{\mathrm{fase2}} + R_{\mathrm{eq}}\cdot I_{\mathrm{fase}} + j X_{\mathrm{eq}}\cdot I_{\mathrm{fase}}
\end{aligned}
```

donde $`V_{\mathrm{fase2}}'`$ es el voltaje de fase del secundario referido al primario. Con $`Z_{\mathrm{pu}}`$ y carga nominal: $`V_{1,\mathrm{pu}} = 1 + Z_{\mathrm{pu}} \cdot I_{\mathrm{pu}}`$, con $`I_{\mathrm{pu}} = 1\angle -\theta`$.

## 5. Receta para problemas de transformadores trifásicos

1. Interprete la placa (razón de enrollados vs. tensiones de línea) y calcule $`a`$.
2. Para cada conexión, calcule la tensión secundaria de línea: $`V_{\mathrm{LL2}} = V_{\mathrm{LL1}}\cdot k/a`$.
3. Compare con la tensión requerida por la carga y elija la(s) conexión(es) adecuadas.
4. **Corriente nominal en el primario** (de línea): $`I_{L1,\mathrm{nom}} = S_{\mathrm{nom}} / (\sqrt{3} \cdot V_{\mathrm{LL1}})`$.
5. **Corriente de la carga referida al primario:** con $`S_{\mathrm{carga}} = P/\cos \varphi`$, $`I_{\mathrm{carga},1} = S_{\mathrm{carga}} / (\sqrt{3} \cdot V_{\mathrm{LL1}})`$.
6. Verifique que $`S_{\mathrm{carga}} \le S_{\mathrm{nom}}`$ (equivale a $`I_{\mathrm{carga}} \le I_{\mathrm{nom}}`$).
7. Regulación y eficiencia: circuito por fase, o en por unidad con $`I_{\mathrm{pu}} = S_{\mathrm{carga}} / S_{\mathrm{nom}}`$.

---

# PARTE B — MÁQUINA DE INDUCCIÓN

## 6. Construcción (motor de inducción jaula de ardilla)

- **Estator:** acero laminado (reduce pérdidas por corrientes parásitas) con ranuras donde va el **devanado trifásico** que genera el campo giratorio.
- **Rotor jaula de ardilla:** barras de aluminio o cobre unidas por **anillos extremos**; diseño robusto, de bajo mantenimiento. No tiene conexión eléctrica con el exterior.
- Otras partes: carcasa, eje, rodamientos y ventilador.
- Rotor devanado (menos común): devanado con anillos rozantes, que permite insertar resistencia externa.

## 7. Campo magnético giratorio

Tres bobinas separadas 120° en el estator, alimentadas con **tres corrientes iguales en magnitud y desfasadas 120°**, producen un campo cuyo **módulo es constante** ($`1{,}5 B_{\text{máx}}`$) y que **gira** a la velocidad angular de las corrientes.

![Animación: campo magnético giratorio](img/campo_giratorio.svg)

```math
\begin{aligned}
& f_{e} = n_{m} \cdot P / 120\quad (n_{m}\text{ en } \mathrm{r/min}, P =\text{ número de polos}) \\
& \omega _{e} = (P/2) \cdot \omega _{m}
\end{aligned}
```

- Con 2 polos, un ciclo eléctrico equivale a una vuelta del campo; con $`P`$ polos, una vuelta equivale a $`P/2`$ ciclos.
- Para **invertir el sentido de giro** basta intercambiar las conexiones de **dos** de las tres fases.
- Principio de operación: el campo del estator $`B_{S}`$ induce corrientes en las barras del rotor (Faraday); estas producen $`B_{R}`$ e interactúan con $`B_{S}`$: $`\tau  = k\cdot B_{R} \times B_{S}`$. El rotor «persigue» al campo giratorio.

## 8. Velocidad síncrona y deslizamiento

```math
\begin{aligned}
& n_{s} = 120\cdot f_{e} / P\quad (\text{velocidad del campo}, \mathrm{r/min}) \\
& n_{\mathrm{des}} = n_{s} - n_{m}\quad (\text{velocidad de deslizamiento}) \\
& s = (n_{s} - n_{m}) / n_{s} = (\omega _{s} - \omega _{m}) / \omega _{s} \\
& n_{m} = (1 - s)\cdot n_{s}\quad \omega _{m} = (1 - s)\cdot \omega _{s} \\
& f_{r} = s \cdot f_{e}\quad (\text{frecuencia en el rotor}) \\
& E_{r} = s \cdot E_{R0}\quad X_{r} = s \cdot X_{R0}
\end{aligned}
```

| Situación | $`n_{m}`$ | $`s`$ | $`f_{r}`$ | Voltaje inducido en el rotor |
|---|---|---|---|---|
| **Rotor detenido / bloqueado** | 0 | **1** | $`f_{e}`$ | máximo ($`E_{R0}`$) |
| **Sincronismo** (ideal, sin carga) | $`n_{s}`$ | **0** | 0 | 0 → par nulo |
| Operación normal (plena carga) | ≈ 0,95–0,99 $`n_{s}`$ | 0,01–0,05 | 0,6–3 Hz | pequeño |

- El rotor **nunca** alcanza exactamente $`n_{s}`$ (sin movimiento relativo no hay voltaje inducido ni par).
- Potencia mecánica del eje: $`P = \tau \cdot \omega _{m}`$. En unidades prácticas: $`1\text{ hp } = 746\,\mathrm{W}`$.

## 9. Circuito equivalente por fase

El estator es el «primario» y el rotor el «secundario» (como en el transformador), pero la frecuencia del rotor depende de $`s`$. Se refiere todo al estator con la relación efectiva $`a_{\mathrm{ef}}`$:

```math
\begin{aligned}
& R_{2}' = a_{\mathrm{ef}}^{2}\cdot R_{2}\quad X_{2}' = a_{\mathrm{ef}}^{2}\cdot X_{2}
\end{aligned}
```

![Circuito equivalente por fase de la máquina de inducción](img/circuito_MI.svg)

- $`R_{1}`$: pérdidas en el cobre del estator. $`X_{1}`$: flujo de dispersión del estator.
- Rama paralela: $`R_{c}`$ (= $`r_{p}`$, pérdidas en el núcleo) y $`X_{m}`$ (magnetización).
- Rotor: $`j X_{2}'`$ y $`R_{2}'/s`$. Toda la dependencia de la velocidad se concentra en la resistencia **variable** $`R_{2}'/s = R_{2}' + R_{2}'(1-s)/s`$.
- $`R_{2}'`$: pérdidas del cobre del rotor. $`R_{2}'(1-s)/s`$: **carga mecánica** equivalente (potencia convertida).
- En la práctica no se pueden medir $`a_{\mathrm{ef}}`$, $`R_{2}`$, $`X_{2}`$, pero sí $`R_{2}'`$ y $`X_{2}'`$ mediante pruebas.

## 10. Potencia, pérdidas, par y eficiencia

![Flujo de potencia del motor de inducción](img/flujo_potencia_MI.svg)

```math
\begin{aligned}
& P_{\mathrm{ent}}\quad = \sqrt{3}\cdot V_{L}\cdot I_{L}\cdot \cos \theta  = 3\cdot V_{\varphi }\cdot I_{1}\cdot \cos \theta \\
& P_{\mathrm{PCE}}\quad = 3\cdot I_{1}^{2}\cdot R_{1}\quad (\text{cobre del estator}) \\
& P_{\text{núcleo}}= 3\cdot V_{1}^{2}/r_{p} \approx 3\cdot E_{1}^{2}/R_{c}\quad (\text{pérdidas en el núcleo}) \\
& P_{\mathrm{EH}}\quad = P_{\mathrm{ent}} - P_{\mathrm{PCE}} - P_{\text{núcleo}} = 3\cdot I_{2}^{\prime 2}\cdot R_{2}'/s\quad (\text{potencia en el entrehierro}) \\
& P_{\mathrm{PCR}}\quad = 3\cdot I_{2}^{\prime 2}\cdot R_{2}' = s\cdot P_{\mathrm{EH}}\quad (\text{cobre del rotor}) \\
& P_{\mathrm{conv}} = P_{\mathrm{EH}} - P_{\mathrm{PCR}} = (1-s)\cdot P_{\mathrm{EH}} = 3\cdot I_{2}^{\prime 2}\cdot R_{2}'(1-s)/s \\
& P_{\mathrm{sal}}\quad = P_{\mathrm{conv}} - P_{\mathrm{FyR}} - P_{\mathrm{misc}}\quad (\text{potencia en el eje}) \\
& \tau _{\mathrm{ind}}\quad = P_{\mathrm{conv}}/\omega _{m} = P_{\mathrm{EH}}/\omega _{s}\quad (\omega _{s}\text{ es constante}:\text{ el par se calcula con la potencia del entrehierro}) \\
& \tau _{\mathrm{carga}} = P_{\mathrm{sal}}/\omega _{m} \\
& \eta  = P_{\mathrm{sal}} / P_{\mathrm{ent}} \times 100 \%
\end{aligned}
```

- Con $`s`$ pequeño, casi toda la potencia del entrehierro pasa al eje; las pérdidas del rotor son $`s\cdot P_{\mathrm{EH}}`$.
- $`I_{2}'`$ se obtiene del circuito equivalente. Ante un problema con deslizamiento dado:
  1. Calcular $`Z_{\mathrm{rotor}} = R_{2}'/s + j X_{2}'`$.
  2. Combinar con la rama paralela ($`R_{c} \parallel j X_{m}`$) y sumar $`R_{1} + j X_{1}`$.
  3. $`I_{1} = V_{\varphi } / Z_{\mathrm{total}}`$; el factor de potencia es $`\cos (\arg  Z_{\mathrm{total}})`$ (en atraso).
- Si el estator está en Y: $`V_{\varphi } = V_{\mathrm{LL}}/\sqrt{3}`$ e $`I_{1} = I_{L}`$. Si está en Δ: $`V_{\varphi } = V_{\mathrm{LL}}`$ e $`I_{1} = I_{L}/\sqrt{3}`$.

## 11. Pruebas para determinar los parámetros

Son análogas a las pruebas del transformador (norma IEEE 112 para el detalle).

### 11.1 Prueba de CC (resistencia del estator $`R_{1}`$)

Se aplica CC entre dos terminales del estator (corriente cercana a la nominal) y se mide $`V_{\mathrm{CC}}`$, $`I_{\mathrm{CC}}`$. La reactancia es cero y el rotor no induce corriente.

```math
\begin{aligned}
& \text{Estator en } Y: R_{1} = V_{\mathrm{CC}} / (2\cdot I_{\mathrm{CC}})\quad (\text{la corriente pasa por dos fases en serie}) \\
& \text{Estator en } \Delta : R_{1} = 3\cdot V_{\mathrm{CC}} / (2\cdot I_{\mathrm{CC}})
\end{aligned}
```

### 11.2 Prueba en vacío (rama paralela $`R_{c}`$, $`X_{m}`$)

- Sin carga mecánica, con **tensión y frecuencia nominales**; $`s \approx 0`$, por lo que $`R_{2}'(1-s)/s`$ es enorme y casi toda la corriente $`I_{0}`$ circula por la rama paralela.
- Se mide $`V_{1}`$ (de fase), $`I_{0}`$ y $`P_{0}`$ (**por fase**; si el dato es trifásico, dividir por 3):

```math
\begin{aligned}
& S_{0} = V_{1}\cdot I_{0}\quad Q_{0} = \sqrt{S_{0}^{2} - P_{0}^{2}} \\
& r_{p} = V_{1}^{2} / P_{0}\quad x_{m} = V_{1}^{2} / Q_{0}\quad (\text{aproximación del curso})
\end{aligned}
```

- Variante de Chapman: $`Z_{\mathrm{eq}} \approx V_{1}/I_{0} \approx X_{1} + X_{m}`$ (si se conoce $`X_{1}`$), y $`P_{0} = 3\cdot I_{0}^{2}\cdot R_{1} + P_{\mathrm{rot}}`$, donde las **pérdidas rotacionales** $`P_{\mathrm{rot}} = P_{\text{núcleo}} + P_{\mathrm{FyR}} + P_{\mathrm{misc}}`$.
- Las **pérdidas en el núcleo** (aproximación del curso): $`P_{\text{núcleo},\mathrm{fase}} = V_{1}^{2} / r_{p}`$ y $`P_{\text{núcleo},3\varphi } = 3\cdot V_{1}^{2}/r_{p}`$, que resulta igual a $`P_{0}`$ por fase; Chapman las expresa con $`E_{1}`$ ($`3\cdot E_{1}^{2}/R_{c}`$) y, si el problema no las separa de la fricción, $`P_{\mathrm{rot}} = P_{0} - 3\cdot I_{0}^{2}\cdot R_{1}`$.

### 11.3 Prueba de rotor bloqueado (rama serie)

- Se detiene el rotor ($`s = 1`$) y se aplica **tensión reducida** hasta que $`I_{1}`$ ≈ corriente nominal. La rama paralela se desprecia y queda solo la serie.
- Con $`V_{\varphi }`$, $`I_{1}`$ y $`P_{\mathrm{cc}}`$ (**por fase**):

```math
\begin{aligned}
& R_{\mathrm{RB}} = P_{\mathrm{cc}} / I_{1}^{2}\quad (= R_{1} + R_{2}') \\
& Z_{\mathrm{RB}} = V_{\varphi } / I_{1} \\
& X_{\mathrm{RB},\mathrm{prueba}} = \sqrt{Z_{\mathrm{RB}}^{2} - R_{\mathrm{RB}}^{2}}\quad (= X_{1} + X_{2}' \text{a la frecuencia de la prueba}) \\
& R_{2}' = R_{\mathrm{RB}} - R_{1}
\end{aligned}
```

- **Corrección por frecuencia.** Si la prueba se hizo a una frecuencia $`f_{\mathrm{prueba}}`$ distinta de la nominal (el estándar recomienda ≤ 25 % de $`f_{\mathrm{nom}}`$, para que el rotor vea una frecuencia parecida a la de operación), las reactancias se escalan porque $`X \propto f`$:

```math
\begin{aligned}
& X_{\mathrm{RB}}(f_{\mathrm{nom}}) = X_{\mathrm{RB},\mathrm{prueba}} \cdot (f_{\mathrm{nom}} / f_{\mathrm{prueba}})\quad R\text{ no se escala}
\end{aligned}
```

- **Reparto de la reactancia.** No hay forma directa de separar $`X_{1}`$ y $`X_{2}'`$; en la práctica se usa la regla:

| Diseño del rotor | $`X_{1}`$ | $`X_{2}'`$ |
|---|---|---|
| Rotor devanado, clases A y D | 0,5 $`X_{\mathrm{RB}}`$ | 0,5 $`X_{\mathrm{RB}}`$ |
| Clase B | 0,4 $`X_{\mathrm{RB}}`$ | 0,6 $`X_{\mathrm{RB}}`$ |
| Clase C | 0,3 $`X_{\mathrm{RB}}`$ | 0,7 $`X_{\mathrm{RB}}`$ |

(Si el enunciado no indica nada, use 0,5/0,5; en las ecuaciones del par solo importa la suma $`X_{1} + X_{2}'`$.)

## 12. Relación par–velocidad

### 12.1 Expresión del par

```math
\begin{aligned}
& \tau _{\mathrm{ind}} = 3\cdot I_{2}^{\prime 2}\cdot (R_{2}'/s) / \omega _{s} \\
& I_{2}' = V_{\varphi } / [ (R_{1} + R_{2}'/s) + j(X_{1} + X_{2}') ]\quad (\text{rama paralela despreciada})
\end{aligned}
```

**Método usado en el curso (circuito completo, sin Thévenin):** para un $`s`$ dado (en particular $`s = 1`$ en la partida):

```math
\begin{aligned}
& Z_{p}\quad = R_{c} \parallel j X_{m}\quad Z_{r} = R_{2}'/s + j X_{2}' \\
& Z_{\mathrm{eq}}\quad = (R_{1} + j X_{1}) + ( Z_{p} \parallel Z_{r} ) \\
& I_{1}\quad = V_{\varphi } / Z_{\mathrm{eq}} \\
& I_{2}'\quad = I_{1} \cdot Z_{p} / ( Z_{p} + Z_{r} )\quad (\text{divisor de corriente}) \\
& \tau _{\mathrm{ind}}\quad = 3 \cdot I_{2}^{\prime 2} \cdot (R_{2}'/s) / \omega _{s}
\end{aligned}
```

Alternativamente, con el equivalente de **Thévenin** (visto desde el rotor, se incluye $`X_{m}`$):

```math
\begin{aligned}
& V_{\mathrm{TH}} = V_{\varphi } \cdot X_{m} / \sqrt{ R_{1}^{2} + (X_{1} + X_{m})^{2} } \\
& Z_{\mathrm{TH}} = R_{\mathrm{TH}} + j X_{\mathrm{TH}} \approx j X_{m}\cdot (R_{1} + j X_{1}) / ( R_{1} + j(X_{1} + X_{m}) ) \\
& \tau _{\mathrm{ind}}(s) = 3\cdot V_{\mathrm{TH}}^{2}\cdot (R_{2}'/s) / ( \omega _{s} \cdot [ (R_{\mathrm{TH}} + R_{2}'/s)^{2} + (X_{\mathrm{TH}} + X_{2}')^{2} ] ) \\
& s_{\text{máx}} = R_{2}' / \sqrt{ R_{\mathrm{TH}}^{2} + (X_{\mathrm{TH}} + X_{2}')^{2} } \\
& \tau _{\text{máx}} = 3\cdot V_{\mathrm{TH}}^{2} / ( 2\cdot \omega _{s} \cdot [ R_{\mathrm{TH}} + \sqrt{ R_{\mathrm{TH}}^{2} + (X_{\mathrm{TH}} + X_{2}')^{2} } ] )
\end{aligned}
```

- $`\tau _{\text{máx}}`$ **no depende** de $`R_{2}'`$; $`s_{\text{máx}}`$ es proporcional a $`R_{2}'`$ (aumentar $`R_{2}'`$ desplaza el par máximo hacia velocidades más bajas).
- **Par de partida** ($`s = 1`$), con la rama paralela despreciada:

```math
\begin{aligned}
& \tau _{\mathrm{partida}} = 3\cdot V_{\varphi }^{2}\cdot R_{2}' / ( \omega _{s}\cdot [ (R_{1} + R_{2}')^{2} + (X_{1} + X_{2}')^{2} ] )
\end{aligned}
```

(Si se incluye $`X_{m}`$, use la expresión de $`\tau _{\mathrm{ind}}`$ con $`s = 1`$.)

### 12.2 La curva

![Curva par–velocidad del motor de inducción](img/curva_par_velocidad.svg)

| Zona | Condición | Características |
|---|---|---|
| **Motor – arranque** | $`s \approx 1`$ ($`n \approx 0`$) | Corriente alta; par de partida cercano al nominal o algo mayor. |
| **Motor – operación estable** | $`s \approx 0{,}01-0{,}05`$ | El par es casi **lineal** con $`s`$ y proporcional a la carga. |
| **Sobrecarga** | hasta $`\tau _{\text{máx}}`$ | Par máximo (de desviación), ≈ 2 a 3 veces el nominal; pasado ese punto el motor pierde estabilidad. |
| **Freno (contracorriente)** | $`s > 1`$ (gira contra el campo) | El par frena. Intercambiar dos fases invierte el campo y sirve para detener el motor. |
| **Generador** | $`n > n_{s}`$ ($`s < 0`$) | El par se invierte: la máquina convierte potencia mecánica en eléctrica. |

### 12.3 Propiedades a recordar

- A velocidad síncrona el par inducido es **cero**.
- Entre vacío y plena carga la curva es casi una recta, porque $`R_{2}'/s \gg X_{2}'`$: la corriente y el par crecen proporcionalmente a $`s`$.
- Para un $`s`$ dado, el par es proporcional a **$`V^{2}`$** (base del control de velocidad por tensión).
- El par de partida es ligeramente superior al par a plena carga.

---

# EJEMPLOS RESUELTOS

## Ejemplo 1 — Tensiones según la conexión (datos propios)

Transformador trifásico de 100 kVA con razón de enrollados $`13\,200\,\mathrm{V} / 400\,\mathrm{V}`$ ($`a = 33`$), alimentado por una línea de 13,2 kV (línea–línea).

| Conexión | $`k`$ | $`V_{\mathrm{LL2}} = 13\,200\cdot k/33`$ |
|---|---|---|
| Y–Y | 1 | 400 V |
| Δ–Δ | 1 | 400 V |
| Y–Δ | 1/√3 | 231 V |
| Δ–Y | √3 | 693 V |

- Corriente nominal en el primario (de línea): $`I_{L1,\mathrm{nom}} = 100\,000 / (\sqrt{3}\cdot 13\,200) = 4{,}37\,\mathrm{A}`$. La corriente de enrollado es $`I_{L1}/\sqrt{3} = 2{,}52\,\mathrm{A}`$ si el primario es Δ, y $`4{,}37\,\mathrm{A}`$ si es Y.
- Corriente de una carga de 60 kVA referida al primario: $`I = 60\,000 / (\sqrt{3}\cdot 13\,200) = 2{,}62\,\mathrm{A}`$ (menor que la nominal: el transformador la soporta).

## Ejemplo 2 — Por unidad y regulación (Clase 12; Chapman 2.10)

Transformador de distribución de 50 kVA, 13 800 / 208 V, Δ–Y, con $`R_{\mathrm{eq}} = 1 \%`$ y $`X_{\mathrm{eq}} = 7 \%`$ (pu). Carga: nominal con FP 0,8 en atraso.

1. Primario en Δ ⇒ $`V_{\mathrm{fase}} = V_{\mathrm{LL}} = 13\,800\,\mathrm{V}`$.
   $`Z_{\mathrm{base}} = 3\cdot 13\,800^{2} / 50\,000 = 11\,426 \Omega`$.
2. $`Z_{\mathrm{eq}} = (0{,}01 + j 0{,}07)\cdot 11\,426 = 114{,}3 + j 799{,}8 \Omega`$ (lado de alta tensión).
3. Corriente de fase nominal: $`I_{\mathrm{fase}} = 50\,000 / (3\cdot 13\,800) = 1{,}208\,\mathrm{A}`$, $`\angle -36{,}87^{\circ}`$.
4. $`V_{\mathrm{fase1}} = 13\,800\angle 0^{\circ} + (114{,}3 + j 799{,}8)\cdot 1{,}208\angle -36{,}87^{\circ} = 14\,490 + j 690 \approx 14\,506\angle 2{,}73^{\circ}\,\mathrm{V}`$.
5. $`\text{Reg } = (14\,506 - 13\,800)/13\,800 \times 100 = 5{,}1 \%`$.
   *En pu*: $`V_{1} = 1 + (0{,}01 + j 0{,}07)(0{,}8 - j 0{,}6) = 1{,}050 + j 0{,}050 = 1{,}051`$ ⇒ **5,1 %**.

## Ejemplo 3 — Deslizamiento y par (Clase 14)

Motor de inducción de 208 V, 10 hp, 4 polos, 60 Hz, Y, con deslizamiento a plena carga de 5 %.

1. $`n_{s} = 120\cdot 60/4 = 1800 \mathrm{r/min}`$.
2. $`n_{m} = (1 - 0{,}05)\cdot 1800 = 1710 \mathrm{r/min}`$.
3. $`f_{r} = s\cdot f_{e} = 0{,}05\cdot 60 = 3\text{ Hz}`$.
4. $`\tau _{\mathrm{carga}} = P_{\mathrm{sal}}/\omega _{m} = (10\cdot 746\,\mathrm{W}) / (1710\cdot 2\pi /60) = 7460 / 179{,}1 = 41{,}7 \mathrm{N·m}`$.

## Ejemplo 4 — Parámetros, punto de operación y partida (datos propios)

Motor jaula de ardilla, Y, **460 V (línea)**, 60 Hz, 4 polos. Resultados de las pruebas:

- **CC:** se obtiene $`R_{1} = 0{,}12 \Omega`$.
- **Vacío** (460 V, 60 Hz): $`I_{0} = 14\,\mathrm{A}`$, $`P_{0} = 1{,}1\,\mathrm{kW}`$ (trifásica).
- **Rotor bloqueado a 15 Hz:** $`V_{\mathrm{LL}} = 38\,\mathrm{V}`$, $`I = 60\,\mathrm{A}`$, $`P = 3{,}0\,\mathrm{kW}`$ (trifásica).

**1. Rama paralela** (por fase: $`V_{1} = 460/\sqrt{3} = 265{,}6\,\mathrm{V}`$, $`P_{0}/3 = 367\,\mathrm{W}`$):
$`S_{0} = \sqrt{3}\cdot 460\cdot 14 = 11{,}15\,\mathrm{kVA}`$, $`Q_{0} = \sqrt{11\,154^{2} - 1100^{2}} = 11\,100\text{ VAr}`$ ⇒ $`Q_{0}/3 = 3700\text{ VAr}`$.
$`r_{p} = 265{,}6^{2}/367 = 192 \Omega`$, $`x_{m} = 265{,}6^{2}/3700 = 19{,}1 \Omega`$.

**2. Rama serie** (por fase: $`V_{\varphi } = 38/\sqrt{3} = 21{,}94\,\mathrm{V}`$, $`P/3 = 1000\,\mathrm{W}`$):
$`R_{\mathrm{RB}} = 1000/60^{2} = 0{,}278 \Omega`$; $`Z_{\mathrm{RB}} = 21{,}94/60 = 0{,}366 \Omega`$; $`X_{\mathrm{RB}}(15\text{ Hz}) = \sqrt{0{,}366^{2} - 0{,}278^{2}} = 0{,}238 \Omega`$.
Corrección por frecuencia: $`X_{\mathrm{RB}}(60\text{ Hz}) = 0{,}238 \cdot 60/15 = 0{,}951 \Omega`$.
$`R_{2}' = 0{,}278 - 0{,}12 = 0{,}158 \Omega`$; $`X_{1} = X_{2}' = 0{,}951/2 = 0{,}476 \Omega`$ (regla 0,5/0,5).

**3. Punto de operación con $`s = 3 \%`$** (circuito en T: $`R_{1} + j X_{1}`$ en serie; $`R_{c} \parallel j X_{m}`$ ∥ rotor):
- $`Z_{\mathrm{rotor}} = 0{,}158/0{,}03 + j 0{,}476 = 5{,}26 + j 0{,}476 \Omega`$.
- $`Z_{\mathrm{total}} \approx 4{,}69 + j 2{,}12 \Omega  \approx 5{,}15\angle 24{,}3^{\circ} \Omega`$.
- $`I_{1} = 265{,}6/5{,}15 \approx 51{,}6\,\mathrm{A}`$, $`\mathrm{FP} = \cos  24{,}3^{\circ} \approx 0{,}912`$ (en atraso).
- $`P_{\mathrm{ent}} = 3\cdot 265{,}6\cdot 51{,}6\cdot 0{,}912 \approx 37{,}5\,\mathrm{kW}`$.
- $`P_{\mathrm{PCE}} = 3\cdot 51{,}6^{2}\cdot 0{,}12 \approx 0{,}96\,\mathrm{kW}`$; $`E_{1} \approx 250{,}6\,\mathrm{V}`$ ⇒ $`P_{\text{núcleo}} = 3\cdot 250{,}6^{2}/192 \approx 0{,}98\,\mathrm{kW}`$.
- $`P_{\mathrm{EH}} = 37{,}5 - 0{,}96 - 0{,}98 \approx 35{,}5\,\mathrm{kW}`$ (verificación: $`3\cdot I_{2}^{\prime 2}\cdot R_{2}'/s`$ con $`I_{2}' = 47{,}4\,\mathrm{A}`$ ⇒ 35,5 kW).
- $`P_{\mathrm{PCR}} = 0{,}03\cdot 35{,}5 \approx 1{,}07\,\mathrm{kW}`$; $`P_{\mathrm{conv}} = 34{,}5\,\mathrm{kW}`$.
- Con la aproximación del curso, $`r_{p}`$ ya incluye **todas** las pérdidas medidas en vacío (núcleo + fricción y ventilación); no se descuenta otra pérdida mecánica, de modo que $`P_{\mathrm{sal}} \approx P_{\mathrm{conv}} \approx 34{,}5\,\mathrm{kW}`$ (≈ 46 hp).
- $`\omega _{s} = 188{,}5 \mathrm{rad/s}`$, $`n_{m} = 1746 \mathrm{r/min}`$ ($`\omega _{m} = 182{,}8 \mathrm{rad/s}`$):
  $`\tau _{\mathrm{ind}} = 35\,530/188{,}5 \approx 188{,}5 \mathrm{N·m}`$, $`\tau _{\mathrm{carga}} = 34\,470/182{,}8 \approx 188{,}5 \mathrm{N·m}`$.
- $`\eta  = 34{,}47/37{,}47 \approx 92 \%`$.

**4. Par de partida y par máximo:**
- Aproximación despreciando $`X_{m}`$: $`\tau _{\mathrm{partida}} = 3\cdot 265{,}6^{2}\cdot 0{,}158 / (188{,}5\cdot [(0{,}278)^{2} + (0{,}951)^{2}]) \approx 181 \mathrm{N·m}`$.
- Con el método del curso (circuito completo en $`s = 1`$): $`Z_{p} = r_{p} \parallel j x_{m} = 1{,}87 + j 18{,}9 \Omega`$, $`Z_{\mathrm{eq}} = 0{,}271 + j 0{,}939 \Omega`$, $`I_{1} = 265{,}6/0{,}978 \approx 272\,\mathrm{A}`$, $`I_{2}' = I_{1}\cdot Z_{p}/(Z_{p} + Z_{r}) \approx 265\,\mathrm{A}`$ y $`\tau _{\mathrm{partida}} = 3\cdot I_{2}^{\prime 2}\cdot R_{2}'/\omega _{s} \approx 176 \mathrm{N·m}`$.
- Con Thévenin ($`V_{\mathrm{TH}} \approx 259\,\mathrm{V}`$, $`Z_{\mathrm{TH}} \approx 0{,}114 + j 0{,}464 \Omega`$): $`\tau _{\mathrm{partida}} \approx 176 \mathrm{N·m}`$, $`s_{\text{máx}} \approx 0{,}17`$, $`\tau _{\text{máx}} \approx 504 \mathrm{N·m}`$ (≈ 2,7 veces el par nominal), valores que se usan en la figura de la curva par–velocidad.

---

## 13. Errores comunes

- Confundir $`s = 1`$ (rotor detenido o bloqueado) con $`s = 0`$ (velocidad síncrona).
- Usar el valor **trifásico** de $`P`$ en las fórmulas por fase (hay que dividir por 3), o la tensión de línea en lugar de la de fase.
- Olvidar la **corrección por frecuencia** de las reactancias en la prueba de rotor bloqueado ($`X \propto f`$, $`R`$ no cambia).
- Usar $`R_{2}`$ sin restar $`R_{1}`$: $`R_{2}' = R_{\mathrm{RB}} - R_{1}`$.
- Confundir potencia convertida con potencia en el eje (restar $`P_{\mathrm{FyR}}`$ y $`P_{\mathrm{misc}}`$) y $`\tau _{\mathrm{ind}}`$ con $`\tau _{\mathrm{carga}}`$.
- En trafos: confundir la razón de enrollados $`a`$ con la razón de tensiones de línea (difieren en $`\sqrt{3}`$ en Y–Δ y Δ–Y).
- Olvidar que la corriente de enrollado en Δ es $`I_{L}/\sqrt{3}`$.
- Mezclar bases: en pu, $`Z_{\mathrm{base}} = V_{\mathrm{LL}}^{2}/S_{3\varphi }`$ con **tensión de línea y potencia trifásica**.

## 14. Preguntas de autoevaluación

1. ¿Por qué un transformador de distribución es Δ–Y y no Δ–Δ? ¿Y por qué se usa Y–Y en tensiones muy altas?
2. Un transformador Yd7: ¿qué significan sus letras y su número? ¿Cuál es el desfase entre $`V_{\mathrm{AT}}`$ y $`V_{\mathrm{BT}}`$?
3. Dos transformadores: un Dy1 y un Yd9; ¿pueden conectarse en paralelo? ¿Qué fases hay que unir? ¿Y un Yy0 con un Yd1?
3b. ¿Qué grupos de conexión se obtienen del Yy0 con permutaciones cíclicas y con inversión de polaridad? Dos barras llegan por caminos Yd1+Yd1 y Yd5+Yd6+Yd1: ¿qué transformador las une?
4. ¿Cuál es la velocidad síncrona de un motor de 6 polos a 50 Hz? ¿Y la frecuencia del rotor si gira a 960 r/min?
5. Si el rotor de un motor de inducción alcanzara la velocidad síncrona, ¿qué ocurriría con el par y por qué?
6. En una prueba de rotor bloqueado a 15 Hz se obtuvo $`R_{\mathrm{RB}} = 0{,}28 \Omega`$ y $`X_{\mathrm{RB}} = 0{,}24 \Omega`$, y de la prueba de CC $`R_{1} = 0{,}12 \Omega`$. ¿Cuánto vale $`X_{\mathrm{RB}}`$ a 60 Hz? ¿Y $`R_{2}'`$?
7. ¿Qué parámetros del circuito equivalente se obtienen de la prueba en vacío y cuáles de la de rotor bloqueado?
8. ¿Cómo cambia la curva par–velocidad al duplicar $`R_{2}'`$? ¿Y al reducir la tensión al 80 %?
9. ¿Por qué $`P_{\mathrm{PCR}} = s\cdot P_{\mathrm{EH}}`$? ¿Qué le pasa a la eficiencia del motor cuando $`s`$ aumenta?

---

## Referencias

- Chapman, S. *Máquinas Eléctricas*, 5ª ed. (español): Cap. 2 (2.6, 2.10) y Cap. 6 (6.1–6.5, 6.11).
- Chapman, S. *Electric Machinery Fundamentals*, 4ª ed. (inglés): cap. *Transformers* y *Induction Motors*.
- Clase 10 (designación normalizada y grupos de conexión; material propio del curso, no está en Chapman) y clases 10 a 17: transformadores trifásicos, conexión, sistema por unidad, máquinas de inducción I–II, circuito equivalente, cálculo de parámetros, relación par–velocidad.
