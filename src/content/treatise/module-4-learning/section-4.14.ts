import type { Section } from '../types';

export const section4_14: Section = {
  id: '4.14',
  title: 'Inference Learning',
  subtitle: 'The Learner Supplies the One New Distinction',
  epistemicStatus: 'open',
  content: [
    // =========================================================================
    // STATUS
    // =========================================================================
    {
      type: 'note',
      variant: 'editorial',
      content:
        '**Status: PROPOSED / OPEN.** Drafted 2026-12-07 from a conversation Tom Cassidy had with another model about Module 4, on the parts he said yes to. Nothing here is ruled. The section proposes a mechanism and states the predictions that would test it; it does not claim the mechanism is established, and its mathematics is an empirical heuristic, not a derivation from the axioms.',
    },

    // =========================================================================
    // THE STRONGEST IDEA: SURPRISE AND RESOLUTION AS DIFFERENT AND SAME
    // =========================================================================
    {
      type: 'heading',
      level: 2,
      content: 'Surprise and Resolution as Difference and Sameness',
      id: 'surprise-and-resolution',
    },
    {
      type: 'paragraph',
      content:
        'The originating insight of the framework is that learning is the processing of sameness and difference (§4.3). A distinction forms through the simultaneous recognition of what belongs together and what belongs apart. Consider what happens in a successful inference event:',
    },
    {
      type: 'list',
      style: 'numbered',
      items: [
        { content: '**Prediction** — the learner applies the network they already have.' },
        {
          content:
            '**Surprise** — the outcome exposes a difference the network cannot absorb. This is difference-processing that fails to land.',
        },
        {
          content:
            '**Resolution** — the learner finds a sameness at a level they did not have before. This is same-processing, one level up.',
        },
        { content: '**Learning** — the network has been reconfigured, not merely added to.' },
      ],
    },
    {
      type: 'paragraph',
      content:
        'Surprise and resolution are, on this reading, the experiential face of difference-processing and same-processing. The unexpected observation triggers a reorganisation of existing distinctions rather than the addition of another fact. And it explains why neither half is enough on its own. Pure sameness is confirmation. Pure difference is unintelligibility.',
    },
    {
      type: 'paragraph',
      content: '**Inference is the discovery of sameness within apparent difference.**',
      emphasis: 'key',
    },

    // =========================================================================
    // A REFINEMENT OF THE ORDERING LAW
    // =========================================================================
    {
      type: 'heading',
      level: 2,
      content: 'A Refinement of the Ordering Law, Not a Layer Above It',
      id: 'refinement-of-the-ordering-law',
    },
    {
      type: 'paragraph',
      content:
        '§4.13 already states the ordering law: question N is question N−1\'s composition plus exactly one new distinction, and the method in one line is **minimum admitted, maximum minted**. The principle this section would otherwise want to add — *maximise novelty in the relationship, minimise it in the components* — is that same law seen from the learner\'s side. Familiar components are the composition already owned; the novel relationship is the one new distinction. Inference Learning is therefore a refinement of Least-Time Learning, not a third theory stacked on top of it.',
      emphasis: 'key',
    },
    {
      type: 'paragraph',
      content:
        'What is genuinely new is who makes the step. The learner **predicts** before the reveal, and **supplies the one new distinction themselves** rather than being told it. The inference gap is the ordering law\'s one new distinction, made by the learner. Calibrated at one link, it is consistent with Zenjin\'s practice of one ask per card. Wider than one link, it falls into the fourth quadrant below — potential overload.',
    },
    {
      type: 'paragraph',
      content:
        'This names a practice that already exists. Zenjin is built on zero explanation and inference-based learning: every card asks before anything is shown, and the only reveal is the right answer marked, never a word of explanation. A node met cold at its lowest rung, answered from an absurd example, is an inference event in exactly this sense. SSi has done the same for spoken language since 2009. The section states the principle; the engines came first. One addition follows from it for played (animated) cards: pause the scene before the outcome, ask what happens next, and play the ending as the resolve. That is still one ask, so still one new distinction. A separate predict card followed by an explain card is ruled out: it is two asks, and the second becomes telling.',
    },
    {
      type: 'table',
      id: 'tbl-novelty-quadrants',
      caption: 'Where the novelty sits',
      headers: ['', 'Familiar components', 'Unfamiliar components'],
      rows: [
        ['**Familiar relationship**', 'Practice', 'Acquisition'],
        ['**Unfamiliar relationship**', 'Inference', 'Potential overload'],
      ],
    },
    {
      type: 'paragraph',
      content:
        'Acquisition and inference are both useful mechanisms, and they are different. A powerful insight can be a radically new relationship between entirely familiar things; a trivial relationship between several unfamiliar things can be very hard to learn. SSi\'s LEGO architecture is a standing instance: by holding the components stable, it introduces novel configurations without asking the learner to acquire several new distinctions at once. Novelty is concentrated where it is productive.',
    },

    // =========================================================================
    // AN EXAMPLE
    // =========================================================================
    {
      type: 'heading',
      level: 2,
      content: 'An Example from Physics',
      id: 'example-velocity-time',
    },
    {
      type: 'paragraph',
      content:
        'A learner knows how to find the area of a rectangle, and knows that distance equals velocity multiplied by time (in a positive, constant-velocity example). They are shown a velocity–time graph. The aim is that they see the area under it as the displacement. A novice would rarely generate that principle from nothing — but every distinction it needs is already owned. The learner recognises that two operations held separately, the geometric one and the physical one, are the same operation seen through different lenses.',
    },
    {
      type: 'paragraph',
      content:
        'The new knowledge is prospectively non-obvious and retrospectively intuitive. The teacher need not explain the connection; the teacher arranges for the relevant distinctions to be available at the same moment. That is Inference Learning.',
    },

    // =========================================================================
    // COMPRESSION
    // =========================================================================
    {
      type: 'heading',
      level: 2,
      content: 'Surprise as the Price of an Inadequate Network, Resolution as Compression',
      id: 'compression',
    },
    {
      type: 'paragraph',
      content:
        'A network generates predictions. An observation that violates one is evidence that the network is insufficient. The learner can respond in several ways, and they do not change the network alike:',
    },
    {
      type: 'table',
      id: 'tbl-responses-to-surprise',
      caption: 'Responses to a violated prediction',
      headers: ['Response', 'Effect on the distinction network'],
      rows: [
        ['Ignore the observation', 'No change'],
        ['Memorise the exception', 'Adds an isolated distinction'],
        ['Receive an explanation', 'May construct a distinction with external guidance'],
        ['Resolve the discrepancy independently', 'Reorganises existing distinctions'],
        ['Discover a general principle', 'Potentially compresses many distinctions into one'],
      ],
    },
    {
      type: 'paragraph',
      content:
        'The last row is the one that matters most here. A learner holding twenty apparently unrelated distinctions may find, in one insight, that all twenty follow from a single principle. That is not knowledge acquisition; it is **knowledge compression** — more predictive power from fewer independently maintained distinctions. It is the mechanism §4.4 describes as chunking and §4.12 describes as notation, and it is the canon\'s own definition: *a concept is a compression* — a derivable relation that regenerates families of distinctions (§4.13). In the cost terms of §4.2, compression lowers $E_{\\text{maint}}$ for everything downstream, which is why an inference that compresses repays its effort many times over.',
    },

    // =========================================================================
    // THE LOCAL CRITERION
    // =========================================================================
    {
      type: 'heading',
      level: 2,
      content: 'A Local Criterion: An Empirical Heuristic',
      id: 'local-criterion',
    },
    {
      type: 'paragraph',
      content:
        'Let $n$ be the learner\'s current network, $q$ a candidate question, $G$ the expected durable improvement in the learner\'s distinction-making, and $C$ the expected effort-time cost. A local criterion for choosing the next interaction is:',
    },
    {
      type: 'math',
      latex: '\\eta(q, n) = \\frac{\\mathbb{E}[G \\mid q, n]}{\\mathbb{E}[C \\mid q, n]}',
      display: 'block',
      label: 'eq:inference-efficiency',
      description: 'Expected durable gain per unit of expected effort-time',
    },
    {
      type: 'paragraph',
      content:
        'Surprise and resolution are hypothesised **predictors** of $G$, not substitutes for it: a joke can be surprising and resolvable and teach nothing. The criterion is labelled for what it is — an **empirical heuristic serving Least-Time Learning**, not something derived from the two axioms.',
    },
    {
      type: 'note',
      variant: 'technical',
      content:
        'Two cautions. First, $G$ is the hard term: it is not observed directly and has to be measured by proxies — transfer to unseen problems, delayed retention. $C$ is the easy one; Zenjin and SSi already record time and hesitation. Second, a greedy rule that takes the best ratio at each step is not the same as the least-time trajectory. It can prefer a long chain of cheap, tiny steps to one dearer step that opens a shorter road. Least-Time Learning is the global claim; $\\eta$ is local search toward it, and inherits the open edge §4.13 names — a path can be locally unimprovable and globally beaten.',
    },

    // =========================================================================
    // THE ADAPTIVE LOOP
    // =========================================================================
    {
      type: 'heading',
      level: 2,
      content: 'The Individually Adaptive Inference Gap',
      id: 'adaptive-loop',
    },
    {
      type: 'paragraph',
      content:
        'The inference gap is not a property of the material. It is a relationship between the material and this learner\'s network, so it can be tuned per learner. The system does not need the whole network — only a good enough estimate of the part that bears on the next objective. For a given objective, several versions of an interaction can differ in how much of the inference is left to the learner. The loop:',
    },
    {
      type: 'list',
      style: 'numbered',
      items: [
        { content: '**Estimate existing distinctions** — the prior knowledge that bears on the objective.' },
        { content: '**Construct an inference opportunity** — supply the minimum necessary context.' },
        { content: '**Elicit a prediction** — activate the learner\'s existing model.' },
        { content: '**Reveal the outcome** — allow independent resolution before any explanation.' },
        { content: '**Probe the new distinction** — test transfer, not recall.' },
        { content: '**Update the learner model** — adjust the next gap.' },
      ],
    },
    {
      type: 'paragraph',
      content:
        'The loop measures the learner\'s ability to construct connections, not only their ability to answer questions. Inference Learning does not explain everything about learning: automatisation, arbitrary association, retention and rehearsal remain their own mechanisms (§4.5, §4.6). It names one particularly efficient way of building and reorganising conceptual distinctions.',
    },

    // =========================================================================
    // PREDICTIONS
    // =========================================================================
    {
      type: 'heading',
      level: 2,
      content: 'The Predictions',
      id: 'predictions',
    },
    {
      type: 'list',
      style: 'bullet',
      items: [
        {
          content:
            '**H1 — Resolution dependency.** At equal surprise, outcomes the learner resolves independently produce more durable conceptual learning than outcomes that need an external explanation. *Not testable as a within-system comparison: the told arm is the condition the theory predicts is worse, and the deployed systems do not give learners something suspected to be worse in order to test the method. The admissible test compares learners who met the idea by inference with learners taught it conventionally first — a cohort not yet available.*',
        },
        {
          content:
            '**H2 — Novelty concentration.** Novel relationships between familiar components produce more efficient learning than the same relationships presented alongside unfamiliar components. *Not yet readable from Zenjin\'s record: the dealer follows the §4.13 ordering law and only deals a new relationship once its parts are held, so the comparison cell (new relationship, new parts) is nearly empty by construction. A natural contrast will come from decay — a part held once and lost by the time the relationship above it is dealt — once learners have weeks of play behind them.*',
        },
        {
          content:
            '**H3 — Adaptive advantage.** Individually calibrated inference gaps produce more learning per unit of effort-time than fixed sequences.',
        },
        {
          content:
            '**H4 — Distinction compression.** A successful inference improves performance on related, previously unseen problems without separate instruction for each. *Readable now in a small form from Zenjin\'s record: how often the first card on a composed node whose parts the learner already holds is right first time, and how fast. Counts are small; it gives a direction, not a proof.*',
        },
        {
          content:
            '**H5 — Intrinsic reward.** The frequency of successful independent resolution predicts voluntary continued engagement without extrinsic reward. *The weakest of the five: engagement has many causes.*',
        },
      ],
    },
    {
      type: 'paragraph',
      content:
        'The outcomes to measure are learning efficiency, delayed retention and transfer — not whether learners say they enjoyed it.',
    },

    // =========================================================================
    // HONEST ANCESTRY
    // =========================================================================
    {
      type: 'heading',
      level: 2,
      content: 'Honest Ancestry',
      id: 'honest-ancestry',
    },
    {
      type: 'paragraph',
      content:
        'Almost every piece of this has a name already, and the names must be cited. **Predict–observe–explain** (White and Gunstone) is the loop\'s first half. **Cognitive conflict and conceptual change** — Piaget\'s accommodation; Posner, Strike, Hewson and Gertzog (1982) on the conditions under which a learner gives up a conception — is surprise driving reorganisation. **Productive failure** (Kapur) and **desirable difficulties** (Bjork) are the case for letting the learner struggle before being told. The **generation effect** and the **hypercorrection effect** are the case for the learner supplying the step and for confident errors being corrected well. Against all of these stands Kirschner, Sweller and Clark (2006), on the failure of minimal guidance — which is exactly why the gap here is **one link**, not "work it out". The predictive-processing framing of surprise is Friston\'s, already cited in §9.5.',
    },
    {
      type: 'paragraph',
      content:
        '**What this section adds**, tightly: (1) the same/different reading of surprise and resolution — surprise as difference-processing the network cannot absorb, resolution as same-processing one level up; (2) the one-link calibration — the inference gap identified with the ordering law\'s one new distinction, which places it between the guidance the minimal-guidance critique demands and the struggle productive failure prizes.',
      emphasis: 'key',
    },

    // =========================================================================
    // THE CANONICAL STATEMENT (PROPOSED)
    // =========================================================================
    {
      type: 'heading',
      level: 2,
      content: 'A Proposed Canonical Statement',
      id: 'proposed-statement',
    },
    {
      type: 'theorem',
      id: 'prop-inference-learning',
      label: 'proposition',
      name: 'Inference Learning',
      statement:
        'Inference Learning is the construction or reorganisation of distinctions through experiences that are prospectively non-obvious but retrospectively intuitive.\n\nAn inference opportunity arises when an observation differs from the expectations generated by a learner\'s existing distinction network, whilst remaining independently intelligible through the resources of that network.\n\nEffective instructional design concentrates novelty in the relationships between distinctions rather than unnecessarily introducing novelty into the distinctions themselves — the ordering law of §4.13, one new distinction at a time, with the learner making it.\n\nThe inference gap is not an intrinsic property of the instructional material, but a relationship between that material and the learner\'s current distinction network. It can therefore be individually optimised.\n\nInference Learning proposes that inference gaps calibrated at one link provide an efficient mechanism for distinction construction, reorganisation and compression, as a refinement of Least-Time Learning seen from the learner\'s side.',
      epistemicStatus: 'open',
      dependsOn: ['A1', 'A2'],
    },

    // =========================================================================
    // SPECULATIVE: THE AHA AS REWARD FOR COMPRESSION
    // =========================================================================
    {
      type: 'heading',
      level: 2,
      content: 'Speculative: The Aha as the Reward for Compression',
      id: 'aha-speculative',
    },
    {
      type: 'note',
      variant: 'editorial',
      content:
        '**Speculative.** Nothing in this subsection is claimed beyond the asking.',
    },
    {
      type: 'paragraph',
      content:
        'If the pleasure of an *aha* moment reflects the successful reorganisation or compression of a distinction network, then the intrinsic reward of understanding may serve a function: it encourages organisms to find more efficient representations of reality. Schmidhuber\'s compression-progress theory of curiosity makes a closely related proposal, and is its nearest ancestor. If it holds, humour, curiosity, scientific discovery, intellectual pleasure and learning sit within the same frame. It suggests one educational ambition:',
    },
    {
      type: 'paragraph',
      content: '**Design learning experiences in which the acquisition of understanding is itself the reward.**',
      emphasis: 'conclusion',
    },
  ],
  keyPoints: [
    'Status PROPOSED / OPEN: a mechanism and its predictions, not an established result (drafted 2026-12-07)',
    'Prediction → surprise (difference-processing the network cannot absorb) → resolution (same-processing one level up) → a reconfigured network; inference is the discovery of sameness within apparent difference',
    'A refinement of §4.13\'s ordering law, not a layer above it: the learner predicts first and supplies the one new distinction themselves',
    'Practice / acquisition / inference / overload: novelty in the relationship, not the components; wider than one link is overload',
    'Resolution that generalises is knowledge compression — §4.4 chunking, §4.12 notation, "a concept is a compression"',
    'η = E[G]/E[C] is an empirical heuristic serving Least-Time Learning; G is the hard term, and greedy best-ratio steps are not the least-time trajectory',
    'H1–H5 are testable in principle: H4 now, in small form, from Zenjin\'s record; H2 once decay supplies the contrast; H1 only against a conventionally taught cohort, never by giving learners the worse condition; H5 the weakest',
    'Ancestry: predict–observe–explain, conceptual change, productive failure, desirable difficulties, generation and hypercorrection, Kirschner–Sweller–Clark; the aha-as-compression speculation is Schmidhuber\'s neighbour',
  ],
};
