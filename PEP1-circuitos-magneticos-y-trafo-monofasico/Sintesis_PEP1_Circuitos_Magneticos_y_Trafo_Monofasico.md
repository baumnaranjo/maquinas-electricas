# Síntesis PEP1 — Circuitos magnéticos, Ley de Faraday y transformador monofásico

**Máquinas Eléctricas – Conversión de Energía Eléctrica**
Fuente principal: Chapman, *Máquinas Eléctricas* (5ª ed. en español), **Capítulo 1 (secciones 1.4 y 1.5)** y **Capítulo 2 (secciones 2.1 a 2.7)**. Apoyo: clases 1–9 (Introducción; Electromagnetismo y circuitos magnéticos I–III; Ley de Faraday y corrientes parásitas; Introducción a transformadores; Transformador ideal; Transformador real; Parámetros, regulación y eficiencia).

> **Convención de este documento:** transformador **monofásico**, régimen **sinusoidal permanente**, valores **rms** (efectivos) salvo que se indique lo contrario. Los núcleos se tratan como **lineales** ($`\mu`$ constante) salvo en la sección de histéresis.

---

## 0. Qué entra y qué no entra en la PEP1

| Entra | No entra (en esta síntesis) |
|---|---|
| Campo magnético, ley de Ampère, $`B`$, $`H`$, $`\varphi`$, $`\mu`$ (Cap. 1.4) | Transformadores trifásicos y conexiones (→ PEP2) |
| Circuitos magnéticos, reluctancia, analogía eléctrica, entrehierro | Autotransformadores y cambiadores de tomas (taps) |
| Histéresis y pérdidas en el núcleo | Fuerza sobre conductores y máquina lineal DC (Cap. 1.6–1.8) |
| Ley de Faraday, ley de Lenz, corrientes parásitas (Cap. 1.5) | Corriente de magnetización no lineal (armónicos de $`I_{0}`$) |
| Aspectos constructivos del transformador (núcleo laminado, devanados) | Transformadores de más de dos enrollados |
| Transformador ideal: relaciones $`V`$, $`I`$, $`Z`$ y polaridad (2.3) | Cálculo detallado de pérdidas por corrientes parásitas |
| Transformador real y circuito equivalente (2.4–2.5) | |
| Ensayos de circuito abierto y cortocircuito (2.5) | |
| Regulación de voltaje y eficiencia (2.7) | |
| Sistema por unidad: introducción (2.6) | |

---

## 1. Magnitudes magnéticas y unidades

| Magnitud | Símbolo | Unidad | Relación |
|---|---|---|---|
| Intensidad de campo magnético | $`H`$ | A·v/m | $`\oint H\cdot dl = N\cdot i`$ (Ampère) |
| Densidad de flujo | $`B`$ | T (= Wb/m²) | $`B = \mu \cdot H`$ |
| Flujo magnético | $`\varphi`$ | Wb | $`\varphi  = B\cdot A`$ (si $`B`$ es uniforme y perpendicular a $`A`$) |
| Fuerza magnetomotriz (fmm) | $`\mathcal{F}`$ | A·v | $`\mathcal{F}  = N\cdot i`$ |
| Reluctancia | $`\mathcal{R}`$ | A·v/Wb | $`\mathcal{R}  = l/(\mu \cdot A)`$ |
| Enlace de flujo | $`\lambda`$ | Wb·v | $`\lambda  = N\cdot \varphi`$ |
| Inductancia | $`L`$ | H | $`L = \lambda /i = N^{2}/\mathcal{R}`$ |
| Permeabilidad | $`\mu  = \mu _{r}\cdot \mu _{0}`$ | H/m | $`\mu _{0} = 4\pi \cdot 10^{-7}\,\mathrm{H}/m`$ |

- **Permeabilidad relativa** $`\mu _{r} = \mu /\mu _{0}`$: los aceros de máquinas tienen $`\mu _{r}`$ entre **2 000 y 6 000** (o más). Para el mismo $`H`$, el acero concentra miles de veces más flujo que el aire.
- **Oersted (1820):** una corriente crea un campo magnético; una bobina con corriente se comporta como un imán permanente (electroimán). Todo dispositivo de conversión electromecánica funciona gracias a campos magnéticos.
- **Ley de Ampère:** $`\oint H\cdot dl = N\cdot i`$. En un núcleo con $`H`$ constante en cada tramo: $`N\cdot i = \sum  H_{k}\cdot l_{k}`$.

---

## 2. Materiales ferromagnéticos

- Los **dominios magnéticos** (regiones con momentos alineados) están orientados al azar sin campo externo. Al aplicar $`H`$, los dominios se alinean y el campo interno se amplifica miles de veces.
- Cuando todos los dominios están alineados el material **se satura**: $`B`$ casi no crece aunque $`H`$ aumente (la pendiente $`\mu`$ cae hacia $`\mu _{0}`$).

![Curva de magnetización y lazo de histéresis](img/histeresis.svg)

### 2.1 Histéresis

- Con corriente alterna, el flujo **no recorre el mismo camino** al subir y al bajar la corriente. El flujo depende de la **historia** del material, no solo de la corriente actual.
- **Flujo remanente** $`B_{r}`$: queda flujo aunque $`\mathcal{F}  = 0`$ (principio de los imanes permanentes). **Fuerza coercitiva** $`H_{c}`$: $`H`$ inverso necesario para llevar $`B`$ a cero.
- Reorientar los dominios en cada ciclo consume energía: el **área del lazo** es proporcional a la energía perdida por ciclo ⇒ **pérdidas por histéresis**. Si las variaciones de $`\mathcal{F}`$ son menores, el lazo es más chico y las pérdidas bajan.
- Un imán permanente puede desmagnetizarse con golpes o calor (aportan la energía para reorientar los dominios).

> **Consecuencia práctica:** con núcleo saturado o histéresis importante el circuito deja de ser lineal. En ese caso **no se usan reluctancias**: se trabaja con la ley de Ampère y la curva $`B-H`$.

