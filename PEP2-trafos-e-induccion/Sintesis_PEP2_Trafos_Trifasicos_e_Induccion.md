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
| Circuito equivalente, potencia, pérdidas y eficiencia del motor de inducción | Clases NEMA de diseño del rotor (solo la regla para repartir `X_RB`) |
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

Sea `a` la **razón de transformación por enrollado** (`a = V_enr1 / V_enr2`):

| Conexión | `V_LL1 / V_LL2` | Desfase | Aplicación típica |
|---|---|---|---|
| **Y–Y** | `a` | 0° | Tensiones altas (> 30 kV): cada enrollado soporta solo `1/√3` de la tensión de línea. Corrientes de línea relativamente bajas. |
| **Δ–Δ** | `a` | 0° | Tensiones bajas (≤ 30 kV): la corriente de enrollado se reduce `1/√3`. Tolera cargas desbalanceadas y armónicos. |
| **Y–Δ** | `√3·a` | 30° | Reductor (Y en AT, Δ en BT). |
| **Δ–Y** | `a/√3` | 30° | Elevador (Δ en BT, Y en AT). Transformadores de distribución (13 kV / 380 V): Δ–Y para tener **neutro** en los consumos. |

Relaciones por conexión:

```
Y :  V_enr = V_LL / √3     I_enr = I_L
Δ :  V_enr = V_LL          I_enr = I_L / √3

V_LL2 = V_LL1 · k / a      k = 1 (YY, ΔΔ);  k = 1/√3 (YΔ);  k = √3 (ΔY)
S_3φ  = √3 · V_LL · I_L = 3 · V_enr · I_enr
```

- En una conexión Y se tiene `V_fase = V_línea / √3` y `θ_fase = θ_línea − 30°`.
- Cuando se pide **la tensión en la carga** al cambiar de conexión, los enrollados **no cambian**: lo que se conserva es `a` (razón de enrollados). Cambia el valor de `k`.
- **Cuidado con el significado de la placa.** Una placa «12 kV / 380 V» puede referirse a la razón de enrollados o a las tensiones de línea de una conexión dada (p. ej. 13 800 / 208 V Δ–Y). Antes de calcular `a`, aclare qué indica el enunciado.

### Ubicación en el sistema eléctrico de potencia

- Centrales: generan a menos de 20 kV → transformadores **elevadores Δ–Y** para transmisión.
- Subestaciones elevan o reducen por tramos.
- Llegada a centros de consumo: reductores **Y–Δ** (10 o 15 kV, red de distribución trifilar).
- Distribución: **Δ–Y** que entrega 380 V (220 V fase–neutro) con neutro.

## 3. Designación normalizada y regla del reloj

La designación usa **dos letras y un número**:

- **1ª letra mayúscula:** conexión del lado de **alta tensión** (Y o D).
- **2ª letra minúscula:** conexión del lado de **baja tensión** (y o d).
- **Número `n`:** el voltaje fase–neutro de AT **adelanta** al de BT en `n × 30°`.

![Regla del reloj: ejemplo Yd1](img/trafo_reloj.svg)

Ejemplo: **Yd7** = AT en estrella, BT en delta, `V_AT` adelanta 210° a `V_BT`.

| Familia | Desfases | Observación |
|---|---|---|
| **Yy / Dd** | siempre **pares** (0, 2, 4, 6, 8, 10) | Polaridad sustractiva → 0; aditiva → 6. Los habituales: Yy0, Yy6, Dd0, Dd6. |
| **Yd / Dy** | siempre **impares** (1, 3, 5, 7, 9, 11) | Normas IEC: Yd1 y Yd7 (y Dy1, Dy7). Normas VDE: Yd5 y Yd11 (y Dy5, Dy11). |

- En **Yd** se enumera el adelanto (AT adelanta a BT); en **Dy** se enumera el retraso.
- Las permutaciones cíclicas de fases cambian el número en pasos de 4 (p. ej. Yd1 → Yd5 → Yd9).

### 3.1 De dónde salen los grupos de conexión (Clase 10)

> Esta subsección viene de la clase de designación normalizada; **no está en Chapman**.

**Regla del reloj.** `V_AT` (fase–neutro) se dibuja en las **12**; los fasores giran en sentido antihorario y la **hora a la que apunta `V_BT`** da el desfase: cada hora = 30°. Ejemplo: en un **Yd1**, `V_BT` está en la 1.

