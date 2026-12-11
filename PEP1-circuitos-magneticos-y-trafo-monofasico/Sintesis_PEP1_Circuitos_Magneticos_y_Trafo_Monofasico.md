# Síntesis PEP1 — Circuitos magnéticos, Ley de Faraday y transformador monofásico

**Máquinas Eléctricas – Conversión de Energía Eléctrica**
Fuente principal: Chapman, *Máquinas Eléctricas* (5ª ed. en español), **Capítulo 1 (secciones 1.4 y 1.5)** y **Capítulo 2 (secciones 2.1 a 2.7)**. Apoyo: clases 1–9 (Introducción; Electromagnetismo y circuitos magnéticos I–III; Ley de Faraday y corrientes parásitas; Introducción a transformadores; Transformador ideal; Transformador real; Parámetros, regulación y eficiencia).

> **Convención de este documento:** transformador **monofásico**, régimen **sinusoidal permanente**, valores **rms** (efectivos) salvo que se indique lo contrario. Los núcleos se tratan como **lineales** (`μ` constante) salvo en la sección de histéresis.

---

## 0. Qué entra y qué no entra en la PEP1

| Entra | No entra (en esta síntesis) |
|---|---|
| Campo magnético, ley de Ampère, `B`, `H`, `φ`, `μ` (Cap. 1.4) | Transformadores trifásicos y conexiones (→ PEP2) |
| Circuitos magnéticos, reluctancia, analogía eléctrica, entrehierro | Autotransformadores y cambiadores de tomas (taps) |
| Histéresis y pérdidas en el núcleo | Fuerza sobre conductores y máquina lineal DC (Cap. 1.6–1.8) |
| Ley de Faraday, ley de Lenz, corrientes parásitas (Cap. 1.5) | Corriente de magnetización no lineal (armónicos de `I₀`) |
| Aspectos constructivos del transformador (núcleo laminado, devanados) | Transformadores de más de dos enrollados |
| Transformador ideal: relaciones `V`, `I`, `Z` y polaridad (2.3) | Cálculo detallado de pérdidas por corrientes parásitas |
| Transformador real y circuito equivalente (2.4–2.5) | |
| Ensayos de circuito abierto y cortocircuito (2.5) | |
| Regulación de voltaje y eficiencia (2.7) | |
| Sistema por unidad: introducción (2.6) | |

---

## 1. Magnitudes magnéticas y unidades

| Magnitud | Símbolo | Unidad | Relación |
|---|---|---|---|
| Intensidad de campo magnético | `H` | A·v/m | `∮ H·dl = N·i` (Ampère) |
| Densidad de flujo | `B` | T (= Wb/m²) | `B = μ·H` |
| Flujo magnético | `φ` | Wb | `φ = B·A` (si `B` es uniforme y perpendicular a `A`) |
| Fuerza magnetomotriz (fmm) | `ℱ` | A·v | `ℱ = N·i` |
| Reluctancia | `ℛ` | A·v/Wb | `ℛ = l/(μ·A)` |
| Enlace de flujo | `λ` | Wb·v | `λ = N·φ` |
| Inductancia | `L` | H | `L = λ/i = N²/ℛ` |
| Permeabilidad | `μ = μr·μ₀` | H/m | `μ₀ = 4π·10⁻⁷ H/m` |

- **Permeabilidad relativa** `μr = μ/μ₀`: los aceros de máquinas tienen `μr` entre **2 000 y 6 000** (o más). Para el mismo `H`, el acero concentra miles de veces más flujo que el aire.
- **Oersted (1820):** una corriente crea un campo magnético; una bobina con corriente se comporta como un imán permanente (electroimán). Todo dispositivo de conversión electromecánica funciona gracias a campos magnéticos.
- **Ley de Ampère:** `∮ H·dl = N·i`. En un núcleo con `H` constante en cada tramo: `N·i = Σ H_k·l_k`.

---

## 2. Materiales ferromagnéticos

- Los **dominios magnéticos** (regiones con momentos alineados) están orientados al azar sin campo externo. Al aplicar `H`, los dominios se alinean y el campo interno se amplifica miles de veces.
- Cuando todos los dominios están alineados el material **se satura**: `B` casi no crece aunque `H` aumente (la pendiente `μ` cae hacia `μ₀`).

![Curva de magnetización y lazo de histéresis](img/histeresis.svg)

### 2.1 Histéresis