---

## 3. Circuitos magnéticos

### 3.1 Circuito magnético simple y analogía con el circuito eléctrico

Una bobina de $`N`$ vueltas en un núcleo de longitud media $`l`$, sección $`A`$ y permeabilidad $`\mu`$ (sin flujo de fuga ⇒ $`B`$ y $`H`$ constantes en el núcleo):

```math
\begin{aligned}
& N\cdot i = H\cdot l = \mathcal{R} \cdot \varphi \text{ con }\quad \mathcal{R}  = l / (\mu \cdot A)
\end{aligned}
```

![Analogía entre circuito magnético y circuito eléctrico](img/analogia_magnetico_electrico.svg)

| Circuito magnético | Circuito eléctrico |
|---|---|
| fmm $`\mathcal{F}  = N\cdot i`$ (fuente) | voltaje $`V`$ |
| flujo $`\varphi`$ | corriente $`I`$ |
| reluctancia $`\mathcal{R}  = l/(\mu \,\mathrm{A})`$ | resistencia $`r = l/(\sigma \,\mathrm{A})`$ |
| permeabilidad $`\mu`$ | conductividad $`\sigma`$ |
| $`\mathcal{F}  = \varphi \cdot \sum \mathcal{R} _{k}`$ | $`V = I\cdot \sum r_{k}`$ |

- **Núcleo con tramos de distinta sección/longitud:** cada tramo es una reluctancia $`\mathcal{R} _{k} = l_{k}/(\mu _{k}\cdot A_{k})`$; en serie se suman, en paralelo se combinan como resistencias.
- **Más de un enrollado:** cada fmm $`N_{k}\cdot i_{k}`$ es una fuente; el **sentido** de la fuente se obtiene con la regla de la mano derecha sobre cada bobina. Se resuelve el circuito eléctrico equivalente (mallas, nodos, superposición) y el flujo de cada rama es la "corriente".
- **Reluctancia vista por una fuente:** $`\mathcal{R} _{\mathrm{eq}}`$ que ve esa fmm con las **demás fmm apagadas** (fuentes en cortocircuito). Con ella: $`L_{k} = N_{k}^{2}/\mathcal{R} _{k}`$ (autoinductancia de la bobina $`k`$).
- **Mientras el núcleo sea lineal** $`\mathcal{R}`$ es constante. La analogía **solo vale en la zona lineal** de la curva $`B-H`$.

### 3.2 Entrehierro

- El entrehierro (aire, $`\mu _{0}`$) tiene **reluctancia mucho mayor** que el hierro: $`\mathcal{R} _{g} = g/(\mu _{0}\cdot A_{g})`$, con $`g`$ el largo del espacio de aire.
- Un entrehierro de décimas de milímetro puede dominar la reluctancia total ⇒ **linealiza** el circuito (el flujo se controla con $`\mathcal{R} _{g}`$, no con la saturación del hierro) y evita saturar, a costa de más corriente para el mismo flujo.
- **Efecto marginal (fringing):** el flujo se "abomba" en el entrehierro y el área efectiva $`A_{g}`$ es **mayor** que la del núcleo. Si el enunciado dice "desprecie el fringing", usar $`A_{g} = A_{c}`$.
- Circuito con entrehierro: $`\mathcal{F}  = N\cdot i = \varphi \cdot (\mathcal{R} _{c} + \mathcal{R} _{g})`$, con $`\mathcal{R} _{c} = l_{c}/(\mu \cdot A_{c})`$ y $`\mathcal{R} _{g} = g/(\mu _{0}\cdot A_{g})`$.

### 3.3 Inductancia

```math
\begin{aligned}
& L = N^{2} / \mathcal{R} _{\mathrm{total}}\quad (H)\quad \lambda  = N\cdot \varphi  = L\cdot i
\end{aligned}
```

- Más vueltas ⇒ $`L`$ crece con $`N^{2}`$. Más reluctancia (entrehierro mayor) ⇒ $`L`$ baja.
- Diseño de $`L`$ con entrehierro:

```math
\begin{aligned}
& g = \mu _{0}\cdot A_{c}\cdot ( N^{2}/L - \mathcal{R} _{c} ) = \mu _{0}\cdot A_{c}\cdot N^{2}/L - l_{c}/\mu _{r}
\end{aligned}
```

- Si se desprecia el núcleo ($`\mu _{r} \to \infty`$, $`\mathcal{R} _{c} = 0`$) se obtiene $`g\infty = \mu _{0}\cdot A_{c}\cdot N^{2}/L`$, que **sobredimensiona** el entrehierro: con el núcleo real la inductancia queda **bajo** el valor pedido.

### 3.4 Ejemplo 1 — Flujo en un núcleo de dos secciones (clase 4 / Chapman)

Núcleo de profundidad 10 cm. Tres lados tienen 15 cm de ancho (región 2) y el cuarto lado es más delgado, de 10 cm (región 1). Bobina de $`N = 200`$ vueltas, $`\mu _{r} = 2500`$, $`i = 1\,\mathrm{A}`$.

- Región 1 (lado delgado, 10×10 cm): $`l_{1} = 0{,}45\,\mathrm{m}`$, $`A_{1} = 0{,}01 m^{2}`$

```math
\begin{aligned}
& \mathcal{R} _{1} = l_{1}/(\mu _{r}\cdot \mu _{0}\cdot A_{1}) = 0{,}45 / (2500\cdot 4\pi \cdot 10^{-7}\cdot 0{,}01) = 14\,300 \mathrm{A\cdot v}/\text{Wb}
\end{aligned}
```

- Región 2 (tres lados de 15×10 cm): $`l_{2} = 1{,}30\,\mathrm{m}`$, $`A_{2} = 0{,}015 m^{2}`$

```math
\begin{aligned}
& \mathcal{R} _{2} = 1{,}30 / (2500\cdot 4\pi \cdot 10^{-7}\cdot 0{,}015) = 27\,600 \mathrm{A\cdot v}/\text{Wb}
\end{aligned}
```

