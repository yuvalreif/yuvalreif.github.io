// Personal Information and Publications Data
// Update this file to modify your webpage content

const personalInfo = {
    name: "Yuval Reif",
    email: "yuval.reif@gmail.com",
    website: "yuvalreif.github.io",
    photo: "src/profile.png",

    bio: [
        "I'm a PhD candidate at the Hebrew University of Jerusalem, advised by <a href=\"https://schwartz-lab-huji.github.io/\" target=\"_blank\">Prof. Roy Schwartz</a>. My research focuses on the interface between text and language models: how text is segmented into units for processing, and how models build word representations from them.",
        "By combining interpretability analyses with pretraining experiments, I aim to design vocabularies that make language models more efficient to train and serve, across languages. This work ranges from pretraining models with structured tokens to adapting the vocabularies of existing models. I'd also like to take these questions beyond text, to any data cut into discrete units.",
        "Before my PhD, I spent four years developing computer vision models at Mobileye. If you're working on similar questions, I'm always happy to chat or brainstorm.",
    ],

    // Social links - update URLs as needed
    links: {
        twitter: "https://x.com/YuvalReif",
        scholar: "https://scholar.google.com/citations?user=6gOquYMAAAAJ",
        github: "https://github.com/yuvalreif",
        email: "mailto:yuval.reif@gmail.com"
    }
};

// Visit statistics (GoatCounter, no cookies). Put the site code here, i.e. "NAME" from
// NAME.goatcounter.com. Nothing is loaded or counted while it is empty.
const analytics = {
    goatcounterCode: ""
};

// News, newest first. The text can include HTML links.
const news = [
    {
        date: "Dec 2026",
        text: "Invited talks at Bar-Ilan University and at Ben-Gurion University (Yuval Pinter's lab): <em>The Vocabulary as a Design Space: From Word Representations to Efficient Tokenization</em>."
    },
    {
        date: "Nov 2026",
        text: "We are organizing <a href=\"https://iscol-meeting.github.io/iscol2026/\" target=\"_blank\" rel=\"noopener noreferrer\">ISCOL 2026</a>, the Israel Seminar on Computational Linguistics. It will be held on December 23, 2026 at the Hebrew University of Jerusalem. Come share your work, meet the Israeli NLP community, and say hi!"
    },
    {
        date: "Jul 2026",
        text: "Two papers accepted to COLM 2026: <a href=\"https://co-bpe.github.io\" target=\"_blank\" rel=\"noopener noreferrer\">More Than Words</a> (Oral) and <a href=\"https://arxiv.org/abs/2604.15574\" target=\"_blank\" rel=\"noopener noreferrer\">Why Fine-Tuning Encourages Hallucinations and How to Fix It</a>."
    },
    {
        date: "Apr 2026",
        text: "Two papers accepted to ACL 2026: <a href=\"https://arxiv.org/abs/2504.01137\" target=\"_blank\" rel=\"noopener noreferrer\">Follow the Flow</a> (main conference) and <a href=\"https://vocabdiet.github.io\" target=\"_blank\" rel=\"noopener noreferrer\">Vocab Diet</a> (Findings)."
    },
    {
        date: "Jan 2025",
        text: "<a href=\"https://arxiv.org/abs/2410.05864\" target=\"_blank\" rel=\"noopener noreferrer\">From Tokens to Words</a> accepted to ICLR 2025."
    }
];