![Grupos de conexión posibles](img/grupos_conexion.svg)

**Cómo se obtienen los números** (se parte de una conexión base y se cambian conexiones o polaridad):

- **Permutación cíclica de fases:** conectar cada devanado de BT a otra fase (a→b→c) **suma 4 horas (120°)**.
- **Inversión de polaridad** (invertir los terminales de cada devanado de BT, polaridad aditiva): suma **6 horas (180°)**.

**Yy** — seis grupos distintos con la misma conexión física (devanado BT de la columna `a'` conectado a la barra indicada):

| Polaridad | Barra de BT | `V_a''` respecto de `V_a'` | Designación |
|---|---|---|---|
| sustractiva | `a''` | en fase | **Yy0** |
| sustractiva | `c''` | retrasa 120° | **Yy4** |
| sustractiva | `b''` | retrasa 240° | **Yy8** |
| aditiva | `a''` | retrasa 180° | **Yy6** |
| aditiva | `c''` | retrasa 300° | **Yy10** |
| aditiva | `b''` | retrasa 60° | **Yy2** |

- Yy10 tiene polaridad inversa a Yy4, y Yy2 inversa a Yy8. Siempre resultan **números pares**.
- **Dd:** igual que Yy. Dd0 con los terminales de BT invertidos (cada tensión de línea de BT cambia de signo) pasa a **Dd6**. Los que se fabrican usualmente: **Yy0, Yy6, Dd0, Dd6**.

**Yd / Dy** — siempre **números impares** (desfase de 30° ± múltiplos de 120° o 180°):

- Razonamiento del **Yd1**: en AT (estrella) la tensión de línea `V_a'b'` adelanta 30° a `V_a'`. En BT (delta) el devanado de la misma columna da directamente la tensión de línea `V_a''b''`, que queda **en fase con `V_a'`**. Como `V_a''` (fase–neutro equivalente) retrasa 30° a `V_a''b''`, resulta que `V_a''` retrasa 30° a `V_a'` ⇒ **Yd1**.
- Polaridad inversa: **Yd7**. Permutaciones cíclicas: Yd1 → **Yd5** → **Yd9**; Yd7 → **Yd11** → **Yd3**.
- En **Yd** se enumeran los ángulos en **adelanto**; en **Dy**, en **retraso**; los desfases posibles son los mismos.
- Se fabrican: **IEC (americana)** Yd1 (preferente) y Yd7; **VDE (europea)** Yd5 (preferente) y Yd11; análogamente Dy1, Dy7 (IEC) y Dy5, Dy11 (VDE).

**Desfases en cascada.** Si la energía pasa por varios transformadores en serie, **las horas se suman** (módulo 12). Esto sirve para comparar dos caminos de un sistema de potencia.

**Ejemplo SEP (clase):** una central alimenta dos barras de 12 kV. Camino 1: dos transformadores Yd1 en cascada (1 + 1 = **2 horas**, −60°). Camino 2: Yd5, Yd6 e Yd1 (5 + 6 + 1 = 12 ≡ **0 horas**). Si se quieren unir ambas barras de 12 kV (continuidad de servicio ante fallas de línea), hay un desfase de 2 horas (−60°) y es necesario unirlas **a través de un transformador Dd2**.

### Conexión en paralelo de transformadores trifásicos

Deben cumplirse las mismas condiciones que en monofásicos, más una:

1. Tensiones de línea primarias nominales aproximadamente iguales.
2. Razones de transformación `V_LL1/V_LL2` iguales.
3. Impedancias en **por unidad sobre su propia base** similares.
4. **Mismo desfase** (la diferencia de tensión en vacío entre los terminales secundarios que se unirán debe ser nula).