- Reluctancia total y flujo (regiones en serie):

```math
\begin{aligned}
& \mathcal{R} _{\mathrm{eq}} = \mathcal{R} _{1} + \mathcal{R} _{2} = 41\,900 \mathrm{A\cdot v}/\text{Wb} \\
& \mathcal{F}  = N\cdot i = 200 \mathrm{A\cdot v} \\
& \varphi  = \mathcal{F} /\mathcal{R} _{\mathrm{eq}} = 200/41\,900 = 4{,}8\,\mathrm{mWb}
\end{aligned}
```

### 3.5 Ejemplo 2 — Inductor con entrehierro (datos propios)

Inductor como el de la figura de la sección 3.1: $`A_{c} = 4\text{ cm}^{2}`$, $`l_{c} = 20\text{ cm}`$, $`N = 100`$, $`\mu _{r} = 3000`$, $`g = 0{,}5\text{ mm}`$. Sin fuga ni fringing.

**a) Reluctancias e inductancia**

```math
\begin{aligned}
& \mathcal{R} _{c} = l_{c}/(\mu _{r}\cdot \mu _{0}\cdot A_{c}) = 0{,}20 / (3000\cdot 4\pi \cdot 10^{-7}\cdot 4\cdot 10^{-4}) = 1{,}33\cdot 10^{5} \mathrm{A\cdot v}/\text{Wb} \\
& \mathcal{R} _{g} = g/(\mu _{0}\cdot A_{c})\quad = 0{,}5\cdot 10^{-3} / (4\pi \cdot 10^{-7}\cdot 4\cdot 10^{-4}) = 9{,}95\cdot 10^{5} \mathrm{A\cdot v}/\text{Wb} \\
& \mathcal{R} _{\mathrm{tot}} = \mathcal{R} _{c} + \mathcal{R} _{g} = 1{,}127\cdot 10^{6} \mathrm{A\cdot v}/\text{Wb} \\
& L = N^{2}/\mathcal{R} _{\mathrm{tot}} = 100^{2} / 1{,}127\cdot 10^{6} = 8{,}87\,\mathrm{mH}
\end{aligned}
```

El núcleo aporta solo $`\mathcal{R} _{c}/\mathcal{R} _{\mathrm{tot}} = 11{,}8 \%`$ de la reluctancia; el entrehierro, el resto.

**b) Entrehierro para $`L = 10\,\mathrm{mH}`$**

```math
\begin{aligned}
& g = \mu _{0}\cdot A_{c}\cdot (N^{2}/L - \mathcal{R} _{c}) = 4\pi \cdot 10^{-7}\cdot 4\cdot 10^{-4}\cdot (10^{6} - 1{,}33\cdot 10^{5}) = 0{,}436\text{ mm}
\end{aligned}
```

**c) Alimentación sinusoidal a 50 Hz con $`B_{\mathrm{max}} = 1{,}2\,\mathrm{T}`$ (con la bobina de la parte a, $`L = 8{,}87\,\mathrm{mH}`$)**

```math
\begin{aligned}
& \varphi _{\mathrm{max}} = B_{\mathrm{max}}\cdot A_{c} = 1{,}2\cdot 4\cdot 10^{-4} = 0{,}48\,\mathrm{mWb} \\
& V_{\mathrm{rms}} = 4{,}44\cdot f\cdot N\cdot \varphi _{\mathrm{max}} = 4{,}44\cdot 50\cdot 100\cdot 0{,}48\cdot 10^{-3} = 10{,}7\,\mathrm{V} \\
& I_{\mathrm{max}} = N\cdot \varphi _{\mathrm{max}}/L = 100\cdot 0{,}48\cdot 10^{-3}/8{,}87\cdot 10^{-3} = 5{,}41\,\mathrm{A}\quad \to\quad I_{\mathrm{rms}} = 3{,}83\,\mathrm{A}
\end{aligned}
```

Comprobación: $`X_{L} = \omega L = 2{,}79 \Omega`$ y $`V_{\mathrm{rms}}/X_{L} = 10{,}7/2{,}79 = 3{,}83\,\mathrm{A}`$ ✔. Repartición de fmm en $`I_{\mathrm{max}}`$: núcleo $`\mathcal{R} _{c}\cdot \varphi  = 63{,}7 \mathrm{A\cdot v}`$, entrehierro $`\mathcal{R} _{g}\cdot \varphi  = 477 \mathrm{A\cdot v}`$, total $`541 \mathrm{A\cdot v} = N\cdot I_{\mathrm{max}}`$ ✔.

---

## 4. Ley de Faraday y ley de Lenz

```math
\begin{aligned}
& e = - N \cdot d\varphi /dt\quad (N\text{ vueltas},\text{ mismo flujo en todas}) \\
& \lambda  = N\cdot \varphi ,\quad e = - d\lambda /dt (\text{forma general},\text{ si hay dispersión})
\end{aligned}
```

- **Faraday:** un flujo variable en el tiempo que atraviesa una espira induce un voltaje proporcional a la **tasa de cambio** del flujo.
- **Lenz (signo −):** la polaridad del voltaje inducido es tal que, si se cortocircuitaran los terminales, la corriente resultante crearía un flujo que **se opone al cambio** que lo produce.
- La ley con $`N\cdot d\varphi /dt`$ supone el **mismo flujo** en las $`N`$ espiras. Con dispersión significativa hay que usar $`d\lambda /dt`$, con $`\lambda`$ la suma de los enlaces de flujo de cada espira.

### 4.1 Flujo sinusoidal ⇒ voltaje sinusoidal

![Flujo y voltaje: Faraday](img/faraday_flujo_tension.svg)

Si $`\varphi (t) = \varphi _{\mathrm{max}}\cdot \operatorname{sen} (\omega t)`$:

```math
\begin{aligned}
& v(t) = N\cdot d\varphi /dt = \omega \cdot N\cdot \varphi _{\mathrm{max}}\cdot \cos (\omega t) \\
& V_{\mathrm{rms}} = \omega \cdot N\cdot \varphi _{\mathrm{max}}/\sqrt{2} = (2\pi /\sqrt{2})\cdot f\cdot N\cdot \varphi _{\mathrm{max}} \approx 4{,}44\cdot f\cdot N\cdot \varphi _{\mathrm{max}}
\end{aligned}
```

- El **voltaje adelanta 90° al flujo** (y el flujo atrasa 90° al voltaje).
- $`\varphi _{\mathrm{max}} = V_{\mathrm{rms}} / (4{,}44\cdot f\cdot N)`$ ⇒ el flujo máximo **depende de $`V/f`$**, no de la corriente. Con $`B_{\mathrm{max}} = \varphi _{\mathrm{max}}/A_{\text{núcleo}}`$ se verifica que no se supere la saturación (≈ 1,5 a 1,8 T).
- Si el voltaje sube o la frecuencia baja, $`\varphi _{\mathrm{max}}`$ sube y el núcleo puede saturar (la corriente de vacío crece mucho).

### 4.2 Ejemplo 3 — Voltaje a partir de una forma de onda de flujo

Bobina de $`N = 200`$ vueltas con el flujo (sección lineal por tramos):

| Tramo | Flujo | $`d\varphi /dt`$ | $`v = N\cdot d\varphi /dt`$ |
|---|---|---|---|
| 0 → 2 ms | sube de 0 a 0,4 mWb | $`+0{,}2 \mathrm{Wb/s}`$ | **+40 V** |
| 2 → 3 ms | constante en 0,4 mWb | $`0`$ | **0 V** |
| 3 → 7 ms | baja de 0,4 mWb a 0 | $`-0{,}1 \mathrm{Wb/s}`$ | **−20 V** |

Receta: (1) leer la **pendiente** de $`\varphi (t)`$ en cada tramo; (2) multiplicar por $`N`$; (3) dibujar $`v(t)`$ como **escalones** (flujo lineal ⇒ voltaje constante); (4) respetar el signo según el convenio de la figura (el signo − de Lenz depende de la polaridad elegida).

---

## 5. Pérdidas por corrientes parásitas (de Foucault)

![Corrientes parásitas: núcleo macizo vs laminado](img/corrientes_parasitas.svg)

- Un flujo variable induce voltajes **dentro del propio núcleo**, que hacen circular corrientes en lazos cerrados (**corrientes parásitas**) y producen pérdidas $`I^{2}R`$ en el hierro.
- A mayor tamaño del lazo ⇒ mayor flujo enlazado ⇒ mayor voltaje ⇒ mayor pérdida. A mayor resistividad ⇒ menor corriente.
- **Cómo reducirlas:**
  1. **Laminar el núcleo:** láminas de acero de **0,3–0,7 mm**, aisladas entre sí con barniz; limita los lazos al espesor de cada lámina.
  2. **Aumentar la resistividad:** agregar **silicio** al acero (acero silicoso).
- **Pérdidas en el núcleo** = histéresis + corrientes parásitas. En el circuito equivalente se agrupan en $`r_{p}`$ (sección 8).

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

- $`\mu  \to \infty`$ (reluctancia del núcleo nula);
- **sin flujos de fuga** (todo el flujo enlaza ambos enrollados);
- **sin resistencia** en los enrollados (sin pérdidas Joule);
- **sin pérdidas en el núcleo**.

![Transformador ideal](img/trafo_ideal.svg)

Con $`\varphi`$ común: $`v_{1} = N_{1}\cdot d\varphi /dt`$, $`v_{2} = N_{2}\cdot d\varphi /dt`$.

```math
\begin{aligned}
& a = N_{1}/N_{2} = V_{1}/V_{2} = E_{1}/E_{2}\quad (\text{razón de transformación } o\text{ de vueltas}) \\
& I_{1}/I_{2} = N_{2}/N_{1} = 1/a\quad (\text{de } N_{1}i_{1} - N_{2}i_{2} = \mathcal{R} \varphi  \to 0) \\
& V_{1}\cdot I_{1} = V_{2}\cdot I_{2}\quad (S_{1} = S_{2}, \sin \text{ pérdidas})
\end{aligned}
```

- $`V_{1}`$ y $`V_{2}`$ están **en fase**; $`I_{1}`$ e $`I_{2}`$ están **en fase**; $`I_{2}`$ está desfasada de $`V_{2}`$ el ángulo $`\psi`$ de la carga.
- **Marcas de polaridad (puntos):** si $`i_{1}`$ entra por el punto e $`i_{2}`$ sale por el punto, polaridad **sustractiva** (las fmm se restan). Si ambas entran (o ambas salen), polaridad aditiva.

### 7.1 Referir impedancias

```math
\begin{aligned}
& Z_{c}' = a^{2} \cdot Z_{c}\quad (\text{carga vista desde el primario}) \\
& V_{2}' = a\cdot V_{2}\quad I_{2}' = I_{2}/a
\end{aligned}
```

- **Pasar del secundario al primario:** impedancia $`\times a^{2}`$, voltaje $`\times a`$, corriente $`\div a`$.
- **Pasar del primario al secundario:** impedancia $`\div a^{2}`$, voltaje $`\div a`$, corriente $`\times a`$.
- Una impedancia **no cambia de ángulo** al referirse; solo escala por $`a^{2}`$.

### 7.2 Ejemplo 4 — Trafo ideal de 20 kVA, 8000/240 V

```math
\begin{aligned}
& a = 8000/240 = 33{,}33 \\
& I_{1} = S/V_{1} = 20\,000/8000 = 2{,}5\,\mathrm{A}\quad I_{2} = 20\,000/240 = 83{,}3\,\mathrm{A}\quad (I_{2} = a\cdot I_{1} \checkmark ) \\
& \text{carga nominal en el secundario}: Z_{c} = 240^{2}/20\,000 = 2{,}88 \Omega \\
& \text{vista desde el primario}:\quad Z_{c}' = a^{2}\cdot Z_{c} = 1111\cdot 2{,}88 = 3200 \Omega \quad (= 8000^{2}/20\,000 \checkmark )
\end{aligned}
```