- Con corriente alterna, el flujo **no recorre el mismo camino** al subir y al bajar la corriente. El flujo depende de la **historia** del material, no solo de la corriente actual.
- **Flujo remanente** `B_r`: queda flujo aunque `ℱ = 0` (principio de los imanes permanentes). **Fuerza coercitiva** `H_c`: `H` inverso necesario para llevar `B` a cero.
- Reorientar los dominios en cada ciclo consume energía: el **área del lazo** es proporcional a la energía perdida por ciclo ⇒ **pérdidas por histéresis**. Si las variaciones de `ℱ` son menores, el lazo es más chico y las pérdidas bajan.
- Un imán permanente puede desmagnetizarse con golpes o calor (aportan la energía para reorientar los dominios).

> **Consecuencia práctica:** con núcleo saturado o histéresis importante el circuito deja de ser lineal. En ese caso **no se usan reluctancias**: se trabaja con la ley de Ampère y la curva `B–H`.

---

## 3. Circuitos magnéticos

### 3.1 Circuito magnético simple y analogía con el circuito eléctrico

Una bobina de `N` vueltas en un núcleo de longitud media `l`, sección `A` y permeabilidad `μ` (sin flujo de fuga ⇒ `B` y `H` constantes en el núcleo):

```
N·i = H·l = ℛ·φ            con        ℛ = l / (μ·A)
```

![Analogía entre circuito magnético y circuito eléctrico](img/analogia_magnetico_electrico.svg)

| Circuito magnético | Circuito eléctrico |
|---|---|
| fmm `ℱ = N·i` (fuente) | voltaje `V` |
| flujo `φ` | corriente `I` |
| reluctancia `ℛ = l/(μA)` | resistencia `r = l/(σA)` |
| permeabilidad `μ` | conductividad `σ` |
| `ℱ = φ·Σℛ_k` | `V = I·Σr_k` |

- **Núcleo con tramos de distinta sección/longitud:** cada tramo es una reluctancia `ℛ_k = l_k/(μ_k·A_k)`; en serie se suman, en paralelo se combinan como resistencias.
- **Más de un enrollado:** cada fmm `N_k·i_k` es una fuente; el **sentido** de la fuente se obtiene con la regla de la mano derecha sobre cada bobina. Se resuelve el circuito eléctrico equivalente (mallas, nodos, superposición) y el flujo de cada rama es la "corriente".
- **Reluctancia vista por una fuente:** `ℛ_eq` que ve esa fmm con las **demás fmm apagadas** (fuentes en cortocircuito). Con ella: `L_k = N_k²/ℛ_k` (autoinductancia de la bobina `k`).
- **Mientras el núcleo sea lineal** `ℛ` es constante. La analogía **solo vale en la zona lineal** de la curva `B–H`.

### 3.2 Entrehierro

- El entrehierro (aire, `μ₀`) tiene **reluctancia mucho mayor** que el hierro: `ℛ_g = g/(μ₀·A_g)`, con `g` el largo del espacio de aire.
- Un entrehierro de décimas de milímetro puede dominar la reluctancia total ⇒ **linealiza** el circuito (el flujo se controla con `ℛ_g`, no con la saturación del hierro) y evita saturar, a costa de más corriente para el mismo flujo.
- **Efecto marginal (fringing):** el flujo se "abomba" en el entrehierro y el área efectiva `A_g` es **mayor** que la del núcleo. Si el enunciado dice "desprecie el fringing", usar `A_g = A_c`.
- Circuito con entrehierro: `ℱ = N·i = φ·(ℛ_c + ℛ_g)`, con `ℛ_c = l_c/(μ·A_c)` y `ℛ_g = g/(μ₀·A_g)`.

### 3.3 Inductancia

```
L = N² / ℛ_total        (H)            λ = N·φ = L·i
```

- Más vueltas ⇒ `L` crece con `N²`. Más reluctancia (entrehierro mayor) ⇒ `L` baja.
- Diseño de `L` con entrehierro:

```
g = μ₀·A_c·( N²/L  −  ℛ_c ) = μ₀·A_c·N²/L − l_c/μr
```

- Si se desprecia el núcleo (`μr → ∞`, `ℛ_c = 0`) se obtiene `g∞ = μ₀·A_c·N²/L`, que **sobredimensiona** el entrehierro: con el núcleo real la inductancia queda **bajo** el valor pedido.

### 3.4 Ejemplo 1 — Flujo en un núcleo de dos secciones (clase 4 / Chapman)

