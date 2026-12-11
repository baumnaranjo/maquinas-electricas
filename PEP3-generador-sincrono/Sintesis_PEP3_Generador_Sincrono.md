# Síntesis PEP3 — Generador síncrono

**Máquinas Eléctricas – Conversión de Energía Eléctrica**
Fuente principal: Chapman, *Máquinas Eléctricas* (5ª ed. en español), **Capítulo 4, pp. 147–199** (equivalente en la 4ª ed. en inglés: *Synchronous Generators*, cap. 5). Apoyo: clases 18–21 (Generador síncrono I–IV).

> **Convención de este documento:** todo es **por fase** y con carga **balanceada**, salvo que se indique lo contrario. Se modela el rotor como **cilíndrico** (polos no salientes); el efecto de polos salientes queda fuera del curso.

---

## 0. Qué entra y qué no entra en la PEP3

| Entra | No entra (en esta síntesis) |
|---|---|
| Construcción, tipos de rotor, excitación (Cap. 4.1) | Operación en paralelo / sincronización (4.9) |
| Velocidad y frecuencia (4.2) | Transitorios, cortocircuito súbito, estabilidad transitoria (4.10) |
| Voltaje interno generado (4.3) | Polos salientes, ejes d–q (Apéndice C) |
| Circuito equivalente y diagrama fasorial (4.4–4.5) | Cargas desbalanceadas |
| Potencia, pérdidas, eficiencia y par (4.6) | |
| Ensayos de vacío, cortocircuito y resistencia DC; SCR (4.7) | |
| Operación aislada, regulación de voltaje, ajuste de `I_F` (4.8) | |
| Valores nominales y curva de capacidad (4.11) | |

---

## 1. Construcción

- **Rotor** = devanado de **campo** (alimentado con CC, o imán permanente) → crea el campo `B_R`. **Estator** = devanado de **armadura** (inducido) → aquí se induce el voltaje trifásico.
- Un motor primario (turbina, diésel) hace girar el rotor → campo magnético giratorio → voltajes trifásicos en el estator.
- **Tipos de rotor**
  - **No saliente (cilíndrico):** 2 o 4 polos, alta velocidad (turbogeneradores de vapor).
  - **Saliente:** 4 o más polos, baja velocidad (centrales hidráulicas).
- Rotor laminado para reducir pérdidas por corrientes parásitas.
- **¿Cómo se alimenta el campo (que gira)?**
  1. **Anillos rozantes y escobillas** desde fuente CC externa. Desventajas: mantenimiento y caída de tensión en escobillas. Usado en máquinas pequeñas (es lo más barato).
  2. **Excitatriz sin escobillas (brushless):** pequeño generador CA con **campo en el estator** y **armadura en el rotor**; su salida trifásica se rectifica (rectificador también en el eje) y alimenta el campo principal. Se controla `I_F` principal ajustando la corriente de campo de la excitatriz. Sin contacto mecánico → menos mantenimiento.
  3. **Excitador piloto:** pequeño generador de imanes permanentes en el eje que alimenta el campo de la excitatriz → el generador no necesita potencia eléctrica externa.

---

## 2. Velocidad de rotación

```
n_s = 120 · f_e / P          (n_s en r/min, f_e en Hz, P = nº de polos)
ω_m = 2π · n_s / 60          (rad/s)
```

- La frecuencia eléctrica está **atada** a la velocidad mecánica: por eso el motor primario debe mantener **velocidad constante** sin importar la carga.
- Ejemplos: 2 polos, 60 Hz → 3600 r/min. 4 polos, 50 Hz → 1500 r/min. 4 polos, 60 Hz → 1800 r/min.

---

## 3. Voltaje interno generado `E_A`

```
E_A = K · φ · ω
```