const publications = [
    {
        title: "More Than Words: Compositional Tokenization for Efficient Language Models",
        authors: "Yuval Reif, Guy Kaplan, Roy Schwartz",
        venue: "COLM 2026",
        status: "Oral",
        year: 2026,
        description: "",
        abstract: "CoBPE represents a phrase like <em>On the table.</em> as a single token: a base word (<em>table</em>) with reusable modifiers for function words, punctuation and capitalization. In pretraining from scratch, it shortens sequences by 30% and improves downstream performance over standard BPE at matched training compute.",
        links: {
            paper: "https://arxiv.org/abs/2610.05597",
            code: "https://github.com/schwartz-lab-NLP/cobpe",
            projectPage: "https://co-bpe.github.io"
        },
        bibtex: `@inproceedings{reif2026more,
  title={More Than Words: Compositional Tokenization for Efficient Language Models},
  author={Yuval Reif and Guy Kaplan and Roy Schwartz},
  booktitle={Third Conference on Language Modeling},
  year={2026},
  url={https://openreview.net/forum?id=Yw16kddexd}
}`
    },
    {
        title: "Why Fine-Tuning Encourages Hallucinations and How to Fix It",
        authors: "Guy Kaplan, Zorik Gekhman, Zhen Zhu, Lotem Rozner, Yuval Reif, Swabha Swayamdipta, Derek Hoiem, Roy Schwartz",
        venue: "COLM 2026",
        year: 2026,
        description: "",
        abstract: "Fine-tuning on new facts can make a language model hallucinate about facts it already knew. We find that a main driver is interference between similar facts, and show that self-distillation lets the model learn new facts while minimizing the forgetting.",
        links: {
            paper: "https://arxiv.org/abs/2604.15574",
            code: "https://github.com/schwartz-lab-NLP/finetuning-hallucinations",
            projectPage: ""
        },
        bibtex: `@article{kaplan2026why,
  title={Why Fine-Tuning Encourages Hallucinations and How to Fix It},
  author={Kaplan, Guy and Gekhman, Zorik and Zhu, Zhen and Rozner, Lotem and Reif, Yuval and Swayamdipta, Swabha and Hoiem, Derek and Schwartz, Roy},
  journal={arXiv preprint arXiv:2604.15574},
  year={2026},
  note={Published at COLM 2026}
}`
    },
    {
        title: "The Roots of Performance Disparity in Multilingual Language Models: Intrinsic Modeling Difficulty or Design Choices?",
        authors: "Chen Shani, Yuval Reif, Nathan Roll, Dan Jurafsky, Ekaterina Shutova",
        venue: "Survey",
        year: 2026,
        description: "",
        abstract: "Multilingual language models perform unevenly across languages. This survey asks whether the gaps reflect intrinsic linguistic difficulty or design choices such as tokenization, encoding and data exposure, and gives recommendations for more balanced models.",
        links: {
            paper: "https://arxiv.org/abs/2601.07220",
            code: "",
            projectPage: ""
        },
        bibtex: `@article{shani2026roots,
  title={The Roots of Performance Disparity in Multilingual Language Models: Intrinsic Modeling Difficulty or Design Choices?},
  author={Shani, Chen and Reif, Yuval and Roll, Nathan and Jurafsky, Dan and Shutova, Ekaterina},
  journal={arXiv preprint arXiv:2601.07220},
  year={2026}
}`
    },
    {
        title: "Vocab Diet: Reshaping the Vocabulary of LLMs via Vector Arithmetic",
        authors: "Yuval Reif, Guy Kaplan, Roy Schwartz",
        venue: "ACL 2026, Findings",
        year: 2026,
        description: "",
        abstract: "LLM vocabularies store <em>walk</em>, <em>walked</em> and <em>Walk</em> as separate tokens. We show that such forms can be composed from a base word and a shared transformation vector, freeing 10–40% of vocabulary slots with minimal impact on downstream performance.",
        links: {
            paper: "https://arxiv.org/abs/2510.17001",
            code: "https://github.com/schwartz-lab-NLP/VocabDiet",
            projectPage: "https://vocabdiet.github.io"
        },
        bibtex: `@inproceedings{reif-etal-2026-vocab,
    title = "Vocab Diet: Reshaping the Vocabulary of {LLM}s via Vector Arithmetic",
    author = "Reif, Yuval  and
      Kaplan, Guy  and
      Schwartz, Roy",
    editor = "Liakata, Maria  and
      Moreira, Viviane P.  and
      Zhang, Jiajun  and
      Jurgens, David",
    booktitle = "Findings of the {A}ssociation for {C}omputational {L}inguistics: {ACL} 2026",
    month = jul,
    year = "2026",
    address = "San Diego, California, United States",
    publisher = "Association for Computational Linguistics",
    url = "https://aclanthology.org/2026.findings-acl.1618/",
    doi = "10.18653/v1/2026.findings-acl.1618",
    pages = "32334--32352",
    ISBN = "979-8-89176-395-1"
}`
    },
    {
        title: "Follow the Flow: On Information Flow Across Textual Tokens in Text-to-Image Models",
        authors: "Guy Kaplan, Michael Toker, Yuval Reif, Yonatan Belinkov, Roy Schwartz",
        venue: "ACL 2026",
        year: 2026,
        description: "",
        abstract: "We trace how meaning is distributed across tokens in the text encoders of text-to-image models. One or two tokens usually carry a whole expression, but words sometimes leak into each other: in <em>a pool by a table</em>, the token <em>pool</em> comes to represent a pool table.",
        links: {
            paper: "https://arxiv.org/abs/2504.01137",
            code: "",
            projectPage: ""
        },
        bibtex: `@inproceedings{kaplan-etal-2026-follow,
    title = "Follow the Flow: On Information Flow Across Textual Tokens in Text-to-Image Models",
    author = "Kaplan, Guy  and
      Toker, Michael  and
      Reif, Yuval  and
      Belinkov, Yonatan  and
      Schwartz, Roy",
    editor = "Liakata, Maria  and
      Moreira, Viviane P.  and
      Zhang, Jiajun  and
      Jurgens, David",
    booktitle = "Proceedings of the 64th Annual Meeting of the {A}ssociation for {C}omputational {L}inguistics (Volume 1: Long Papers)",
    month = jul,
    year = "2026",
    address = "San Diego, California, United States",
    publisher = "Association for Computational Linguistics",
    url = "https://aclanthology.org/2026.acl-long.1575/",
    doi = "10.18653/v1/2026.acl-long.1575",
    pages = "34139--34157",
    ISBN = "979-8-89176-390-6"
}`
    },
    {
        title: "From Tokens to Words: On the Inner Lexicon of LLMs",
        authors: "Guy Kaplan, Matanel Oren, Yuval Reif, Roy Schwartz",
        venue: "ICLR 2025",
        year: 2025,
        description: "",
        abstract: "LLMs read words as sub-word tokens. We show that they fuse these tokens back into whole-word representations in their early layers, drawing on an inner lexicon that extends beyond the tokenizer's vocabulary, and use this to add new words without finetuning.",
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
        authors: "Yuval Reif, Roy Schwartz",
        venue: "NAACL 2024",
        year: 2024,
        description: "",
        abstract: "LLMs often favor certain labels regardless of the input. We measure this label bias across 279 tasks and ten LLMs, find that it persists even after debiasing, and introduce a calibration method that reduces both bias and error.",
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
        authors: "Yuval Reif, Roy Schwartz",
        venue: "ACL 2023, Findings",
        year: 2023,
        description: "",
        abstract: "Prior work filters biased examples out of training sets. We argue for amplifying them instead. Bias-amplified training splits with anti-biased test splits give a harder and more revealing test of model robustness.",
        links: {
            paper: "https://arxiv.org/abs/2305.18917",
            code: "https://github.com/schwartz-lab-NLP/fight-bias-with-bias",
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