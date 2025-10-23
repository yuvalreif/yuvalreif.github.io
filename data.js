// Personal Information and Publications Data
// Update this file to modify your webpage content

const personalInfo = {
    name: "Yuval Reif",
    email: "yuval.reif@gmail.com",
    website: "yuvalreif.github.io",
    photo: "src/profile.png",

    bio: [
        "I'm a third-year PhD student advised by <a href=\"https://schwartz-lab-huji.github.io/\" target=\"_blank\">Prof. Roy Schwartz</a> at The Hebrew University of Jerusalem. My research focuses on word-level processing and tokenization in language models, examining how they construct word meanings from inputs, represent linguistic structure, and predict subsequent words.",
        "My primary goal is to develop novel vocabulary and tokenization approaches that enhance the multilingual capabilities and efficiency of LLMs, and ultimately to bridge the gap between high-resource and underrepresented languages. I’m also curious about interpretability, model evaluation, and the ways social biases and stereotypes emerge in language models. If you’re working on similar questions, I’m always happy to chat or brainstorm.",
    ],

    // Social links - update URLs as needed
    links: {
        twitter: "https://x.com/YuvalReif",
        scholar: "https://scholar.google.com/citations?user=6gOquYMAAAAJ",
        github: "https://github.com/yuvalreif",
        email: "mailto:yuval.reif@gmail.com"
    }
};