Núcleo de profundidad 10 cm. Tres lados tienen 15 cm de ancho (región 2) y el cuarto lado es más delgado, de 10 cm (región 1). Bobina de `N = 200` vueltas, `μr = 2500`, `i = 1 A`.

- Región 1 (lado delgado, 10×10 cm): `l₁ = 0,45 m`, `A₁ = 0,01 m²`

```
ℛ₁ = l₁/(μr·μ₀·A₁) = 0,45 / (2500·4π·10⁻⁷·0,01) = 14 300 A·v/Wb
```

- Región 2 (tres lados de 15×10 cm): `l₂ = 1,30 m`, `A₂ = 0,015 m²`

```
ℛ₂ = 1,30 / (2500·4π·10⁻⁷·0,015) = 27 600 A·v/Wb
```

- Reluctancia total y flujo (regiones en serie):

```
ℛ_eq = ℛ₁ + ℛ₂ = 41 900 A·v/Wb
ℱ = N·i = 200 A·v
φ = ℱ/ℛ_eq = 200/41 900 = 4,8 mWb
```

### 3.5 Ejemplo 2 — Inductor con entrehierro (datos propios)

Inductor como el de la figura de la sección 3.1: `A_c = 4 cm²`, `l_c = 20 cm`, `N = 100`, `μr = 3000`, `g = 0,5 mm`. Sin fuga ni fringing.

**a) Reluctancias e inductancia**

```
ℛ_c = l_c/(μr·μ₀·A_c) = 0,20 / (3000·4π·10⁻⁷·4·10⁻⁴) = 1,33·10⁵ A·v/Wb
ℛ_g = g/(μ₀·A_c)       = 0,5·10⁻³ / (4π·10⁻⁷·4·10⁻⁴) = 9,95·10⁵ A·v/Wb
ℛ_tot = ℛ_c + ℛ_g = 1,127·10⁶ A·v/Wb
L = N²/ℛ_tot = 100² / 1,127·10⁶ = 8,87 mH
```

El núcleo aporta solo `ℛ_c/ℛ_tot = 11,8 %` de la reluctancia; el entrehierro, el resto.

**b) Entrehierro para `L = 10 mH`**

```
g = μ₀·A_c·(N²/L − ℛ_c) = 4π·10⁻⁷·4·10⁻⁴·(10⁶ − 1,33·10⁵) = 0,436 mm
```

**c) Alimentación sinusoidal a 50 Hz con `B_max = 1,2 T` (con la bobina de la parte a, `L = 8,87 mH`)**

```
φ_max = B_max·A_c = 1,2·4·10⁻⁴ = 0,48 mWb
V_rms = 4,44·f·N·φ_max = 4,44·50·100·0,48·10⁻³ = 10,7 V
I_max = N·φ_max/L = 100·0,48·10⁻³/8,87·10⁻³ = 5,41 A   →   I_rms = 3,83 A
```

Comprobación: `X_L = ωL = 2,79 Ω` y `V_rms/X_L = 10,7/2,79 = 3,83 A` ✔. Repartición de fmm en `I_max`: núcleo `ℛ_c·φ = 63,7 A·v`, entrehierro `ℛ_g·φ = 477 A·v`, total `541 A·v = N·I_max` ✔.

---

## 4. Ley de Faraday y ley de Lenz

```
e = − N · dφ/dt        (N vueltas, mismo flujo en todas)
λ = N·φ,   e = − dλ/dt  (forma general, si hay dispersión)
```

- **Faraday:** un flujo variable en el tiempo que atraviesa una espira induce un voltaje proporcional a la **tasa de cambio** del flujo.
- **Lenz (signo −):** la polaridad del voltaje inducido es tal que, si se cortocircuitaran los terminales, la corriente resultante crearía un flujo que **se opone al cambio** que lo produce.
- La ley con `N·dφ/dt` supone el **mismo flujo** en las `N` espiras. Con dispersión significativa hay que usar `dλ/dt`, con `λ` la suma de los enlaces de flujo de cada espira.

### 4.1 Flujo sinusoidal ⇒ voltaje sinusoidal

![Flujo y voltaje: Faraday](img/faraday_flujo_tension.svg)

Si `φ(t) = φ_max·sen(ωt)`:

```
v(t) = N·dφ/dt = ω·N·φ_max·cos(ωt)
V_rms = ω·N·φ_max/√2 = (2π/√2)·f·N·φ_max ≈ 4,44·f·N·φ_max
```