*Regla del reloj en paralelo:* se pueden conectar dos transformadores si sus horas son de la **misma familia** (ambas pares o ambas impares) y, tras **reordenar fases** (cada permutación cíclica suma 4 horas), quedan en la **misma hora**. Ejemplo (Fig. 14 de la clase): un **Dy1** con un **Yd9**: con las primarias a`, b`, c` unidas, `V_a''` del A está en la 1 y el del B en la 9; permutando fases de B (9 + 4 = 13 ≡ 1) el desfase es nulo, y se unen **a''A con b''B, b''A con c''B y c''A con a''B**. Un Yy0 con un Yd1 **no** puede ir en paralelo (familias distintas: ninguna permutación o inversión lo corrige).

## 4. Sistema por unidad trifásico

Se trabaja con el circuito equivalente de **una fase**. Con la potencia aparente trifásica dada:

```
S_fase,base = S_3φ,base / 3
I_L,base    = S_3φ,base / (√3 · V_LL,base)
Z_base      = 3 · V_fase,base² / S_3φ,base = V_LL,base² / S_3φ,base
Z_ohm       = Z_pu · Z_base          Z_pu = Z_ohm / Z_base
```

- Las bases habituales son los **valores nominales de placa** (kVA/MVA trifásicos y kV de línea).
- La impedancia en pu **no depende de la conexión** (Y o Δ); lo que cambia es la tensión de enrollado que se usa para la `Z_base` en ohm.
- **Cambio de base:** `Z_pu,nueva = Z_pu,vieja · (V_base,vieja² / S_base,vieja) · (S_base,nueva / V_base,nueva²)`.
- **Regulación de un banco trifásico:** basta calcularla para una fase (las tensiones de una fase son de fase):

```
Reg = (V_fase1 − V'_fase2) / V'_fase2 × 100 %
V_fase1 = a·V_fase2 + R_eq·I_fase + jX_eq·I_fase
```

donde `V'_fase2` es el voltaje de fase del secundario referido al primario. Con `Z_pu` y carga nominal: `V_1,pu = 1 + Z_pu · I_pu`, con `I_pu = 1∠−θ`.

## 5. Receta para problemas de transformadores trifásicos

1. Interprete la placa (razón de enrollados vs. tensiones de línea) y calcule `a`.
2. Para cada conexión, calcule la tensión secundaria de línea: `V_LL2 = V_LL1·k/a`.
3. Compare con la tensión requerida por la carga y elija la(s) conexión(es) adecuadas.
4. **Corriente nominal en el primario** (de línea): `I_L1,nom = S_nom / (√3 · V_LL1)`.
5. **Corriente de la carga referida al primario:** con `S_carga = P/cosφ`, `I_carga,1 = S_carga / (√3 · V_LL1)`.
6. Verifique que `S_carga ≤ S_nom` (equivale a `I_carga ≤ I_nom`).
7. Regulación y eficiencia: circuito por fase, o en por unidad con `I_pu = S_carga / S_nom`.

---

# PARTE B — MÁQUINA DE INDUCCIÓN

## 6. Construcción (motor de inducción jaula de ardilla)

- **Estator:** acero laminado (reduce pérdidas por corrientes parásitas) con ranuras donde va el **devanado trifásico** que genera el campo giratorio.
- **Rotor jaula de ardilla:** barras de aluminio o cobre unidas por **anillos extremos**; diseño robusto, de bajo mantenimiento. No tiene conexión eléctrica con el exterior.
- Otras partes: carcasa, eje, rodamientos y ventilador.
- Rotor devanado (menos común): devanado con anillos rozantes, que permite insertar resistencia externa.

## 7. Campo magnético giratorio

Tres bobinas separadas 120° en el estator, alimentadas con **tres corrientes iguales en magnitud y desfasadas 120°**, producen un campo cuyo **módulo es constante** (`1,5 B_máx`) y que **gira** a la velocidad angular de las corrientes.

![Animación: campo magnético giratorio](img/campo_giratorio.svg)

```
f_e = n_m · P / 120          (n_m en r/min, P = número de polos)
ω_e = (P/2) · ω_m
```

- Con 2 polos, un ciclo eléctrico equivale a una vuelta del campo; con `P` polos, una vuelta equivale a `P/2` ciclos.
- Para **invertir el sentido de giro** basta intercambiar las conexiones de **dos** de las tres fases.
- Principio de operación: el campo del estator `B_S` induce corrientes en las barras del rotor (Faraday); estas producen `B_R` e interactúan con `B_S`: `τ = k·B_R × B_S`. El rotor «persigue» al campo giratorio.

## 8. Velocidad síncrona y deslizamiento

```
n_s = 120·f_e / P                      (velocidad del campo, r/min)
n_des = n_s − n_m                      (velocidad de deslizamiento)
s = (n_s − n_m) / n_s = (ω_s − ω_m) / ω_s
n_m = (1 − s)·n_s        ω_m = (1 − s)·ω_s
f_r = s · f_e            (frecuencia en el rotor)
E_r = s · E_R0           X_r = s · X_R0
```

| Situación | `n_m` | `s` | `f_r` | Voltaje inducido en el rotor |
|---|---|---|---|---|
| **Rotor detenido / bloqueado** | 0 | **1** | `f_e` | máximo (`E_R0`) |
| **Sincronismo** (ideal, sin carga) | `n_s` | **0** | 0 | 0 → par nulo |
| Operación normal (plena carga) | ≈ 0,95–0,99 `n_s` | 0,01–0,05 | 0,6–3 Hz | pequeño |

- El rotor **nunca** alcanza exactamente `n_s` (sin movimiento relativo no hay voltaje inducido ni par).
- Potencia mecánica del eje: `P = τ·ω_m`. En unidades prácticas: `1 hp = 746 W`.

## 9. Circuito equivalente por fase

El estator es el «primario» y el rotor el «secundario» (como en el transformador), pero la frecuencia del rotor depende de `s`. Se refiere todo al estator con la relación efectiva `a_ef`:

```
R'₂ = a_ef²·R₂        X'₂ = a_ef²·X₂
```

![Circuito equivalente por fase de la máquina de inducción](img/circuito_MI.svg)

- `R₁`: pérdidas en el cobre del estator. `X₁`: flujo de dispersión del estator.
- Rama paralela: `R_c` (= `r_p`, pérdidas en el núcleo) y `X_m` (magnetización).
- Rotor: `jX'₂` y `R'₂/s`. Toda la dependencia de la velocidad se concentra en la resistencia **variable** `R'₂/s = R'₂ + R'₂(1−s)/s`.
- `R'₂`: pérdidas del cobre del rotor. `R'₂(1−s)/s`: **carga mecánica** equivalente (potencia convertida).
- En la práctica no se pueden medir `a_ef`, `R₂`, `X₂`, pero sí `R'₂` y `X'₂` mediante pruebas.

## 10. Potencia, pérdidas, par y eficiencia

![Flujo de potencia del motor de inducción](img/flujo_potencia_MI.svg)

```
P_ent   = √3·V_L·I_L·cosθ = 3·V_φ·I₁·cosθ
P_PCE   = 3·I₁²·R₁                   (cobre del estator)
P_núcleo= 3·V₁²/r_p ≈ 3·E₁²/R_c      (pérdidas en el núcleo)
P_EH    = P_ent − P_PCE − P_núcleo = 3·I'₂²·R'₂/s       (potencia en el entrehierro)
P_PCR   = 3·I'₂²·R'₂ = s·P_EH         (cobre del rotor)
P_conv  = P_EH − P_PCR = (1−s)·P_EH = 3·I'₂²·R'₂(1−s)/s
P_sal   = P_conv − P_FyR − P_misc    (potencia en el eje)

τ_ind   = P_conv/ω_m = P_EH/ω_s     (ω_s es constante: el par se calcula con la potencia del entrehierro)
τ_carga = P_sal/ω_m
η = P_sal / P_ent × 100 %
```

- Con `s` pequeño, casi toda la potencia del entrehierro pasa al eje; las pérdidas del rotor son `s·P_EH`.
- `I'₂` se obtiene del circuito equivalente. Ante un problema con deslizamiento dado:
  1. Calcular `Z_rotor = R'₂/s + jX'₂`.
  2. Combinar con la rama paralela (`R_c ∥ jX_m`) y sumar `R₁ + jX₁`.
  3. `I₁ = V_φ / Z_total`; el factor de potencia es `cos(arg Z_total)` (en atraso).
- Si el estator está en Y: `V_φ = V_LL/√3` e `I₁ = I_L`. Si está en Δ: `V_φ = V_LL` e `I₁ = I_L/√3`.

## 11. Pruebas para determinar los parámetros

Son análogas a las pruebas del transformador (norma IEEE 112 para el detalle).

### 11.1 Prueba de CC (resistencia del estator `R₁`)

Se aplica CC entre dos terminales del estator (corriente cercana a la nominal) y se mide `V_CC`, `I_CC`. La reactancia es cero y el rotor no induce corriente.

```
Estator en Y:  R₁ = V_CC / (2·I_CC)       (la corriente pasa por dos fases en serie)
Estator en Δ:  R₁ = 3·V_CC / (2·I_CC)
```

### 11.2 Prueba en vacío (rama paralela `R_c`, `X_m`)

- Sin carga mecánica, con **tensión y frecuencia nominales**; `s ≈ 0`, por lo que `R'₂(1−s)/s` es enorme y casi toda la corriente `I₀` circula por la rama paralela.
- Se mide `V₁` (de fase), `I₀` y `P₀` (**por fase**; si el dato es trifásico, dividir por 3):

```
S₀ = V₁·I₀      Q₀ = √(S₀² − P₀²)
r_p = V₁² / P₀      x_m = V₁² / Q₀            (aproximación del curso)
```

- Variante de Chapman: `Z_eq ≈ V₁/I₀ ≈ X₁ + X_m` (si se conoce `X₁`), y `P₀ = 3·I₀²·R₁ + P_rot`, donde las **pérdidas rotacionales** `P_rot = P_núcleo + P_FyR + P_misc`.
- Las **pérdidas en el núcleo** (aproximación del curso): `P_núcleo,fase = V₁² / r_p` y `P_núcleo,3φ = 3·V₁²/r_p`, que resulta igual a `P₀` por fase; Chapman las expresa con `E₁` (`3·E₁²/R_c`) y, si el problema no las separa de la fricción, `P_rot = P₀ − 3·I₀²·R₁`.

### 11.3 Prueba de rotor bloqueado (rama serie)

- Se detiene el rotor (`s = 1`) y se aplica **tensión reducida** hasta que `I₁` ≈ corriente nominal. La rama paralela se desprecia y queda solo la serie.
- Con `V_φ`, `I₁` y `P_cc` (**por fase**):

```
R_RB = P_cc / I₁²          (= R₁ + R'₂)
Z_RB = V_φ / I₁
X_RB,prueba = √(Z_RB² − R_RB²)      (= X₁ + X'₂ a la frecuencia de la prueba)
R'₂ = R_RB − R₁
```

- **Corrección por frecuencia.** Si la prueba se hizo a una frecuencia `f_prueba` distinta de la nominal (el estándar recomienda ≤ 25 % de `f_nom`, para que el rotor vea una frecuencia parecida a la de operación), las reactancias se escalan porque `X ∝ f`:

```
X_RB(f_nom) = X_RB,prueba · (f_nom / f_prueba)         R no se escala
```

- **Reparto de la reactancia.** No hay forma directa de separar `X₁` y `X'₂`; en la práctica se usa la regla:

| Diseño del rotor | `X₁` | `X'₂` |
|---|---|---|
| Rotor devanado, clases A y D | 0,5 `X_RB` | 0,5 `X_RB` |
| Clase B | 0,4 `X_RB` | 0,6 `X_RB` |
| Clase C | 0,3 `X_RB` | 0,7 `X_RB` |

(Si el enunciado no indica nada, use 0,5/0,5; en las ecuaciones del par solo importa la suma `X₁ + X'₂`.)

## 12. Relación par–velocidad

### 12.1 Expresión del par

```
τ_ind = 3·I'₂²·(R'₂/s) / ω_s
I'₂ = V_φ / [ (R₁ + R'₂/s) + j(X₁ + X'₂) ]            (rama paralela despreciada)
```

**Método usado en el curso (circuito completo, sin Thévenin):** para un `s` dado (en particular `s = 1` en la partida):

```
Z_p     = R_c ∥ jX_m                       Z_r = R'₂/s + jX'₂
Z_eq    = (R₁ + jX₁) + ( Z_p ∥ Z_r )
I₁      = V_φ / Z_eq
I'₂     = I₁ · Z_p / ( Z_p + Z_r )          (divisor de corriente)
τ_ind   = 3 · I'₂² · (R'₂/s) / ω_s
```

Alternativamente, con el equivalente de **Thévenin** (visto desde el rotor, se incluye `X_m`):

```
V_TH = V_φ · X_m / √( R₁² + (X₁ + X_m)² )
Z_TH = R_TH + jX_TH ≈ jX_m·(R₁ + jX₁) / ( R₁ + j(X₁ + X_m) )

τ_ind(s) = 3·V_TH²·(R'₂/s) / { ω_s · [ (R_TH + R'₂/s)² + (X_TH + X'₂)² ] }

s_máx  = R'₂ / √( R_TH² + (X_TH + X'₂)² )
τ_máx  = 3·V_TH² / { 2·ω_s · [ R_TH + √( R_TH² + (X_TH + X'₂)² ) ] }
```

- `τ_máx` **no depende** de `R'₂`; `s_máx` es proporcional a `R'₂` (aumentar `R'₂` desplaza el par máximo hacia velocidades más bajas).
- **Par de partida** (`s = 1`), con la rama paralela despreciada:

```
τ_partida = 3·V_φ²·R'₂ / { ω_s·[ (R₁ + R'₂)² + (X₁ + X'₂)² ] }
```

(Si se incluye `X_m`, use la expresión de `τ_ind` con `s = 1`.)

### 12.2 La curva

![Curva par–velocidad del motor de inducción](img/curva_par_velocidad.svg)

| Zona | Condición | Características |
|---|---|---|
| **Motor – arranque** | `s ≈ 1` (`n ≈ 0`) | Corriente alta; par de partida cercano al nominal o algo mayor. |
| **Motor – operación estable** | `s ≈ 0,01–0,05` | El par es casi **lineal** con `s` y proporcional a la carga. |
| **Sobrecarga** | hasta `τ_máx` | Par máximo (de desviación), ≈ 2 a 3 veces el nominal; pasado ese punto el motor pierde estabilidad. |
| **Freno (contracorriente)** | `s > 1` (gira contra el campo) | El par frena. Intercambiar dos fases invierte el campo y sirve para detener el motor. |
| **Generador** | `n > n_s` (`s < 0`) | El par se invierte: la máquina convierte potencia mecánica en eléctrica. |

### 12.3 Propiedades a recordar

- A velocidad síncrona el par inducido es **cero**.
- Entre vacío y plena carga la curva es casi una recta, porque `R'₂/s ≫ X'₂`: la corriente y el par crecen proporcionalmente a `s`.
- Para un `s` dado, el par es proporcional a **`V²`** (base del control de velocidad por tensión).
- El par de partida es ligeramente superior al par a plena carga.

---

# EJEMPLOS RESUELTOS

## Ejemplo 1 — Tensiones según la conexión (datos propios)

Transformador trifásico de 100 kVA con razón de enrollados `13 200 V / 400 V` (`a = 33`), alimentado por una línea de 13,2 kV (línea–línea).

| Conexión | `k` | `V_LL2 = 13 200·k/33` |
|---|---|---|
| Y–Y | 1 | 400 V |
| Δ–Δ | 1 | 400 V |
| Y–Δ | 1/√3 | 231 V |
| Δ–Y | √3 | 693 V |

- Corriente nominal en el primario (de línea): `I_L1,nom = 100 000 / (√3·13 200) = 4,37 A`. La corriente de enrollado es `I_L1/√3 = 2,52 A` si el primario es Δ, y `4,37 A` si es Y.
- Corriente de una carga de 60 kVA referida al primario: `I = 60 000 / (√3·13 200) = 2,62 A` (menor que la nominal: el transformador la soporta).

## Ejemplo 2 — Por unidad y regulación (Clase 12; Chapman 2.10)

Transformador de distribución de 50 kVA, 13 800 / 208 V, Δ–Y, con `R_eq = 1 %` y `X_eq = 7 %` (pu). Carga: nominal con FP 0,8 en atraso.

1. Primario en Δ ⇒ `V_fase = V_LL = 13 800 V`.
   `Z_base = 3·13 800² / 50 000 = 11 426 Ω`.
2. `Z_eq = (0,01 + j0,07)·11 426 = 114,3 + j799,8 Ω` (lado de alta tensión).
3. Corriente de fase nominal: `I_fase = 50 000 / (3·13 800) = 1,208 A`, `∠ −36,87°`.
4. `V_fase1 = 13 800∠0° + (114,3 + j799,8)·1,208∠−36,87° = 14 490 + j690 ≈ 14 506∠2,73° V`.
5. `Reg = (14 506 − 13 800)/13 800 × 100 = 5,1 %`.
   *En pu*: `V_1 = 1 + (0,01 + j0,07)(0,8 − j0,6) = 1,050 + j0,050 = 1,051` ⇒ **5,1 %**.

## Ejemplo 3 — Deslizamiento y par (Clase 14)

Motor de inducción de 208 V, 10 hp, 4 polos, 60 Hz, Y, con deslizamiento a plena carga de 5 %.

1. `n_s = 120·60/4 = 1800 r/min`.
2. `n_m = (1 − 0,05)·1800 = 1710 r/min`.
3. `f_r = s·f_e = 0,05·60 = 3 Hz`.
4. `τ_carga = P_sal/ω_m = (10·746 W) / (1710·2π/60) = 7460 / 179,1 = 41,7 N·m`.

## Ejemplo 4 — Parámetros, punto de operación y partida (datos propios)

Motor jaula de ardilla, Y, **460 V (línea)**, 60 Hz, 4 polos. Resultados de las pruebas:

- **CC:** se obtiene `R₁ = 0,12 Ω`.
- **Vacío** (460 V, 60 Hz): `I₀ = 14 A`, `P₀ = 1,1 kW` (trifásica).
- **Rotor bloqueado a 15 Hz:** `V_LL = 38 V`, `I = 60 A`, `P = 3,0 kW` (trifásica).

**1. Rama paralela** (por fase: `V₁ = 460/√3 = 265,6 V`, `P₀/3 = 367 W`):
`S₀ = √3·460·14 = 11,15 kVA`, `Q₀ = √(11 154² − 1100²) = 11 100 VAr` ⇒ `Q₀/3 = 3700 VAr`.
`r_p = 265,6²/367 = 192 Ω`, `x_m = 265,6²/3700 = 19,1 Ω`.

**2. Rama serie** (por fase: `V_φ = 38/√3 = 21,94 V`, `P/3 = 1000 W`):
`R_RB = 1000/60² = 0,278 Ω`; `Z_RB = 21,94/60 = 0,366 Ω`; `X_RB(15 Hz) = √(0,366² − 0,278²) = 0,238 Ω`.
Corrección por frecuencia: `X_RB(60 Hz) = 0,238 · 60/15 = 0,951 Ω`.
`R'₂ = 0,278 − 0,12 = 0,158 Ω`; `X₁ = X'₂ = 0,951/2 = 0,476 Ω` (regla 0,5/0,5).

**3. Punto de operación con `s = 3 %`** (circuito en T: `R₁ + jX₁` en serie; `R_c ∥ jX_m` ∥ rotor):
- `Z_rotor = 0,158/0,03 + j0,476 = 5,26 + j0,476 Ω`.
- `Z_total ≈ 4,69 + j2,12 Ω ≈ 5,15∠24,3° Ω`.
- `I₁ = 265,6/5,15 ≈ 51,6 A`, `FP = cos 24,3° ≈ 0,912` (en atraso).
- `P_ent = 3·265,6·51,6·0,912 ≈ 37,5 kW`.
- `P_PCE = 3·51,6²·0,12 ≈ 0,96 kW`; `E₁ ≈ 250,6 V` ⇒ `P_núcleo = 3·250,6²/192 ≈ 0,98 kW`.
- `P_EH = 37,5 − 0,96 − 0,98 ≈ 35,5 kW` (verificación: `3·I'₂²·R'₂/s` con `I'₂ = 47,4 A` ⇒ 35,5 kW).
- `P_PCR = 0,03·35,5 ≈ 1,07 kW`; `P_conv = 34,5 kW`.
- Con la aproximación del curso, `r_p` ya incluye **todas** las pérdidas medidas en vacío (núcleo + fricción y ventilación); no se descuenta otra pérdida mecánica, de modo que `P_sal ≈ P_conv ≈ 34,5 kW` (≈ 46 hp).
- `ω_s = 188,5 rad/s`, `n_m = 1746 r/min` (`ω_m = 182,8 rad/s`):
  `τ_ind = 35 530/188,5 ≈ 188,5 N·m`, `τ_carga = 34 470/182,8 ≈ 188,5 N·m`.
- `η = 34,47/37,47 ≈ 92 %`.

**4. Par de partida y par máximo:**
- Aproximación despreciando `X_m`: `τ_partida = 3·265,6²·0,158 / {188,5·[(0,278)² + (0,951)²]} ≈ 181 N·m`.
- Con el método del curso (circuito completo en `s = 1`): `Z_p = r_p ∥ jx_m = 1,87 + j18,9 Ω`, `Z_eq = 0,271 + j0,939 Ω`, `I₁ = 265,6/0,978 ≈ 272 A`, `I'₂ = I₁·Z_p/(Z_p + Z_r) ≈ 265 A` y `τ_partida = 3·I'₂²·R'₂/ω_s ≈ 176 N·m`.
- Con Thévenin (`V_TH ≈ 259 V`, `Z_TH ≈ 0,114 + j0,464 Ω`): `τ_partida ≈ 176 N·m`, `s_máx ≈ 0,17`, `τ_máx ≈ 504 N·m` (≈ 2,7 veces el par nominal), valores que se usan en la figura de la curva par–velocidad.

---

## 13. Errores comunes

- Confundir `s = 1` (rotor detenido o bloqueado) con `s = 0` (velocidad síncrona).
- Usar el valor **trifásico** de `P` en las fórmulas por fase (hay que dividir por 3), o la tensión de línea en lugar de la de fase.
- Olvidar la **corrección por frecuencia** de las reactancias en la prueba de rotor bloqueado (`X ∝ f`, `R` no cambia).
- Usar `R₂` sin restar `R₁`: `R'₂ = R_RB − R₁`.
- Confundir potencia convertida con potencia en el eje (restar `P_FyR` y `P_misc`) y `τ_ind` con `τ_carga`.
- En trafos: confundir la razón de enrollados `a` con la razón de tensiones de línea (difieren en `√3` en Y–Δ y Δ–Y).
- Olvidar que la corriente de enrollado en Δ es `I_L/√3`.
- Mezclar bases: en pu, `Z_base = V_LL²/S_3φ` con **tensión de línea y potencia trifásica**.

## 14. Preguntas de autoevaluación

1. ¿Por qué un transformador de distribución es Δ–Y y no Δ–Δ? ¿Y por qué se usa Y–Y en tensiones muy altas?
2. Un transformador Yd7: ¿qué significan sus letras y su número? ¿Cuál es el desfase entre `V_AT` y `V_BT`?
3. Dos transformadores: un Dy1 y un Yd9; ¿pueden conectarse en paralelo? ¿Qué fases hay que unir? ¿Y un Yy0 con un Yd1?
3b. ¿Qué grupos de conexión se obtienen del Yy0 con permutaciones cíclicas y con inversión de polaridad? Dos barras llegan por caminos Yd1+Yd1 y Yd5+Yd6+Yd1: ¿qué transformador las une?
4. ¿Cuál es la velocidad síncrona de un motor de 6 polos a 50 Hz? ¿Y la frecuencia del rotor si gira a 960 r/min?
5. Si el rotor de un motor de inducción alcanzara la velocidad síncrona, ¿qué ocurriría con el par y por qué?
6. En una prueba de rotor bloqueado a 15 Hz se obtuvo `R_RB = 0,28 Ω` y `X_RB = 0,24 Ω`, y de la prueba de CC `R₁ = 0,12 Ω`. ¿Cuánto vale `X_RB` a 60 Hz? ¿Y `R'₂`?
7. ¿Qué parámetros del circuito equivalente se obtienen de la prueba en vacío y cuáles de la de rotor bloqueado?
8. ¿Cómo cambia la curva par–velocidad al duplicar `R'₂`? ¿Y al reducir la tensión al 80 %?
9. ¿Por qué `P_PCR = s·P_EH`? ¿Qué le pasa a la eficiencia del motor cuando `s` aumenta?

---

## Referencias

- Chapman, S. *Máquinas Eléctricas*, 5ª ed. (español): Cap. 2 (2.6, 2.10) y Cap. 6 (6.1–6.5, 6.11).
- Chapman, S. *Electric Machinery Fundamentals*, 4ª ed. (inglés): cap. *Transformers* y *Induction Motors*.
- Clase 10 (designación normalizada y grupos de conexión; material propio del curso, no está en Chapman) y clases 10 a 17: transformadores trifásicos, conexión, sistema por unidad, máquinas de inducción I–II, circuito equivalente, cálculo de parámetros, relación par–velocidad.