const publications = [
    {
        title: "Vocab Diet: Reshaping the Vocabulary of LLMs with Vector Arithmetic",
        authors: "Y. Reif, G. Kaplan, R. Schwartz",
        venue: "Preprint",
        status: "Under submission",
        year: 2025,
        description: "",
        abstract: "LLM vocabularies allocate many distinct tokens to word-form variations—like <em>Walk</em>, <em>walks</em>, and <em>walking</em>—leaving less room for infrequent words and multilingual coverage. We show that such forms can instead be composed from a base word and a small set of additive <em>transformation vectors</em> (e.g., <em>walk</em> + <em>past tense</em>), without modifying model weights. This reshaped, <em>compositional vocabulary</em> removes up to 10% of redundant tokens while expanding coverage and preserving performance, marking a shift from enumerating word forms to representing them through the structure of language itself.",
        links: {
            paper: "https://arxiv.org/pdf/2510.17001",
            code: "https://github.com/schwartz-lab-NLP/VocabDiet",
            projectPage: "https://vocabdiet.github.io"
        },
        bibtex: `@article{reif2025vocab,
  title={Vocab Diet: Reshaping the Vocabulary of LLMs with Vector Arithmetic},
  author={Reif, Yuval and Kaplan, Guy and Schwartz, Roy},
  journal={arXiv preprint arXiv:2510.17001},
  year={2025}
}` // TODO: Update when published
    },
    {
        title: "Follow the Flow: On Information Flow Across Textual Tokens in Text-to-Image Models",
        authors: "G. Kaplan, M. Toker, Y. Reif, Y. Belinkov, R. Schwartz",
        venue: "Preprint",
        status: "Under submission",
        year: 2025,
        description: "",
        abstract: "We analyze how text-to-image models distribute meaning across text tokens. Semantic information often concentrates in a few key tokens within a phrase, while others carry little weight. Occasionally, token interactions distort meaning, revealing that alignment issues may originate in text encoding rather than image generation.",
        links: {
            paper: "https://arxiv.org/abs/2504.01137",
            code: "",
            projectPage: ""
        },
        bibtex: `@article{kaplan2025follow,
  title={Follow the Flow: On Information Flow Across Textual Tokens in Text-to-Image Models},
  author={Kaplan, Guy and Toker, Michael and Reif, Yuval and Belinkov, Yonatan and Schwartz, Roy},
  journal={arXiv preprint arXiv:2504.01137},
  year={2025}
}` // TODO: Update when published
    },
    {
        title: "From Tokens to Words: On the Inner Lexicon of LLMs",
        authors: "G. Kaplan, M. Oren, Y. Reif, R. Schwartz",
        venue: "ICLR 2025",
        year: 2025,
        description: "",
        abstract: "Natural language is composed of words, but LLMs process sub-words as input. We present evidence that LLMs engage in an intrinsic detokenization process, where subword sequences are mapped into coherent whole-word representations extracted from FFN layers, suggesting that LLMs maintain a latent vocabulary beyond the tokenizer’s scope. Leveraging it enables vocabulary extension and input compression, improving efficiency without finetuning or accuracy degradation.",
        links: {
            paper: "https://arxiv.org/abs/2410.05864",
            code: "https://github.com/schwartz-lab-NLP/Tokens2Words",
            projectPage: ""
        },
        bibtex: `@inproceedings{
kaplan2025from,
title={From Tokens to Words: On the Inner Lexicon of {LLM}s},
author={Guy Kaplan and Matanel Oren and Yuval Reif and Roy Schwartz},
booktitle={The Thirteenth International Conference on Learning Representations},
year={2025},
url={https://openreview.net/forum?id=328vch6tRs}
}`
    },
    {
        title: "Beyond Performance: Quantifying and Mitigating Label Bias in LLMs",
        authors: "Y. Reif, R. Schwartz",
        venue: "NAACL 2024",
        year: 2024,
        description: "",
        abstract: "We systematically quantify label bias—models’ tendency to favor certain outputs—across 279 tasks and ten LLMs. Our findings show persistent bias even after debiasing, and we introduce a new calibration method that reduces both bias and error.",
        links: {
            paper: "https://arxiv.org/abs/2405.02743",
            code: "https://github.com/schwartz-lab-NLP/label-bias",
            projectPage: ""
        },
        bibtex: `@inproceedings{reif-schwartz-2024-beyond,
    title = "Beyond Performance: Quantifying and Mitigating Label Bias in {LLM}s",
    author = "Reif, Yuval  and
      Schwartz, Roy",
    editor = "Duh, Kevin  and
      Gomez, Helena  and
      Bethard, Steven",
    booktitle = "Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers)",
    month = jun,
    year = "2024",
    address = "Mexico City, Mexico",
    publisher = "Association for Computational Linguistics",
    url = "https://aclanthology.org/2024.naacl-long.378/",
    doi = "10.18653/v1/2024.naacl-long.378",
    pages = "6784--6798",
    abstract = "Large language models (LLMs) have shown remarkable adaptability to diverse tasks, by leveraging context prompts containing instructions, or minimal input-output examples. However, recent work revealed they also exhibit *label bias*{---}an undesirable preference toward predicting certain answers over others. Still, detecting and measuring this bias reliably and at scale has remained relatively unexplored. In this study, we evaluate different approaches to quantifying label bias in a model{'}s predictions, conducting a comprehensive investigation across 279 classification tasks and ten LLMs. Our investigation reveals substantial label bias in models both before and after debiasing attempts, as well as highlights the importance of outcomes-based evaluation metrics, which were not previously used in this regard. We further propose a novel label bias calibration method tailored for few-shot prompting, which outperforms recent calibration approaches for both improving performance and mitigating label bias. Our results emphasize that label bias in the predictions of LLMs remains a barrier to their reliability."
}`
    },
    {
        title: "Fighting Bias with Bias: Promoting Model Robustness by Amplifying Dataset Biases",
        authors: "Y. Reif, R. Schwartz",
        venue: "ACL 2023, Findings",
        year: 2023,
        description: "",
        abstract: "We argue that amplifying, rather than filtering, dataset biases better exposes model vulnerabilities. Our bias-amplified training and anti-biased evaluation splits offer a stronger benchmark for assessing true robustness beyond superficial cues.", // TODO: Add abstract
        links: {
            paper: "https://arxiv.org/abs/2305.18917",
            code: "",
            projectPage: ""
        },
        bibtex: `@inproceedings{reif-schwartz-2023-fighting,
    title = "Fighting Bias With Bias: Promoting Model Robustness by Amplifying Dataset Biases",
    author = "Reif, Yuval  and
      Schwartz, Roy",
    editor = "Rogers, Anna  and
      Boyd-Graber, Jordan  and
      Okazaki, Naoaki",
    booktitle = "Findings of the Association for Computational Linguistics: ACL 2023",
    month = jul,
    year = "2023",
    address = "Toronto, Canada",
    publisher = "Association for Computational Linguistics",
    url = "https://aclanthology.org/2023.findings-acl.833/",
    doi = "10.18653/v1/2023.findings-acl.833",
    pages = "13169--13189",
    abstract = "NLP models often rely on superficial cues known as dataset biases to achieve impressive performance, and can fail on examples where these biases do not hold. Recent work sought to develop robust, unbiased models by filtering biased examples from training sets. In this work, we argue that such filtering can obscure the true capabilities of models to overcome biases, which might never be removed in full from the dataset. We suggest that in order to drive the development of models robust to subtle biases, dataset biases should be amplified in the training set. We introduce an evaluation framework defined by a bias-amplified training set and an anti-biased test set, both automatically extracted from existing datasets. Experiments across three notions of bias, four datasets and two models show that our framework is substantially more challenging for models than the original data splits, and even more challenging than hand-crafted challenge sets. Our evaluation framework can use any existing dataset, even those considered obsolete, to test model robustness. We hope our work will guide the development of robust models that do not rely on superficial biases and correlations. To this end, we publicly release our code and data."
}`
    }
];