- `K` depende de la construcción. `φ` depende de la corriente de campo `I_F`.
- Gráfico `E_A` vs `I_F` = **curva de magnetización / característica de circuito abierto (OCC)**: lineal al inicio (línea de entrehierro) y luego se **satura**.
- Con `ω` constante: **`E_A ∝ φ ∝ I_F`** (en la zona lineal). Subir `I_F` sube `E_A`.
- **Cambio de frecuencia:** el flujo máximo está limitado. Un generador de 60 Hz operado a 50 Hz debe **reducir su voltaje a 50/60 = 83,3 %** (y al revés para 50 → 60 Hz).

---

## 4. Circuito equivalente por fase

### 4.1 Origen de `X_S`

`V_φ` (voltaje en terminales de la fase) es distinto de `E_A` cuando circula corriente por la armadura, por:

1. **Reacción de armadura:** la corriente del estator crea su propio campo `B_S` que distorsiona el del rotor. Se modela como `E_estat = −jX·I_A`.
2. **Autoinductancia** de las bobinas del estator, `X_A`.
3. **Resistencia** de las bobinas, `R_A`.

Se combinan reacción de armadura y autoinductancia en la **reactancia síncrona**:

```
X_S = X + X_A
V_φ = E_A − R_A·I_A − jX_S·I_A      ⇔      E_A = V_φ + R_A·I_A + jX_S·I_A
```

- Observación práctica: normalmente `X_S ≫ R_A`, por lo que `R_A` se desprecia en análisis **cualitativos**; para resultados **numéricos** se incluye.
- **Circuito por fase:** fuente `E_A` en serie con `R_A` y `jX_S`, que alimenta la carga a `V_φ`. El circuito de campo (`R_F`, `L_F`, fuente CC) es independiente y solo fija `E_A`.

![Circuito equivalente por fase del generador síncrono](img/circuito_equivalente.svg)

### 4.2 Conexión del estator (¡error clásico!)

| | **Y (estrella)** | **Δ (delta)** |
|---|---|---|
| Voltaje | `V_T = √3 · V_φ` | `V_T = V_φ` |
| Corriente | `I_L = I_A` | `I_L = √3 · I_A` |

`V_T` = voltaje de línea en terminales; `V_φ`, `I_A` = voltaje y corriente **de fase** del generador.
**Carga en Δ conectada a generador en Y:** convertir la carga a su equivalente en Y: `Z_Y = Z_Δ / 3` antes de resolver el circuito por fase.

---

## 5. Diagrama fasorial

Se toma `V_φ` como referencia (`∠0°`). Se parte de `V_φ`, se suma `R_A·I_A` (en fase con `I_A`) y luego `jX_S·I_A` (adelantado 90° respecto de `I_A`); el resultado es `E_A`.

- **Ángulo de par (interno) `δ`:** ángulo entre `E_A` y `V_φ`. Es proporcional a la potencia entregada.
- **Ángulo `θ`:** ángulo entre `V_φ` e `I_A` (ángulo del factor de potencia).
- **Ángulo `γ`:** ángulo entre `E_A` e `I_A` (`γ = θ + δ` para carga en atraso).

**Animación:** `V_φ` y `E_A` giran a la misma velocidad angular; el ángulo de par `δ` entre ellos se mantiene fijo (eso es "síncrono"). A la derecha, la proyección de cada fasor es la señal senoidal en el tiempo.

![Animación: fasores girando y su proyección senoidal](img/animacion_fasores.svg)

| Carga | `I_A` respecto de `V_φ` | `E_A` necesario (mismo `V_φ`, mismo `|I_A|`) | Si `I_F` queda fija, el voltaje terminal… |
|---|---|---|---|
| **FP en atraso** (inductiva) | atrasada | **mayor** | **baja** bastante |
| **FP unitario** (resistiva) | en fase | intermedio | baja un poco |
| **FP en adelanto** (capacitiva) | adelantada | **menor** | **sube** |

Consecuencia: para mantener el mismo `V_T`, una carga **en atraso** exige **más `I_F`** que una carga en adelanto.

![Diagramas fasoriales para FP en atraso, unitario y en adelanto](img/fasorial_fp.svg)

---

## 6. Potencia, pérdidas, eficiencia y par

