# Open note: the counting inequality and the causal diamond

*A structural neighbour of the effective-discreteness chain, read against it line by line.*

*Created 2026-11-26. Status of the whole note: `[OPEN]`. It changes no label in the treatise and none in `effective-discreteness.md`. The owner arbitrates whether any of it is promoted.*

---

## 0. What this note is

On 23 November 2026 V. Chandrasekaran posted "An algebraic quantization of gravity from the null cone" (arXiv:2611.34924v1). Among much else it argues that a bounded region of spacetime (a causal diamond of given maximum size) has a finite-dimensional Hilbert space, so that its area takes finitely many values.

This note asks one question: is that result related to DP's effective-discreteness theorem by more than resemblance? The answer reached here is: **yes, by one shared lemma, and no further.** Both results are instances of the same elementary counting inequality. They differ in what supplies the finiteness that makes the inequality bite.

**What was read and what was not.** The finiteness argument (the paper's §2, §5.1, §5.2 and Appendix D.2) was read step by step. The construction it rests on (§3–§4, the reduced phase space and the Hilbert-space representation) was **not** checked. The paper is a single-author preprint, days old and unrefereed. Everything below is conditional: *if it stands*.

**Labels** as in the rest of the repo: `[DERIVED]`, `[INTERPRETED]`, `[IMPORTED]`, `[CONJECTURED]`, `[POST-HOC]`, `[OPEN]`.

---

## 1. The paper's finiteness argument, reduced to its core

Notation: $\mathscr{A}$ is the area of the corner of the diamond, $\ell$ the cap on the reading of the paper's gravitational clock, and $s = \mathscr{A}/(4 G_N \hbar)$ the area in Planck units.

1. **The clock cap bounds the area.** The paper's (5.21): $\mathscr{A} \leq 4\pi\ell^2/(1-\epsilon)^2$, so $0 \leq s \leq s_*$ with $s_* = \pi\ell^2/\big(G_N\hbar(1-\epsilon)^2\big)$.
2. **Each state carries a thermal weight in the area.** Gluing the diamond to its time reflection weights a state of area $\mathscr{A}$ by $e^{-s}$ (5.23). Since $s \leq s_*$, every allowed state weighs at least $e^{-s_*}$.
3. **The sum over states must reproduce the uncut amplitude.** Cutting the region and summing over a complete set of states on the cut must give the same answer as not cutting (the paper's use of diffeomorphism invariance, (4.29)). The uncut amplitude is finite.
4. **Hence finitely many states.** A finite total made of terms each at least $e^{-s_*}$ has finitely many terms. The paper states the result as (5.39): $Z = \operatorname{Tr} e^{-s} < \infty$ and $d = \dim\mathcal{H} = Z\operatorname{Tr}(\rho\, e^{s}) \leq Z\,e^{s_*}$.

The paper's actual route through step 3 is longer: it compares the sign of a boosted graviton two-point function on the cut and uncut sides (5.29–5.38). On this reading that detour exists because only *ratios* of amplitudes are controlled perturbatively, not their absolute size. That is this note's reading, not a statement in the paper.

**The control case.** In the paper's two-dimensional model (JT gravity, §2) the region is bounded in the same way and the weight has the same form, but infinitely many orthogonal states all carry the *same* weight, so the trace diverges (2.17). The bound on size alone yields nothing. Finiteness in four dimensions needs the extra fact that the size cap also restricts what can be distinguished inside (shear changes the clock reading).

---

## 2. The shared lemma

**Lemma (counting inequality).** `[IMPORTED — elementary; standard statistical mechanics]`
Let $W$ be a positive operator with $\operatorname{Tr} W = Z < \infty$. If $W \geq w\,\mathbb{1}$ on a subspace $\mathcal{S}$ with $w > 0$, then $\dim\mathcal{S} \leq Z/w$. With $W = e^{-\beta H}$ and $\mathcal{S}$ the states of energy at most $E$:

$$\ln(\text{number of states below } E) \;\leq\; \beta E + \ln Z \;=\; \beta\,(E - F), \qquad F = -\tfrac{1}{\beta}\ln Z .$$

**The paper is this lemma** with $H$ the boost generator $\mathscr{K} = \mathscr{A}/(8\pi G_N)$ and $\beta = 2\pi/\hbar$, since $e^{-s} = e^{-2\pi\mathscr{K}/\hbar}$. Read as a temperature, $\hbar/2\pi$ per unit rapidity is the Unruh temperature. (That identification is standard but is this note's, not quoted from the paper.) The paper also uses the lemma verbatim, with an ordinary temperature, for the energy spectrum at an AdS boundary (5.46).

**DP's theorem is this lemma plus a budget.** Landauer's floor (L1) is the lemma applied to a register: $N$ reliably distinguishable register states at a common energy have $Z = N$ and $F = -k_BT\ln N$, and resetting the register costs work $W \geq \Delta F = k_BT\ln N$. The theorem then adds A2, $W \leq E$, to get $\ln N \leq E/k_BT$.

So the two bounds line up as:

| | Paper (causal diamond) | DP (effective discreteness) |
|---|---|---|
| What is counted | orthogonal states of a region | outcomes a readable record discriminates (D1) |
| Energy-like quantity | boost generator $\mathscr{A}/8\pi G_N$ | free energy spent in the epoch |
| Its bound | geometric: the clock cap $\ell$ | A2: finite budget $E$ |
| Temperature | $\hbar/2\pi$, fixed by geometry | $T > 0$ of the coldest coupled reservoir (A3) |
| The bound | $\ln d \leq s_* + \ln Z$ | $\ln N \leq E/k_BT$ |
| What makes it finite | the uncut gravitational amplitude is finite | the budget is finite |
| Bound alone suffices? | No (JT control case) | No (vacuous without L1 and $T>0$) |

Status of the claim "both are instances of the counting inequality": `[DERIVED]` as mathematics, given the paper's (5.21), (5.23), (5.39) and DP's ledger. It is a statement about the *form* of two arguments.

---

## 3. What this does not show

1. **Not convergence.** Neither result derives the other. The lemma is common property of all statistical mechanics; sharing it is necessary for kinship, not sufficient.
2. **The $\ln Z$ term is where they part.** In the paper the bound is $d \leq Z e^{s_*}$ with $Z \leq d$, so the inequality is idle until $Z < \infty$ is supplied, and gravity supplies it (step 3). In DP the register's $\ln Z$ *is* $\ln N$, and the theorem's content is the budget placed on the work that pays for it. Same lemma, different supplier of finiteness.
3. **Region versus observer.** The paper counts states of a region, whoever looks. DP counts records of an OLU and is silent on ontology (scope fence §4.1). The paper's framing is relational (the region is defined by a clock that belongs to the system, and the count is of preparable, distinguishable states) but it is not an observer-cost argument.
4. **Not quantum discreteness from DP.** The paper imports Hilbert space, general relativity and the path integral. DP imports quantum mechanics wholesale (scope fence §4.3). Nothing here lets DP claim the paper's area spectrum. Any such suggestion would be `[POST-HOC]`.
5. **No reservoir, no cryogenic loophole, on the paper's side.** Its temperature is fixed by geometry. DP's G3 has no counterpart there.
6. **The paper's own soft spots.** The existence of the starting state (§5.1) is described by its author as "strong evidence", with one step "a heuristic". The cut-equals-uncut step is a physical assumption. The comparison uses one-loop perturbation theory about a smooth background.

---

## 4. The one claim that could be wrong

It is tempting to say the paper "relies on distinction as primitive" because it must first draw the distinctions it imports. That is true of every theory, including false ones, so it predicts nothing. It is not offered here.

The narrower claim, which this paper could have contradicted and did not:

> **Shape conjecture.** `[CONJECTURED]` Every sound derivation of finite state-count or finite resolution has the form *bounded resource + a positive cost per distinguishable state ⇒ finite count*. A bound on the resource alone never suffices.

Evidence so far: DP's theorem (budget + Landauer + $T>0$); the paper's four-dimensional result (area cap + weight $e^{-s}$ + finite total); and, as the control, the paper's JT case, where the cap is present, the per-state cost fails to discriminate, and the count is infinite. A derivation of finiteness from a bound alone would refute it.

---

## 5. The Bekenstein route, for the record

A second, older route connects the two numerically. It is recorded so nobody rediscovers it and mistakes it for new.

Take DP's bound $\ln N \leq E/k_BT$ for an OLU confined to a region of radius $R$. Import two facts: the region holds at most $E \leq Rc^4/2G$ before it is a black hole (Schwarzschild, the same import as Theorem 1.6), and no reservoir inside it is colder than about $k_BT \sim \hbar c/2\pi R$ (no mode fits below that energy). Then

$$\ln N \;\leq\; \frac{Rc^4}{2G}\cdot\frac{2\pi R}{\hbar c} \;=\; \frac{\pi R^2 c^3}{G\hbar} \;=\; \frac{4\pi R^2}{4\,\ell_P^2},$$

which is the paper's $s_*$ with $R = \ell$.

This is the textbook passage from the Bekenstein bound to the holographic bound, not a DP result. `[IMPORTED]` throughout, and the exact coefficient depends on the choice of temperature (the Hawking value $\hbar c/4\pi R$ gives twice this). Its only interest for DP: inside a bounded region both A2's ceiling on $E$ and A3's floor on $T$ are set by the region's size, which is one way G3's open quantitative unification might be closed. `[OPEN]`.

---

## 6. Proposed handling

- Keep this as an open note. No relabel anywhere.
- If the owner wants a line in the treatise (§1.5), the defensible wording is: *"A 2026 preprint (Chandrasekaran) reaches finite state-count for a bounded gravitational region by the same counting inequality, with a different source of finiteness; see the open note."* Nothing stronger.
- Revisit if the paper is refereed, corrected or withdrawn.