---

## 8. Transformador real y circuito equivalente

Se agregan, una a una, las imperfecciones del transformador ideal:

1. **Permeabilidad finita ($`\mathcal{R}  \ne 0`$):** con el secundario abierto circula una **corriente de vacío** $`I_{0}`$ que crea el flujo: $`N_{1}\cdot i_{0} = \mathcal{R} \cdot \varphi`$. Está en fase con $`\varphi`$ y **atrasada 90° respecto de $`V_{1}`$** ⇒ se modela como una inductancia de **magnetización** $`X_{m} = \omega \cdot N_{1}^{2}/\mathcal{R}`$. Con carga: $`I_{1} = I_{0} + I_{2}'`$ (con $`I_{2}' = I_{2}/a`$).
2. **Flujos de fuga** $`\varphi _{f1}`$, $`\varphi _{f2}`$: voltajes $`v_{1} = v_{x1} + e_{1}`$, $`v_{2} = e_{2} - v_{x2}`$ ⇒ reactancias de fuga $`x_{1}`$, $`x_{2}`$ en serie con cada enrollado; el flujo mutuo sigue induciendo $`e_{1}/e_{2} = N_{1}/N_{2}`$.
3. **Resistencias de los enrollados** $`r_{1}`$, $`r_{2}`$ ⇒ caídas $`r\cdot I`$ en serie.
4. **Pérdidas en el núcleo** (histéresis + parásitas): la corriente de vacío tiene una componente en fase con $`E_{1}`$ ($`I_{p}`$) y otra de magnetización ($`I_{m}`$), $`I_{0} = I_{p} + I_{m}`$ ⇒ resistencia en paralelo $`r_{p}`$ con $`P_{\mathrm{Fe}} = V_{1}^{2}/r_{p}`$.

Ecuaciones por enrollado:

```math
\begin{aligned}
& V_{1} = (r_{1} + j\cdot x_{1})\cdot I_{1} + E_{1}\quad V_{2} = E_{2} - (r_{2} + j\cdot x_{2})\cdot I_{2}\quad (E_{1}/E_{2} = a)
\end{aligned}
```

![Circuito equivalente del transformador real](img/circuito_trafo_real.svg)

- **Circuito aproximado** (rama de excitación a la entrada): el error es pequeño porque $`I_{0}`$ es mucho menor que la corriente nominal.

```math
\begin{aligned}
& Z_{\mathrm{eq}} = Z_{1} + Z_{2}' = (r_{1} + a^{2}\cdot r_{2}) + j(x_{1} + a^{2}\cdot x_{2}) = R_{\mathrm{eq}} + j\cdot X_{\mathrm{eq}} \\
& Z_{0} = r_{p} \parallel j X_{m}\quad I_{0} = V_{1}/Z_{0}
\end{aligned}
```

- **Pérdidas** (circuito aproximado): $`P_{\mathrm{Fe}} = V_{1}^{2}/r_{p}`$ (casi independiente de la carga) y $`P_{\mathrm{Cu}} = (r_{1} + r_{2}')\cdot I^{2}`$ (crece con el cuadrado de la corriente).

> **Ejemplo de referir** (cada resistencia/reactancia está en el lado de su propio enrollado): trafo 4800/480 V, $`R_{1} = 0{,}50 \Omega`$, $`R_{2} = 0{,}005 \Omega`$. Con $`a = 10`$ y $`a^{2} = 100`$: al lado AT $`R_{2}' = 100\cdot 0{,}005 = 0{,}50 \Omega`$; al lado BT $`R_{1}' = 0{,}50/100 = 0{,}005 \Omega`$.

---

## 9. Ensayos para obtener los parámetros

![Ensayos de circuito abierto y cortocircuito](img/ensayos_trafo.svg)

### 9.1 Ensayo de circuito abierto (vacío)

- Se alimenta un enrollado (normalmente el de **BT**) a **tensión y frecuencia nominales**, con el otro **abierto**. Se miden $`V_{1}`$, $`I_{0}`$, $`P_{0}`$.
- La corriente es pequeña ⇒ las pérdidas en la rama serie son despreciables ⇒ se identifican **solo** $`r_{p}`$ y $`X_{m}`$:

```math
\begin{aligned}
& r_{p} = V_{1}^{2} / P_{0}\quad Q_{0} = \sqrt{(V_{1}\cdot I_{0})^{2} - P_{0}^{2}}\quad X_{m} = V_{1}^{2} / Q_{0}
\end{aligned}
```

- Los valores quedan referidos al lado donde se hizo la medición.

### 9.2 Ensayo de cortocircuito

- Se alimenta un enrollado (normalmente el de **AT**) con el otro **en cortocircuito**, a **voltaje reducido** tal que $`I_{1}`$ sea la **corriente nominal**. Se miden $`V_{1}`$, $`I_{1}`$, $`P_{\mathrm{cc}}`$.
- El voltaje es bajo ⇒ la rama de excitación es despreciable ⇒ se identifica la impedancia **serie** total:

```math
\begin{aligned}
& R_{\mathrm{eq}} = P_{\mathrm{cc}} / I_{1}^{2}\quad Q_{\mathrm{cc}} = \sqrt{(V_{1}\cdot I_{1})^{2} - P_{\mathrm{cc}}^{2}}\quad X_{\mathrm{eq}} = Q_{\mathrm{cc}} / I_{1}^{2} \\
& Z_{\mathrm{eq}} = R_{\mathrm{eq}} + j\cdot X_{\mathrm{eq}} = (r_{1} + a^{2}\cdot r_{2}) + j(x_{1} + a^{2}\cdot x_{2})
\end{aligned}
```