- El **voltaje adelanta 90° al flujo** (y el flujo atrasa 90° al voltaje).
- `φ_max = V_rms / (4,44·f·N)` ⇒ el flujo máximo **depende de `V/f`**, no de la corriente. Con `B_max = φ_max/A_núcleo` se verifica que no se supere la saturación (≈ 1,5 a 1,8 T).
- Si el voltaje sube o la frecuencia baja, `φ_max` sube y el núcleo puede saturar (la corriente de vacío crece mucho).

### 4.2 Ejemplo 3 — Voltaje a partir de una forma de onda de flujo

Bobina de `N = 200` vueltas con el flujo (sección lineal por tramos):

| Tramo | Flujo | `dφ/dt` | `v = N·dφ/dt` |
|---|---|---|---|
| 0 → 2 ms | sube de 0 a 0,4 mWb | `+0,2 Wb/s` | **+40 V** |
| 2 → 3 ms | constante en 0,4 mWb | `0` | **0 V** |
| 3 → 7 ms | baja de 0,4 mWb a 0 | `−0,1 Wb/s` | **−20 V** |

Receta: (1) leer la **pendiente** de `φ(t)` en cada tramo; (2) multiplicar por `N`; (3) dibujar `v(t)` como **escalones** (flujo lineal ⇒ voltaje constante); (4) respetar el signo según el convenio de la figura (el signo − de Lenz depende de la polaridad elegida).

---

## 5. Pérdidas por corrientes parásitas (de Foucault)

![Corrientes parásitas: núcleo macizo vs laminado](img/corrientes_parasitas.svg)

- Un flujo variable induce voltajes **dentro del propio núcleo**, que hacen circular corrientes en lazos cerrados (**corrientes parásitas**) y producen pérdidas `I²R` en el hierro.
- A mayor tamaño del lazo ⇒ mayor flujo enlazado ⇒ mayor voltaje ⇒ mayor pérdida. A mayor resistividad ⇒ menor corriente.
- **Cómo reducirlas:**
  1. **Laminar el núcleo:** láminas de acero de **0,3–0,7 mm**, aisladas entre sí con barniz; limita los lazos al espesor de cada lámina.
  2. **Aumentar la resistividad:** agregar **silicio** al acero (acero silicoso).
- **Pérdidas en el núcleo** = histéresis + corrientes parásitas. En el circuito equivalente se agrupan en `r_p` (sección 8).

---

## 6. Aspectos constructivos del transformador (clase 6)

- Un **transformador** son (en el caso más simple) **dos enrollados** acoplados por un **flujo común** variable en el tiempo; convierte energía CA de un nivel de voltaje y corriente a otro (misma frecuencia).
- Es lo que permitió el auge de la CA: **BT en generación**, **AT en transmisión** (menos corriente ⇒ menos pérdidas Joule) y **BT en el consumo** (seguridad).
- Otros usos: aislación, bloqueo de CC, adaptación de impedancias.
- **Núcleo:** láminas de acero silicoso (0,3–0,7 mm) aisladas con barniz; tipos **ventana** y **acorazado** (monofásico). Láminas traslapadas para reducir el efecto de los entrehierros.
- **Devanados:** cobre aislado, normalmente **concéntricos** (para reducir el flujo de fuga).
- **Accesorios:** estanque con aceite aislante, bushings, radiadores y refrigeración natural/forzada. Existen **transformadores secos** (resina epóxica) de 10 kVA a 10 MVA.

---

## 7. Transformador ideal

Un transformador ideal cumple:

- `μ → ∞` (reluctancia del núcleo nula);
- **sin flujos de fuga** (todo el flujo enlaza ambos enrollados);
- **sin resistencia** en los enrollados (sin pérdidas Joule);
- **sin pérdidas en el núcleo**.

![Transformador ideal](img/trafo_ideal.svg)

Con `φ` común: `v₁ = N₁·dφ/dt`, `v₂ = N₂·dφ/dt`.

```
a = N₁/N₂ = V₁/V₂ = E₁/E₂          (razón de transformación o de vueltas)
I₁/I₂ = N₂/N₁ = 1/a                 (de N₁i₁ − N₂i₂ = ℛφ → 0)
V₁·I₁ = V₂·I₂      (S₁ = S₂, sin pérdidas)
```