### 6.1 Potencias de salida (trifásicas)

```
P_sal = 3·V_φ·I_A·cosθ = √3·V_L·I_L·cosθ
Q_sal = 3·V_φ·I_A·senθ = √3·V_L·I_L·senθ
S     = 3·V_φ·I_A      = √3·V_L·I_L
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

```
P_entr = P_sal + 3·I_A²·R_A + P_núcleo + P_fricción/vent. (+ dispersas, si las dan)
η = P_sal / P_entr × 100 %
τ_ap = P_entr / ω_m          (par que debe aplicar el motor primario en el eje)
τ_ind = P_conv / ω_m
```

- Las pérdidas del circuito de campo `I_F²·R_F` se incluyen **solo si el enunciado las pide/da**. En los problemas del curso, normalmente se desprecian.
- Las pérdidas mecánicas y de núcleo suelen darse **a la frecuencia nominal** (p. ej. 60 Hz); si la máquina opera a otra frecuencia, el enunciado dirá cómo ajustarlas.

### 6.3 Potencia con `R_A` despreciable

```
P = 3·V_φ·E_A·senδ / X_S          τ_ind = 3·V_φ·E_A·senδ / (ω_m·X_S)
P_máx = 3·V_φ·E_A / X_S           (δ = 90°)   ← límite de estabilidad estática
```

- Con `V_φ` constante: `P ∝ I_A·cosθ ∝ E_A·senδ` y `Q ∝ I_A·senθ`. Útil para dibujar fasoriales cuando cambia la carga.
- En máquinas reales, `δ` a plena carga es típicamente **20°–30°**, por lo que la reserva de potencia/par instantáneo máximo es al menos el doble de la nominal.

---

## 7. Determinación de parámetros (ensayos)

Hay que hallar: relación `I_F`–`E_A`, `X_S` y `R_A`.

### 7.1 Ensayo de circuito abierto (OCC)

- Rotor a **velocidad nominal**, terminales abiertos, subir `I_F` desde 0 y medir `V_T`.
- Con `I_A = 0`: `E_A = V_φ`. Si la máquina es Y: **`E_A = V_T,oc / √3`**.
- Entrega la curva `E_A(I_F)`.

### 7.2 Ensayo de cortocircuito (SCC)

- Terminales en cortocircuito, subir `I_F` y medir `I_A` (= `I_L` en Y).
- Resulta una **recta**: con `V_φ = 0` el campo neto es muy pequeño, la máquina no se satura (`B_S` casi cancela `B_R`).
- Con los terminales en corto, `I_A = E_A / (R_A + jX_S)` → `|I_A| = E_A / √(R_A² + X_S²)`.

### 7.3 Reactancia síncrona

![Ensayos OCC y SCC para calcular X_S](img/occ_scc.svg)

Para **una misma corriente de campo** `I_F`:

```
Z_S = E_A(OCC) / I_A(SCC) = √(R_A² + X_S²)
X_S = √(Z_S² − R_A²)  ≈  E_A(OCC) / I_A(SCC)      (si R_A ≪ X_S)
```

- **Es aproximada** porque `E_A` viene de la OCC (puede estar saturada) e `I_A` de la SCC (no saturada).
- **Exacta en la zona lineal** (línea de entrehierro) → `X_S` **no saturada**. A mayor `I_F` (saturación) `X_S` disminuye.
- Usar el `X_S` calculado a la `I_F` más cercana a las condiciones de carga del problema (en general, la corriente de campo para la cual `I_A,sc` es la nominal → `X_S` saturada).

### 7.4 Resistencia del devanado (prueba DC)

Se aplica `V_DC` entre dos terminales con la máquina detenida y se mide `I_DC` (la reactancia es 0 en CC).

```
Y :  R_A = V_DC / (2·I_DC)          (la corriente pasa por dos fases en serie)
Δ :  R_A = (3/2)·V_DC / I_DC        (R_medida = R_φ ∥ 2R_φ = 2R_φ/3)
```

La resistencia en CA es algo mayor (efecto pelicular), pero esta aproximación es la usada en el curso.

### 7.5 Relación de cortocircuito (SCR)

```
SCR = I_F (para V_nom en vacío) / I_F (para I_nom en cortocircuito) = 1 / X_S,pu (saturada)
```

No agrega información nueva respecto de `X_S` saturada, pero se usa en la industria.

---

## 8. Sistema por unidad (p.u.)

Con bases trifásicas `S_base` y `V_base,L` (tensión de línea):

```
I_base = S_base / (√3·V_base,L)
Z_base = V_base,L² / S_base       (= 3·V_base,φ² / S_base)
X_S,pu = X_S / Z_base      R_A,pu = R_A / Z_base
```

- Normalmente las bases son los **valores nominales** de la placa (MVA y kV de línea).
- En p.u. el circuito equivalente es el mismo, con `V_φ`, `E_A`, `I_A` en p.u. (y `V_base,φ = 1,0 p.u.` a tensión nominal).
- Se convierte de vuelta: `X_real = X_pu · Z_base`.

---

## 9. Generador que opera solo (aislado)

Se supone velocidad constante y `I_F` constante (flujo constante) salvo que se indique.

### 9.1 Efecto de la carga con `I_F` constante

`E_A` es **constante**; lo que cambia es `V_φ`:

- Carga **en atraso** (+Q inductiva): `V_φ` y `V_T` **caen significativamente**.
- Carga a **FP unitario**: `V_φ` cae ligeramente.
- Carga **en adelanto** (−Q capacitiva): `V_φ` y `V_T` **suben**.
- **Rechazo de carga** (se desconecta la carga): `I_A → 0` ⇒ `V_φ = E_A`. Con `I_F` fija el voltaje terminal sube hasta `E_A`.

### 9.2 Regulación de voltaje

```
VR = (V_sc − V_pc) / V_pc × 100 %          (V_sc = E_A, voltaje sin carga a la misma I_F)
```

- Atraso → VR positiva y grande. FP unitario → VR positiva pequeña. Adelanto → VR puede ser **negativa**.

### 9.3 Control del voltaje terminal

Se corrige variando el **flujo**, es decir, `I_F` (ya que `f` debe permanecer constante):

`↓R_F → ↑I_F → ↑φ → ↑E_A → ↑V_φ y V_T`   (y al revés para bajar el voltaje).

Procedimiento para hallar la `I_F` requerida con carga: calcular `E_A = V_φ + R_A·I_A + jX_S·I_A` y leer `I_F` en la OCC (a la velocidad y frecuencia nominales).

---

## 10. Valores nominales y curva de capacidad

### 10.1 Valores de placa

Voltaje, frecuencia, velocidad, **potencia aparente (kVA/MVA)**, **factor de potencia**, corriente de campo, factor de servicio.

- La máquina se especifica en **kVA y no en kW** porque el calentamiento de la armadura es `3·I_A²·R_A`, **independiente del ángulo del factor de potencia**.
- `S_nom = 3·V_φ,nom·I_A,máx = √3·V_L,nom·I_L,máx`.
- Dos límites térmicos:
  - **Armadura:** `|I_A| ≤ I_A,nom`  → límite de kVA.
  - **Campo:** `I_F ≤ I_F,máx` → `E_A ≤ E_A,máx` (pérdidas `I_F²·R_F`). Esto fija el **FP nominal** (el generador puede operar con FP más atrasado pero entregando menos kVA).
- El eje es mecánicamente mucho más fuerte que el límite térmico en régimen permanente. Un generador puede entregar breve y temporalmente mucho más que su nominal (incluso hasta 300 %), pero la sobrecarga prolongada quema el aislamiento (clases A, B, F, H; regla empírica: +10 °C reduce a la mitad la vida útil).
- **Factor de servicio** = potencia máxima real / potencia nominal (p. ej. 1,15 → puede operar al 115 % indefinidamente).

### 10.2 Curva de capacidad (plano P–Q, `V_φ` constante en valor nominal)

Se obtiene del diagrama fasorial multiplicando los lados por `3V_φ/X_S`:

```
P = 3·V_φ·I_A·cosθ         Q = 3·V_φ·I_A·senθ
```

| Límite | Figura en el plano P–Q | Fórmula |
|---|---|---|
| **Corriente de armadura** (`|I_A| ≤ I_A,nom`) | Círculo con centro en el origen | Radio `S = 3·V_φ·I_A,nom` |
| **Corriente de campo** (`E_A ≤ E_A,máx`) | Círculo con centro en `Q = −3·V_φ²/X_S` | Radio `3·E_A,máx·V_φ / X_S` |
| **Potencia del motor primario** | Recta vertical | `P_máx,sal ≈ P_máx,entr − P_mec − P_núcleo` |
| (Estabilidad estática) | | `δ = 90°`, rara vez se acerca |

![Curva de capacidad del Ejemplo 4-8: límites de armadura, campo y motor primario](img/curva_capacidad.svg)

Punto de operación seguro: **dentro de todos los límites a la vez**.
Para el punto `(P, Q)` con `P` fijo: `Q_máx` se lee donde la recta `P = cte` corta el límite más restrictivo (a bajo `P` y mucha reactiva, suele mandar el campo; con mucho `P`, la armadura o el motor primario).
Para `P = 0`: `Q_máx = 3·E_A,máx·V_φ/X_S − 3·V_φ²/X_S`.

---

## 11. Receta paso a paso para problemas tipo PEP

**A. Datos de partida**
1. Identificar conexión del estator (Y o Δ) y pasar todo a **valores por fase** (`V_φ`, `I_A`).
2. Calcular `ω_m = 2π·(120 f/P)/60`.
3. Si la carga está en Δ y el generador en Y (o al revés), convertir la carga: `Z_Y = Z_Δ/3`.

**B. Dado `E_A` y carga → hallar `V_φ`, `I_A` (tipo problema 1 de la PEP3 2026-1)**
1. `I_A = E_A / (R_A + jX_S + Z_carga,Y)`.
2. `V_φ = I_A · Z_carga,Y`. `V_T = √3·V_φ` (Y).
3. Fasorial: `V_φ` como referencia, `R_A·I_A` en fase con `I_A`, `jX_S·I_A` a +90° de `I_A`, `E_A` es la suma.

**C. Dado `V_φ`, `I_A` y FP → hallar `E_A`, `δ`, `I_F`**
1. `θ = ± arccos(FP)` (− atraso, + adelanto) → `I_A = |I_A|∠(−θ)` (en atraso).
2. `E_A = V_φ + R_A·I_A + jX_S·I_A` → módulo y ángulo `δ`.
3. `I_F` desde la OCC con `E_A` (recordar `V_T,oc = √3·E_A` en Y).

**D. Potencia y eficiencia**
1. `P_sal = 3·V_φ·I_A·cosθ`.
2. `P_Cu = 3·I_A²·R_A`; `P_entr = P_sal + P_Cu + P_núcleo + P_mec`.
3. `η = P_sal/P_entr`; `τ_ap = P_entr/ω_m`.

**E. Parámetros a partir de ensayos (tipo problema 2 de la PEP3 2026-1)**
1. Elegir `I_F` y leer `V_T,oc` (OCC) e `I_sc` (SCC) **a esa misma `I_F`**.
2. `E_A = V_T,oc/√3` (Y) → `Z_S = E_A / I_sc` → `X_S = √(Z_S² − R_A²)`.
3. Pasar a p.u.: `Z_base = V_L,nom² / S_nom`; `X_S,pu = X_S/Z_base`; `R_A,pu = R_A/Z_base`.
4. Corriente nominal: `I_nom = S_nom / (√3·V_L,nom)`; con FP dado, `I_A = I_nom ∠∓arccos(FP)`.
5. Circuito en p.u.: `E_A,pu = V_pu + (R_A,pu + jX_S,pu)·I_pu` con `V_pu = 1∠0°`, `I_pu = 1∠−arccos(FP)` a plena carga.

**Errores comunes**
- Mezclar valores de **línea** y de **fase** (olvidar `√3`) y confundir Y con Δ.
- Usar `V_T` de línea en vez de `V_φ` al calcular `E_A`.
- Olvidar convertir la carga en Δ a Y (`/3`).
- Leer la OCC con `V_T` de línea sin dividir por `√3` (en Y).
- Calcular `X_S` con `E_A` e `I_sc` de **distinta** `I_F`.
- Olvidar que la **eficiencia** usa `P_entr = P_sal + todas las pérdidas` y que `τ_ap` usa `P_entr` (no `P_conv`).
- Signo del FP: **atraso → `I_A` retrasa a `V_φ`** (`E_A` es mayor); adelanto → `E_A` menor.

---

## 12. Ejemplos resueltos

### Ejemplo 1 — Ensayos para obtener `R_A` y `X_S` (Chapman, Ej. 4-1)

Generador de 200 kVA, 480 V, 50 Hz, Y, `I_F` nominal 5 A. Ensayos: `V_T,oc = 540 V` y `I_L,sc = 300 A` (a `I_F` nominal), y `10 V DC` entre dos terminales con `25 A`.

![Ejemplo 1: circuito equivalente con los valores obtenidos](img/ejemplo1_circuito.svg)

- `R_A = V_DC / (2·I_DC) = 10/(2·25) = 0,2 Ω`.
- `E_A = 540/√3 = 311,8 V`.
- `Z_S = 311,8/300 = 1,039 Ω` → `X_S = √(1,039² − 0,2²) = 1,02 Ω`.
- Si se desprecia `R_A`: `X_S = 311,8/300 = 1,04 Ω` → el error por despreciar `R_A` es mucho menor que el error por saturación.

### Ejemplo 2 — Generador alimentando una carga (Chapman, Ej. 4-2)

4 polos, 480 V, 60 Hz, **Δ**, `X_S = 0,1 Ω`, `R_A = 0,015 Ω`. Plena carga: 1200 A, FP 0,8 en atraso. Pérdidas mecánicas 40 kW, de núcleo 30 kW.

![Ejemplo 2: fasoriales a plena carga, FP 0,8 en atraso y en adelanto](img/ejemplo2_fasorial.svg)

1. `n = 120·60/4 = 1800 r/min`.
2. Δ: `V_φ = V_T = 480 V`; `I_A = 1200/√3 = 692,8 A`.
3. `E_A = 480∠0° + (0,015 + j0,1)·692,8∠−36,87° = 532∠5,3° V` → de la OCC, `I_F ≈ 5,7 A` (vacío a 480 V requería 4,5 A).
4. `P_sal = √3·480·1200·0,8 = 798 kW`; `P_Cu = 3·692,8²·0,015 = 21,6 kW`;
   `P_entr = 798 + 21,6 + 30 + 40 = 889,6 kW`; `η = 89,75 %`.
5. Si se desconecta la carga: `V_T` sube a `E_A = 532 V` (con `I_F` fija).
6. Con 1200 A y FP 0,8 **en adelanto**: `E_A = 451∠−7,1°` → `I_F ≈ 4,1 A`. Carga en atraso necesita **más** campo.

### Ejemplo 3 — Estilo PEP (generador en Y, carga en Δ)


13,8 kV, 50 MVA, 60 Hz, 4 polos. `E_A = 9526 V` (por fase), `X_S = 2,5 Ω`, `R_A = 0,2 Ω`. Carga balanceada en Δ de `21,75 + j10,14 Ω` por rama. Pérdidas mecánicas 1 MW y de núcleo 1,5 MW.

![Ejemplo 3: circuito por fase con la carga convertida a Y](img/ejemplo3_circuito.svg)

1. Generador en Y (9526·√3 = 16,5 kV de línea en vacío). Carga equivalente en Y: `Z_Y = (21,75 + j10,14)/3 = 7,25 + j3,38 Ω`.
2. `I_A = 9526 / [(0,2 + 7,25) + j(2,5 + 3,38)] = 9526 / (7,45 + j5,88) ≈ 1004 A`.
3. `V_φ = I_A·|Z_Y| ≈ 1004 · 8,0 ≈ 8,03 kV` → `V_T = √3·V_φ ≈ 13,9 kV`.
4. `P_sal = 3·I_A²·R_carga,Y = 3·1004²·7,25 ≈ 21,9 MW`; `P_Cu = 3·1004²·0,2 ≈ 0,60 MW`.
5. `P_entr = 21,9 + 0,60 + 1,0 + 1,5 ≈ 25,0 MW` → `η ≈ 87,6 %`.
6. `ω_m = 2π·1800/60 = 188,5 rad/s` → `τ_ap = 25,0 MW / 188,5 ≈ 133 kN·m`.
7. Fasorial: `V_φ` en 0°, `I_A` atrasada (carga inductiva), `E_A` mayor que `V_φ` y adelantada un `δ`.

![Ejemplo 3: diagrama fasorial](img/ejemplo3_fasorial.svg)

### Ejemplo 4 — Curva de capacidad (Chapman, Ej. 4-8, resumen)

6 polos, 480 V, 50 Hz, Y, 50 kVA FP 0,8 atraso, `X_S = 1,0 Ω`, turbina de 45 kW, pérdidas mecánicas 1,5 kW y de núcleo 1,0 kW.

- `V_φ = 277 V`; `I_A,máx = 50 kVA/(3·277) = 60 A`.
- Centro del círculo de campo: `Q = −3·277²/1,0 = −230 kVAR`.
- `E_A,máx = 277 + j1,0·60∠−36,87° = 317∠8,7° V` → radio `3·317·277/1,0 = 263 kVAR`.
- Límite del motor primario: `P_máx,sal ≈ 45 − 1,5 − 1,0 = 42,5 kW`.
- `Q_máx` a `P = 0`: `263 − 230 = 33 kVAR`.
- ¿56 A con FP 0,7 atraso? `P = 32,6 kW`, `Q = 33,2 kVAR` → dentro del círculo de armadura pero **fuera** del de campo → **no es seguro**.

---

## 13. Preguntas de autoevaluación

1. ¿Por qué un generador de 60 Hz, 2 polos gira a 3600 r/min y qué ocurre con la frecuencia si el motor primario se frena?
2. ¿Qué tres efectos explican que `V_φ ≠ E_A`? ¿Cuáles se agrupan en `X_S`?
3. Dibuje los fasoriales para FP atraso, unitario y adelanto con la misma `|V_φ|` e `|I_A|`. ¿En cuál se necesita mayor `I_F`?
4. Un generador está en vacío a 13,8 kV y se le conecta una carga en atraso sin tocar `I_F`. ¿Qué pasa con `V_T`? ¿Qué hace el operador para corregirlo?
5. ¿Por qué la SCC es una recta y la OCC no? ¿Por qué `X_S` calculado es solo aproximado?
6. ¿Por qué los generadores se especifican en kVA y no en kW?
7. ¿Qué límite aparece en la curva de capacidad cuando el generador entrega mucha potencia reactiva inductiva? ¿Y cuando entrega mucha potencia activa?
8. Un generador de 60 Hz, 480 V se llevará a operar a 50 Hz. ¿A qué voltaje máximo puede operar?

---

## Referencias

- Chapman, S. *Máquinas Eléctricas*, 5ª ed. (español), Cap. 4: 4.1–4.8 (pp. 147–173) y 4.11 (pp. 191–198). Ejemplos 4-1, 4-2, 4-8.
- Chapman, S. *Electric Machinery Fundamentals*, 4ª ed. (inglés), cap. *Synchronous Generators*.
- Clases 18 a 21, "Generador síncrono I–IV".
- Problemas tipo: PEP3 2026-1 (problemas 1 y 2).