- Los valores quedan referidos al lado donde se alimentó.
- **Corriente nominal de cada lado:** $`I_{\mathrm{nom}} = S_{\mathrm{nom}} / V_{\mathrm{nom}}`$ del lado correspondiente.
- **Referir todo al mismo lado** antes de dibujar el circuito final. Si el ensayo de vacío se hizo en BT y el de cortocircuito en AT, hay que multiplicar $`r_{p}`$ y $`X_{m}`$ por $`a^{2}`$ para llevarlos a AT (o dividir $`R_{\mathrm{eq}}`$ y $`X_{\mathrm{eq}}`$ por $`a^{2}`$ para llevarlos a BT).
- Para separar $`R_{\mathrm{eq}}`$ y $`X_{\mathrm{eq}}`$ en $`r_{1}, r_{2}`$ y $`x_{1}, x_{2}`$ se suele **repartir por igual** ($`r_{1} = r_{2}'`$, $`x_{1} = x_{2}'`$) si no hay más información.

### 9.3 Ejemplo 5 — Trafo 20 kVA, 8000/240 V, 60 Hz (clase 9)

| Circuito abierto (lado BT) | Cortocircuito (lado AT) |
|---|---|
| $`V = 240\,\mathrm{V}`$, $`I = 7{,}133\,\mathrm{A}`$, $`P = 400\,\mathrm{W}`$ | $`V = 489\,\mathrm{V}`$, $`I = 2{,}5\,\mathrm{A}`$, $`P = 240\,\mathrm{W}`$ |

$`a = 8000/240 = 33{,}33`$

```math
\begin{aligned}
& \text{Rama de excitación } (\text{referida } a \mathrm{BT}) \\
& r_{p} = 240^{2}/400 = 144 \Omega \\
& Q_{0} = \sqrt{(240\cdot 7{,}133)^{2} - 400^{2}} = 1664{,}5\text{ VAr} \\
& X_{m} = 240^{2}/1664{,}5 = 34{,}6 \Omega \\
& \text{Rama serie } (\text{referida } a \mathrm{AT}) \\
& R_{\mathrm{eq}} = 240/2{,}5^{2} = 38{,}4 \Omega \\
& Q_{\mathrm{cc}} = \sqrt{(489\cdot 2{,}5)^{2} - 240^{2}} = 1198{,}7\text{ VAr} \\
& X_{\mathrm{eq}} = 1198{,}7/2{,}5^{2} = 191{,}8 \Omega \\
& \text{Excitación referida } a \mathrm{AT} (\times a^{2}) \\
& r_{p}' = 33{,}33^{2}\cdot 144 \approx 160 k\Omega \quad X_{m}' = 33{,}33^{2}\cdot 34{,}6 \approx 38{,}4 k\Omega
\end{aligned}
```

Comprobación: $`P_{\mathrm{Fe}} = V^{2}/r_{p}' = 8000^{2}/160\,000 = 400\,\mathrm{W}`$ ✔ (coincide con la potencia del ensayo de vacío).

---

## 10. Regulación de voltaje

**Definición:** variación del voltaje secundario cuando la carga (de fp dado) pasa de **plena carga a vacío**, con el voltaje primario constante, en porcentaje del voltaje nominal del secundario:

```math
\begin{aligned}
& \text{Reg } \% = (V_{1}/a - V_{2}) / V_{2} \cdot 100\quad (V_{2} \text{a plena carga})
\end{aligned}
```

Con el circuito aproximado referido al secundario y $`V_{2} = V_{2}\angle 0^{\circ}`$, corriente nominal $`I = S_{\mathrm{nom}}/V_{2}\angle \mp \psi`$:

```math
\begin{aligned}
& V_{1}/a = V_{2} + I\cdot (R_{\mathrm{eq}}'' + j\cdot X_{\mathrm{eq}}'')
\end{aligned}
```

![Diagrama fasorial para la regulación](img/fasorial_regulacion.svg)

- **Carga resistiva o inductiva (fp en atraso):** $`V_{1}/a > V_{2}`$ ⇒ regulación **positiva** (el voltaje cae al cargar).
- **Carga capacitiva (fp en adelanto):** la caída reactiva se compensa; la regulación puede ser **cero o negativa** ($`V_{2}`$ sube al cargar).
- La regulación depende del **fp de la carga**; siempre decir con qué fp se calcula.

### 10.1 Ejemplo 6 — Regulación en por unidad (trafo del ejemplo 5)

Base: $`S_{\mathrm{base}} = 20\,\mathrm{kVA}`$, $`V_{\mathrm{base},\mathrm{AT}} = 8000\,\mathrm{V}`$ ⇒ $`Z_{\mathrm{base}} = 8000^{2}/20\,000 = 3200 \Omega`$.

```math
\begin{aligned}
& Z_{\mathrm{eq},\mathrm{pu}} = (38{,}4 + j 191{,}8)/3200 = 0{,}012 + j 0{,}060\text{ pu} \\
& r_{p,\mathrm{pu}} = 160\,000/3200 = 50\text{ pu }\quad X_{m,\mathrm{pu}} = 38\,400/3200 = 12\text{ pu}
\end{aligned}
```

A plena carga $`I = 1\angle \mp \psi \text{ pu}`$ y $`V_{2} = 1\angle 0^{\circ}`$; entonces $`V_{1} = \vert 1 + I\cdot Z_{\mathrm{eq}}\vert`$:

| Carga | $`V_{1}`$ (pu) | Regulación |
|---|---|---|
| fp 0,8 en atraso | 1,0464 | **+4,64 %** |
| fp 1,0 | 1,0138 | **+1,38 %** |
| fp 0,8 en adelanto | 0,9752 | **−2,48 %** |

---

## 11. Eficiencia

```math
\begin{aligned}
& \eta  = P_{\mathrm{salida}} / P_{\mathrm{entrada}} \cdot 100 = V_{2}\cdot I_{2}\cdot \cos  \psi  / (V_{2}\cdot I_{2}\cdot \cos  \psi  + P_{\mathrm{Cu}} + P_{\mathrm{Fe}}) \cdot 100
\end{aligned}
```