- `V₁` y `V₂` están **en fase**; `I₁` e `I₂` están **en fase**; `I₂` está desfasada de `V₂` el ángulo `ψ` de la carga.
- **Marcas de polaridad (puntos):** si `i₁` entra por el punto e `i₂` sale por el punto, polaridad **sustractiva** (las fmm se restan). Si ambas entran (o ambas salen), polaridad aditiva.

### 7.1 Referir impedancias

```
Z_c' = a² · Z_c        (carga vista desde el primario)
V₂' = a·V₂             I₂' = I₂/a
```

- **Pasar del secundario al primario:** impedancia `× a²`, voltaje `× a`, corriente `÷ a`.
- **Pasar del primario al secundario:** impedancia `÷ a²`, voltaje `÷ a`, corriente `× a`.
- Una impedancia **no cambia de ángulo** al referirse; solo escala por `a²`.

### 7.2 Ejemplo 4 — Trafo ideal de 20 kVA, 8000/240 V

```
a = 8000/240 = 33,33
I₁ = S/V₁ = 20 000/8000 = 2,5 A          I₂ = 20 000/240 = 83,3 A     (I₂ = a·I₁ ✔)
carga nominal en el secundario: Z_c = 240²/20 000 = 2,88 Ω
vista desde el primario:       Z_c' = a²·Z_c = 1111·2,88 = 3200 Ω   (= 8000²/20 000 ✔)
```

---

## 8. Transformador real y circuito equivalente

Se agregan, una a una, las imperfecciones del transformador ideal:

1. **Permeabilidad finita (`ℛ ≠ 0`):** con el secundario abierto circula una **corriente de vacío** `I₀` que crea el flujo: `N₁·i₀ = ℛ·φ`. Está en fase con `φ` y **atrasada 90° respecto de `V₁`** ⇒ se modela como una inductancia de **magnetización** `X_m = ω·N₁²/ℛ`. Con carga: `I₁ = I₀ + I₂'` (con `I₂' = I₂/a`).
2. **Flujos de fuga** `φ_f1`, `φ_f2`: voltajes `v₁ = v_x1 + e₁`, `v₂ = e₂ − v_x2` ⇒ reactancias de fuga `x₁`, `x₂` en serie con cada enrollado; el flujo mutuo sigue induciendo `e₁/e₂ = N₁/N₂`.
3. **Resistencias de los enrollados** `r₁`, `r₂` ⇒ caídas `r·I` en serie.
4. **Pérdidas en el núcleo** (histéresis + parásitas): la corriente de vacío tiene una componente en fase con `E₁` (`I_p`) y otra de magnetización (`I_m`), `I₀ = I_p + I_m` ⇒ resistencia en paralelo `r_p` con `P_Fe = V₁²/r_p`.

Ecuaciones por enrollado:

```
V₁ = (r₁ + j·x₁)·I₁ + E₁              V₂ = E₂ − (r₂ + j·x₂)·I₂     (E₁/E₂ = a)
```

![Circuito equivalente del transformador real](img/circuito_trafo_real.svg)

- **Circuito aproximado** (rama de excitación a la entrada): el error es pequeño porque `I₀` es mucho menor que la corriente nominal.

```
Z_eq = Z₁ + Z₂' = (r₁ + a²·r₂) + j(x₁ + a²·x₂) = R_eq + j·X_eq
Z₀ = r_p ∥ jX_m          I₀ = V₁/Z₀
```

- **Pérdidas** (circuito aproximado): `P_Fe = V₁²/r_p` (casi independiente de la carga) y `P_Cu = (r₁ + r₂')·I²` (crece con el cuadrado de la corriente).

> **Ejemplo de referir** (cada resistencia/reactancia está en el lado de su propio enrollado): trafo 4800/480 V, `R₁ = 0,50 Ω`, `R₂ = 0,005 Ω`. Con `a = 10` y `a² = 100`: al lado AT `R₂' = 100·0,005 = 0,50 Ω`; al lado BT `R₁' = 0,50/100 = 0,005 Ω`.

---

## 9. Ensayos para obtener los parámetros

![Ensayos de circuito abierto y cortocircuito](img/ensayos_trafo.svg)

### 9.1 Ensayo de circuito abierto (vacío)

- Se alimenta un enrollado (normalmente el de **BT**) a **tensión y frecuencia nominales**, con el otro **abierto**. Se miden `V₁`, `I₀`, `P₀`.
- La corriente es pequeña ⇒ las pérdidas en la rama serie son despreciables ⇒ se identifican **solo** `r_p` y `X_m`:

```
r_p = V₁² / P₀        Q₀ = √[(V₁·I₀)² − P₀²]        X_m = V₁² / Q₀
```

- Los valores quedan referidos al lado donde se hizo la medición.

### 9.2 Ensayo de cortocircuito

- Se alimenta un enrollado (normalmente el de **AT**) con el otro **en cortocircuito**, a **voltaje reducido** tal que `I₁` sea la **corriente nominal**. Se miden `V₁`, `I₁`, `P_cc`.
- El voltaje es bajo ⇒ la rama de excitación es despreciable ⇒ se identifica la impedancia **serie** total:

```
R_eq = P_cc / I₁²        Q_cc = √[(V₁·I₁)² − P_cc²]        X_eq = Q_cc / I₁²
Z_eq = R_eq + j·X_eq = (r₁ + a²·r₂) + j(x₁ + a²·x₂)
```

- Los valores quedan referidos al lado donde se alimentó.
- **Corriente nominal de cada lado:** `I_nom = S_nom / V_nom` del lado correspondiente.
- **Referir todo al mismo lado** antes de dibujar el circuito final. Si el ensayo de vacío se hizo en BT y el de cortocircuito en AT, hay que multiplicar `r_p` y `X_m` por `a²` para llevarlos a AT (o dividir `R_eq` y `X_eq` por `a²` para llevarlos a BT).
- Para separar `R_eq` y `X_eq` en `r₁, r₂` y `x₁, x₂` se suele **repartir por igual** (`r₁ = r₂'`, `x₁ = x₂'`) si no hay más información.

### 9.3 Ejemplo 5 — Trafo 20 kVA, 8000/240 V, 60 Hz (clase 9)

| Circuito abierto (lado BT) | Cortocircuito (lado AT) |
|---|---|
| `V = 240 V`, `I = 7,133 A`, `P = 400 W` | `V = 489 V`, `I = 2,5 A`, `P = 240 W` |

`a = 8000/240 = 33,33`

```
Rama de excitación (referida a BT)
  r_p = 240²/400 = 144 Ω
  Q₀  = √[(240·7,133)² − 400²] = 1664,5 VAr
  X_m = 240²/1664,5 = 34,6 Ω

Rama serie (referida a AT)
  R_eq = 240/2,5²  = 38,4 Ω
  Q_cc = √[(489·2,5)² − 240²] = 1198,7 VAr
  X_eq = 1198,7/2,5² = 191,8 Ω

Excitación referida a AT (× a²)
  r_p' = 33,33²·144 ≈ 160 kΩ          X_m' = 33,33²·34,6 ≈ 38,4 kΩ
```

Comprobación: `P_Fe = V²/r_p' = 8000²/160 000 = 400 W` ✔ (coincide con la potencia del ensayo de vacío).

---

## 10. Regulación de voltaje

**Definición:** variación del voltaje secundario cuando la carga (de fp dado) pasa de **plena carga a vacío**, con el voltaje primario constante, en porcentaje del voltaje nominal del secundario:

```
Reg % = (V₁/a − V₂) / V₂ · 100        (V₂ a plena carga)
```

Con el circuito aproximado referido al secundario y `V₂ = V₂∠0°`, corriente nominal `I = S_nom/V₂∠∓ψ`:

```
V₁/a = V₂ + I·(R_eq'' + j·X_eq'')
```

![Diagrama fasorial para la regulación](img/fasorial_regulacion.svg)

- **Carga resistiva o inductiva (fp en atraso):** `V₁/a > V₂` ⇒ regulación **positiva** (el voltaje cae al cargar).
- **Carga capacitiva (fp en adelanto):** la caída reactiva se compensa; la regulación puede ser **cero o negativa** (`V₂` sube al cargar).
- La regulación depende del **fp de la carga**; siempre decir con qué fp se calcula.

### 10.1 Ejemplo 6 — Regulación en por unidad (trafo del ejemplo 5)

Base: `S_base = 20 kVA`, `V_base,AT = 8000 V` ⇒ `Z_base = 8000²/20 000 = 3200 Ω`.

```
Z_eq,pu = (38,4 + j191,8)/3200 = 0,012 + j0,060 pu
r_p,pu  = 160 000/3200 = 50 pu         X_m,pu = 38 400/3200 = 12 pu
```

A plena carga `I = 1∠∓ψ pu` y `V₂ = 1∠0°`; entonces `V₁ = |1 + I·Z_eq|`:

| Carga | `V₁` (pu) | Regulación |
|---|---|---|
| fp 0,8 en atraso | 1,0464 | **+4,64 %** |
| fp 1,0 | 1,0138 | **+1,38 %** |
| fp 0,8 en adelanto | 0,9752 | **−2,48 %** |

---

## 11. Eficiencia

```
η = P_salida / P_entrada · 100 = V₂·I₂·cos ψ / (V₂·I₂·cos ψ + P_Cu + P_Fe) · 100
```

con `P_Cu = (r₁ + r₂')·I²` y `P_Fe = V₁²/r_p`.

Con una carga fraccional `x = S/S_nom` (misma tensión, mismo fp):

```
P_Cu(x) = x² · P_Cu,nom                    P_Fe = constante
η(x) = x·S_nom·cos ψ / ( x·S_nom·cos ψ + P_Fe + x²·P_Cu,nom )
```

![Eficiencia vs. carga](img/eficiencia.svg)

- Las pérdidas en el **fierro** son prácticamente **independientes de la carga**; las pérdidas en el **cobre** crecen con `I²`.
- La eficiencia es **máxima cuando `P_Cu = P_Fe`**, es decir, a la carga `x_ópt = √(P_Fe / P_Cu,nom)`.
- Dato frecuente: el ensayo da la pérdida de cobre a corriente nominal (o a otra fracción de carga). Si se da a media carga, `P_Cu,nom = P_Cu(½)/(½)² = 4·P_Cu(½)`.

### 11.1 Ejemplo 7 — Eficiencia (trafo del ejemplo 5, fp 0,8 en atraso)

`P_Fe = 400 W`, `P_Cu,nom = 240 W` (a `I = 2,5 A`).

```
Plena carga (x = 1):    P_sal = 20 000·0,8 = 16 000 W
                        η = 16 000 / (16 000 + 400 + 240) = 96,15 %
Media carga (x = 0,5):  P_sal = 8000 W,  P_Cu = 0,5²·240 = 60 W
                        η = 8000 / (8000 + 400 + 60) = 94,56 %
Carga de máx. eficiencia: x_ópt = √(400/240) = 1,29  →  η_máx ≈ 96,3 %
```

---

## 12. Sistema por unidad (introducción)

```
cantidad pu = valor real / valor base
S_base, V_base (se eligen)      I_base = S_base/V_base      Z_base = V_base²/S_base
```

- Se escogen como bases `S` y `V` (típicamente los **valores nominales** del transformador); el resto se deduce con las leyes eléctricas normales.
- En por unidad, el **transformador ideal desaparece** (`a = 1`): los parámetros valen lo mismo vistos desde AT o BT cuando se usa la base de cada lado.
- Ventajas: parámetros comparables entre equipos de distinta potencia (`Z_eq,pu` típico 0,01–0,10 pu) y sin tener que referir al otro lado. (Se profundiza en la PEP2.)
- Ver el ejemplo 6: `Z_base = 3200 Ω` y `Z_eq,pu = 0,012 + j0,060`.

---

## 13. Errores comunes

1. **Mezclar unidades:** cm² vs m², cm vs m, mm vs m en `ℛ = l/(μA)`. Pasar todo a SI antes.
2. **Olvidar `μ₀`** en la reluctancia del entrehierro, o usar `μ = μr·μ₀` en el aire (en el aire `μr = 1`).
3. **Usar `μr → ∞` cuando no se puede:** el núcleo suele aportar 10–20 % de la reluctancia. Despreciarlo da entrehierro mayor y `L` real menor al pedido.
4. **Confundir `ℱ = N·i` con `N·φ`:** `ℱ` es la fuente (A·v); `λ = N·φ` es el enlace de flujo (Wb·v).
5. **Aplicar la analogía eléctrica con núcleo saturado.**
6. **`V_rms = 4,44·f·N·φ_max`:** `φ_max` es el valor **máximo** del flujo, no el rms.
7. **Creer que la corriente define el flujo máximo:** con voltaje impuesto, `φ_max` queda fijado por `V/f`; la corriente es la que se ajusta.
8. **Referir al revés:** impedancia **× `a²`** al pasar de BT a AT, **÷ `a²`** al pasar de AT a BT (con `a = V_AT/V_BT`). Voltajes `× a` / `÷ a`, corrientes al revés.
9. **Mezclar lados:** `r_p, X_m` del ensayo de vacío en BT con `R_eq, X_eq` del cortocircuito en AT sin referir antes de sumar o dibujar.
10. **Tomar `P₀` como si fuera potencia reactiva:** `r_p = V²/P₀` (activa) y `X_m = V²/Q₀` con `Q₀ = √((V·I₀)² − P₀²)`.
11. **Pérdidas de cobre a otra carga:** escalar con `x²`, no con `x`.
12. **Regulación con signo equivocado en carga capacitiva:** puede ser negativa; no forzar a que sea positiva.
13. **Regulación vs. caída de tensión:** la regulación se calcula respecto de `V₂` a plena carga (porcentaje de `V₂`), con el voltaje primario constante.
14. **Marcar mal los puntos de polaridad:** si `i₁` entra y `i₂` sale por los puntos, `I₁/I₂ = N₂/N₁` (con signo +).