con $`P_{\mathrm{Cu}} = (r_{1} + r_{2}')\cdot I^{2}`$ y $`P_{\mathrm{Fe}} = V_{1}^{2}/r_{p}`$.

Con una carga fraccional $`x = S/S_{\mathrm{nom}}`$ (misma tensión, mismo fp):

```math
\begin{aligned}
& P_{\mathrm{Cu}}(x) = x^{2} \cdot P_{\mathrm{Cu},\mathrm{nom}}\quad P_{\mathrm{Fe}} =\text{ constante} \\
& \eta (x) = x\cdot S_{\mathrm{nom}}\cdot \cos  \psi  / ( x\cdot S_{\mathrm{nom}}\cdot \cos  \psi  + P_{\mathrm{Fe}} + x^{2}\cdot P_{\mathrm{Cu},\mathrm{nom}} )
\end{aligned}
```

![Eficiencia vs. carga](img/eficiencia.svg)

- Las pérdidas en el **fierro** son prácticamente **independientes de la carga**; las pérdidas en el **cobre** crecen con $`I^{2}`$.
- La eficiencia es **máxima cuando $`P_{\mathrm{Cu}} = P_{\mathrm{Fe}}`$**, es decir, a la carga $`x_{\text{ópt}} = \sqrt{P_{\mathrm{Fe}} / P_{\mathrm{Cu},\mathrm{nom}}}`$.
- Dato frecuente: el ensayo da la pérdida de cobre a corriente nominal (o a otra fracción de carga). Si se da a media carga, $`P_{\mathrm{Cu},\mathrm{nom}} = P_{\mathrm{Cu}}(\tfrac{1}{2})/(\tfrac{1}{2})^{2} = 4\cdot P_{\mathrm{Cu}}(\tfrac{1}{2})`$.

### 11.1 Ejemplo 7 — Eficiencia (trafo del ejemplo 5, fp 0,8 en atraso)

$`P_{\mathrm{Fe}} = 400\,\mathrm{W}`$, $`P_{\mathrm{Cu},\mathrm{nom}} = 240\,\mathrm{W}`$ (a $`I = 2{,}5\,\mathrm{A}`$).

```math
\begin{aligned}
& \text{Plena carga } (x = 1):\quad P_{\mathrm{sal}} = 20\,000\cdot 0{,}8 = 16\,000\,\mathrm{W} \\
& \quad \eta  = 16\,000 / (16\,000 + 400 + 240) = 96{,}15 \% \\
& \text{Media carga } (x = 0{,}5): P_{\mathrm{sal}} = 8000\,\mathrm{W}, P_{\mathrm{Cu}} = 0{,}5^{2}\cdot 240 = 60\,\mathrm{W} \\
& \quad \eta  = 8000 / (8000 + 400 + 60) = 94{,}56 \% \\
& \text{Carga de máx}.\text{ eficiencia}: x_{\text{ópt}} = \sqrt{400/240} = 1{,}29 \to\quad \eta _{\text{máx}} \approx 96{,}3 \%
\end{aligned}
```

---

## 12. Sistema por unidad (introducción)

```math
\begin{aligned}
& \text{cantidad pu } =\text{ valor real } /\text{ valor base} \\
& S_{\mathrm{base}}, V_{\mathrm{base}} (\text{se eligen})\quad I_{\mathrm{base}} = S_{\mathrm{base}}/V_{\mathrm{base}}\quad Z_{\mathrm{base}} = V_{\mathrm{base}}^{2}/S_{\mathrm{base}}
\end{aligned}
```

- Se escogen como bases $`S`$ y $`V`$ (típicamente los **valores nominales** del transformador); el resto se deduce con las leyes eléctricas normales.
- En por unidad, el **transformador ideal desaparece** ($`a = 1`$): los parámetros valen lo mismo vistos desde AT o BT cuando se usa la base de cada lado.
- Ventajas: parámetros comparables entre equipos de distinta potencia ($`Z_{\mathrm{eq},\mathrm{pu}}`$ típico 0,01–0,10 pu) y sin tener que referir al otro lado. (Se profundiza en la PEP2.)
- Ver el ejemplo 6: $`Z_{\mathrm{base}} = 3200 \Omega`$ y $`Z_{\mathrm{eq},\mathrm{pu}} = 0{,}012 + j 0{,}060`$.

---

## 13. Errores comunes

1. **Mezclar unidades:** cm² vs m², cm vs m, mm vs m en $`\mathcal{R}  = l/(\mu \,\mathrm{A})`$. Pasar todo a SI antes.
2. **Olvidar $`\mu _{0}`$** en la reluctancia del entrehierro, o usar $`\mu  = \mu _{r}\cdot \mu _{0}`$ en el aire (en el aire $`\mu _{r} = 1`$).
3. **Usar $`\mu _{r} \to \infty`$ cuando no se puede:** el núcleo suele aportar 10–20 % de la reluctancia. Despreciarlo da entrehierro mayor y $`L`$ real menor al pedido.
4. **Confundir $`\mathcal{F}  = N\cdot i`$ con $`N\cdot \varphi`$:** $`\mathcal{F}`$ es la fuente (A·v); $`\lambda  = N\cdot \varphi`$ es el enlace de flujo (Wb·v).
5. **Aplicar la analogía eléctrica con núcleo saturado.**
6. **$`V_{\mathrm{rms}} = 4{,}44\cdot f\cdot N\cdot \varphi _{\mathrm{max}}`$:** $`\varphi _{\mathrm{max}}`$ es el valor **máximo** del flujo, no el rms.
7. **Creer que la corriente define el flujo máximo:** con voltaje impuesto, $`\varphi _{\mathrm{max}}`$ queda fijado por $`V/f`$; la corriente es la que se ajusta.
8. **Referir al revés:** impedancia **× $`a^{2}`$** al pasar de BT a AT, **÷ $`a^{2}`$** al pasar de AT a BT (con $`a = V_{\mathrm{AT}}/V_{\mathrm{BT}}`$). Voltajes $`\times a`$ / $`\div a`$, corrientes al revés.
9. **Mezclar lados:** $`r_{p}, X_{m}`$ del ensayo de vacío en BT con $`R_{\mathrm{eq}}, X_{\mathrm{eq}}`$ del cortocircuito en AT sin referir antes de sumar o dibujar.
10. **Tomar $`P_{0}`$ como si fuera potencia reactiva:** $`r_{p} = V^{2}/P_{0}`$ (activa) y $`X_{m} = V^{2}/Q_{0}`$ con $`Q_{0} = \sqrt{(V\cdot I_{0})^{2} - P_{0}^{2}}`$.
11. **Pérdidas de cobre a otra carga:** escalar con $`x^{2}`$, no con $`x`$.
12. **Regulación con signo equivocado en carga capacitiva:** puede ser negativa; no forzar a que sea positiva.
13. **Regulación vs. caída de tensión:** la regulación se calcula respecto de $`V_{2}`$ a plena carga (porcentaje de $`V_{2}`$), con el voltaje primario constante.
14. **Marcar mal los puntos de polaridad:** si $`i_{1}`$ entra y $`i_{2}`$ sale por los puntos, $`I_{1}/I_{2} = N_{2}/N_{1}`$ (con signo +).

---

## 14. Preguntas de autoevaluación

1. Un núcleo de $`l = 0{,}5\,\mathrm{m}`$, $`A = 10\text{ cm}^{2}`$, $`\mu _{r} = 4000`$. ¿Cuál es su reluctancia? ¿Y si se le corta un entrehierro de 1 mm (sin fringing)? ¿Qué porcentaje de la reluctancia total corresponde al entrehierro?
2. Dibuje el circuito eléctrico equivalente de un núcleo con **dos bobinas** en columnas distintas y una columna central. ¿Cómo se determina el sentido de cada fuente?
3. ¿Por qué un entrehierro "linealiza" el circuito magnético? ¿Qué desventaja tiene?
4. Explique con el lazo de histéresis qué son $`B_{r}`$ y $`H_{c}`$ y qué representa el área del lazo.
5. Una bobina de 500 vueltas se conecta a 220 V, 50 Hz. ¿Cuál es el flujo máximo? ¿Qué ocurre con el flujo si la frecuencia baja a 40 Hz con el mismo voltaje?
6. Dibuje $`v(t)`$ para una bobina de 100 vueltas cuyo flujo es triangular de 0 a 1 mWb en 5 ms y de vuelta a 0 en 5 ms.
7. ¿Por qué se laminan los núcleos y por qué se agrega silicio al acero?
8. ¿Qué condiciones definen al transformador ideal? ¿Qué relación de fase hay entre $`V_{1}`$ y $`V_{2}`$? ¿Y entre $`I_{1}`$ e $`I_{2}`$?
9. Un trafo de 1 kVA, 230/115 V. ¿Cuál es la corriente nominal de cada lado? ¿En qué lado haría el ensayo de vacío y en cuál el de cortocircuito? ¿Por qué?
10. Describa el efecto de cada elemento del circuito equivalente real ($`r_{1}`$, $`x_{1}`$, $`r_{p}`$, $`X_{m}`$, $`x_{2}'`$, $`r_{2}'`$) y la pérdida o fenómeno físico que representa.
11. Un trafo tiene $`P_{\mathrm{Fe}} = 300\,\mathrm{W}`$ y $`P_{\mathrm{Cu},\mathrm{nom}} = 600\,\mathrm{W}`$. ¿A qué fracción de carga es máxima su eficiencia?
12. ¿Por qué la regulación puede ser negativa? ¿Con qué tipo de carga ocurre?

**Respuestas breves**
1. $`\mathcal{R} _{c} = 0{,}5/(4000\cdot 4\pi \cdot 10^{-7}\cdot 10^{-3}) = 9{,}95\cdot 10^{4} \mathrm{A\cdot v}/\text{Wb}`$; $`\mathcal{R} _{g} = 10^{-3}/(4\pi \cdot 10^{-7}\cdot 10^{-3}) = 7{,}96\cdot 10^{5}`$; total $`8{,}95\cdot 10^{5}`$; el entrehierro es **89 %** del total.
5. $`\varphi _{\mathrm{max}} = 220/(4{,}44\cdot 50\cdot 500) = 1{,}98\,\mathrm{mWb}`$. A 40 Hz sube **25 %** ($`\varphi _{\mathrm{max}} \propto 1/f`$) ⇒ riesgo de saturación y mucha más corriente de vacío.
6. $`+0{,}2 \mathrm{Wb/s}\cdot 100 = +20\,\mathrm{V}`$ durante 5 ms y $`-20\,\mathrm{V}`$ durante los siguientes 5 ms (onda cuadrada).
9. $`I_{\mathrm{AT}} = 1000/230 = 4{,}35\,\mathrm{A}`$, $`I_{\mathrm{BT}} = 1000/115 = 8{,}70\,\mathrm{A}`$. Vacío en **BT** (tensión menor, más fácil de medir), cortocircuito en **AT** (corriente menor).
11. $`x_{\text{ópt}} = \sqrt{300/600} = 0{,}707`$ (≈ 71 % de la carga nominal).

---

## 15. Referencias

- S. J. Chapman, *Máquinas Eléctricas*, 5ª ed. (McGraw-Hill): Cap. 1 (1.4 El campo magnético; 1.5 Ley de Faraday) y Cap. 2 (2.1–2.7).
- A. E. Fitzgerald, C. Kingsley, S. D. Umans, *Electric Machinery*: capítulos de circuitos magnéticos y transformadores (como apoyo).
- Clases 1–9 del curso (diapositivas en Moodle).