---

## 14. Preguntas de autoevaluación

1. Un núcleo de `l = 0,5 m`, `A = 10 cm²`, `μr = 4000`. ¿Cuál es su reluctancia? ¿Y si se le corta un entrehierro de 1 mm (sin fringing)? ¿Qué porcentaje de la reluctancia total corresponde al entrehierro?
2. Dibuje el circuito eléctrico equivalente de un núcleo con **dos bobinas** en columnas distintas y una columna central. ¿Cómo se determina el sentido de cada fuente?
3. ¿Por qué un entrehierro "linealiza" el circuito magnético? ¿Qué desventaja tiene?
4. Explique con el lazo de histéresis qué son `B_r` y `H_c` y qué representa el área del lazo.
5. Una bobina de 500 vueltas se conecta a 220 V, 50 Hz. ¿Cuál es el flujo máximo? ¿Qué ocurre con el flujo si la frecuencia baja a 40 Hz con el mismo voltaje?
6. Dibuje `v(t)` para una bobina de 100 vueltas cuyo flujo es triangular de 0 a 1 mWb en 5 ms y de vuelta a 0 en 5 ms.
7. ¿Por qué se laminan los núcleos y por qué se agrega silicio al acero?
8. ¿Qué condiciones definen al transformador ideal? ¿Qué relación de fase hay entre `V₁` y `V₂`? ¿Y entre `I₁` e `I₂`?
9. Un trafo de 1 kVA, 230/115 V. ¿Cuál es la corriente nominal de cada lado? ¿En qué lado haría el ensayo de vacío y en cuál el de cortocircuito? ¿Por qué?
10. Describa el efecto de cada elemento del circuito equivalente real (`r₁`, `x₁`, `r_p`, `X_m`, `x₂'`, `r₂'`) y la pérdida o fenómeno físico que representa.
11. Un trafo tiene `P_Fe = 300 W` y `P_Cu,nom = 600 W`. ¿A qué fracción de carga es máxima su eficiencia?
12. ¿Por qué la regulación puede ser negativa? ¿Con qué tipo de carga ocurre?

**Respuestas breves**
1. `ℛ_c = 0,5/(4000·4π·10⁻⁷·10⁻³) = 9,95·10⁴ A·v/Wb`; `ℛ_g = 10⁻³/(4π·10⁻⁷·10⁻³) = 7,96·10⁵`; total `8,95·10⁵`; el entrehierro es **89 %** del total.
5. `φ_max = 220/(4,44·50·500) = 1,98 mWb`. A 40 Hz sube **25 %** (`φ_max ∝ 1/f`) ⇒ riesgo de saturación y mucha más corriente de vacío.
6. `+0,2 Wb/s·100 = +20 V` durante 5 ms y `−20 V` durante los siguientes 5 ms (onda cuadrada).
9. `I_AT = 1000/230 = 4,35 A`, `I_BT = 1000/115 = 8,70 A`. Vacío en **BT** (tensión menor, más fácil de medir), cortocircuito en **AT** (corriente menor).
11. `x_ópt = √(300/600) = 0,707` (≈ 71 % de la carga nominal).

---

## 15. Referencias

- S. J. Chapman, *Máquinas Eléctricas*, 5ª ed. (McGraw-Hill): Cap. 1 (1.4 El campo magnético; 1.5 Ley de Faraday) y Cap. 2 (2.1–2.7).
- A. E. Fitzgerald, C. Kingsley, S. D. Umans, *Electric Machinery*: capítulos de circuitos magnéticos y transformadores (como apoyo).
- Clases 1–9 del curso (diapositivas en Moodle).
