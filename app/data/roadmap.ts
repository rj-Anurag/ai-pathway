export type ResourceType = "docs" | "article" | "paper" | "video" | "course" | "github" | "medium" | "book";
export type Difficulty = "beginner" | "intermediate" | "advanced" | "expert";

export interface Resource {
  type: ResourceType;
  title: string;
  url: string;
  source?: string;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  estimatedHours: number;
  subtopics: string[];
  resources: Resource[];
  tags: string[];
}

export interface Phase {
  id: string;
  number: number;
  title: string;
  description: string;
  topics: Topic[];
}

export interface Track {
  id: string;
  title: string;
  tagline: string;
  description: string;
  colorClass: string;
  accentFrom: string;
  accentTo: string;
  borderColor: string;
  bgGlow: string;
  icon: string;
  totalHours: number;
  phases: Phase[];
}

export const roadmapData: Track[] = [
  // ─────────────────────────────────────────────────────────────
  // TRACK 1 — GENERATIVE AI
  // ─────────────────────────────────────────────────────────────
  {
    id: "gen-ai",
    title: "Generative AI",
    tagline: "From foundations to frontier models",
    description:
      "Master the mathematical foundations, transformer architecture, large language models, and cutting-edge generative techniques powering today's AI revolution.",
    colorClass: "purple",
    accentFrom: "#7c3aed",
    accentTo: "#a855f7",
    borderColor: "border-purple-700/40",
    bgGlow: "rgba(124, 58, 237, 0.08)",
    icon: "🧠",
    totalHours: 200,
    phases: [
      {
        id: "gen-ai-phase-1",
        number: 1,
        title: "Mathematical & Python Foundations",
        description:
          "Build the bedrock: linear algebra, calculus, probability, and Python ML libraries.",
        topics: [
          {
            id: "gen-ai-math",
            title: "Mathematics for AI",
            description:
              "Linear algebra, multivariable calculus, probability, and statistics form the language of deep learning.",
            difficulty: "beginner",
            estimatedHours: 30,
            subtopics: [
              "Vectors, Matrices & Tensor Operations",
              "Eigenvalues, SVD & Matrix Decompositions",
              "Gradient Calculus & Chain Rule",
              "Probability Distributions (Gaussian, Bernoulli, Categorical)",
              "Bayesian Inference & Maximum Likelihood",
              "Information Theory (Entropy, KL Divergence)",
            ],
            resources: [
              {
                type: "video",
                title: "3Blue1Brown: Essence of Linear Algebra",
                url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab",
                source: "YouTube",
              },
              {
                type: "video",
                title: "3Blue1Brown: Essence of Calculus",
                url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr",
                source: "YouTube",
              },
              {
                type: "course",
                title: "fast.ai: Practical Deep Learning for Coders",
                url: "https://course.fast.ai/",
                source: "fast.ai",
              },
              {
                type: "book",
                title: "Deep Learning Book – Goodfellow et al.",
                url: "https://www.deeplearningbook.org/",
                source: "MIT Press",
              },
              {
                type: "article",
                title: "Mathematics for Machine Learning (Free PDF)",
                url: "https://mml-book.github.io/",
                source: "Cambridge",
              },
              {
                type: "medium",
                title: "The Mathematics Every ML Engineer Should Know",
                url: "https://towardsdatascience.com/the-mathematics-every-machine-learning-engineer-should-know-by-heart-8f4d840a4888",
                source: "Towards Data Science",
              },
            ],
            tags: ["math", "foundations", "linear-algebra", "probability"],
          },
          {
            id: "gen-ai-python",
            title: "Python & ML Ecosystem",
            description:
              "NumPy, Pandas, Matplotlib, Scikit-learn — the data science stack every AI practitioner must know.",
            difficulty: "beginner",
            estimatedHours: 20,
            subtopics: [
              "NumPy Arrays, Broadcasting & Vectorization",
              "Pandas DataFrames & Data Wrangling",
              "Matplotlib & Seaborn Visualization",
              "Scikit-learn ML Pipelines",
              "Jupyter Notebooks Workflow",
              "GPU Programming with CUDA Concepts",
            ],
            resources: [
              {
                type: "docs",
                title: "NumPy Official Documentation",
                url: "https://numpy.org/doc/stable/",
                source: "NumPy",
              },
              {
                type: "course",
                title: "Kaggle: Python & ML Micro-Courses",
                url: "https://www.kaggle.com/learn",
                source: "Kaggle",
              },
              {
                type: "medium",
                title: "NumPy Tutorial: Your First Steps Into Data Science",
                url: "https://realpython.com/numpy-tutorial/",
                source: "Real Python",
              },
              {
                type: "docs",
                title: "Scikit-learn User Guide",
                url: "https://scikit-learn.org/stable/user_guide.html",
                source: "Scikit-learn",
              },
            ],
            tags: ["python", "numpy", "pandas", "scikit-learn"],
          },
        ],
      },
      {
        id: "gen-ai-phase-2",
        number: 2,
        title: "Neural Networks & Deep Learning",
        description:
          "Perceptrons to deep networks — understand how neural networks learn.",
        topics: [
          {
            id: "gen-ai-nn",
            title: "Neural Network Fundamentals",
            description:
              "Activation functions, forward/backward propagation, loss functions, and optimization algorithms.",
            difficulty: "beginner",
            estimatedHours: 25,
            subtopics: [
              "Perceptrons & Multi-Layer Perceptrons (MLP)",
              "Activation Functions (ReLU, GELU, Sigmoid, Softmax)",
              "Forward & Backward Propagation",
              "Gradient Descent Variants (SGD, Adam, AdaW)",
              "Regularization (Dropout, Batch Norm, Layer Norm, Weight Decay)",
              "Vanishing & Exploding Gradients",
            ],
            resources: [
              {
                type: "video",
                title: "3Blue1Brown: Neural Networks Deep Dive",
                url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi",
                source: "YouTube",
              },
              {
                type: "course",
                title: "Andrej Karpathy: Neural Networks Zero to Hero",
                url: "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ",
                source: "YouTube",
              },
              {
                type: "github",
                title: "micrograd – Tiny Autograd Engine by Karpathy",
                url: "https://github.com/karpathy/micrograd",
                source: "GitHub",
              },
              {
                type: "article",
                title: "CS231n: Convolutional Neural Networks (Stanford)",
                url: "https://cs231n.github.io/",
                source: "Stanford",
              },
              {
                type: "medium",
                title: "Backpropagation Explained Step by Step",
                url: "https://towardsdatascience.com/understanding-backpropagation-algorithm-7bb3aa2f95fd",
                source: "Towards Data Science",
              },
            ],
            tags: ["neural-networks", "backprop", "optimization"],
          },
          {
            id: "gen-ai-pytorch",
            title: "PyTorch & Deep Learning Frameworks",
            description:
              "Master PyTorch as the primary framework for modern AI research and production.",
            difficulty: "intermediate",
            estimatedHours: 20,
            subtopics: [
              "Tensors, Autograd & Computational Graphs",
              "nn.Module: Building Custom Models",
              "DataLoaders & Custom Datasets",
              "Training Loops & Checkpointing",
              "Mixed Precision Training (FP16/BF16)",
              "Distributed Training with DDP",
            ],
            resources: [
              {
                type: "docs",
                title: "PyTorch Official Tutorials",
                url: "https://pytorch.org/tutorials/",
                source: "PyTorch",
              },
              {
                type: "course",
                title: "PyTorch for Deep Learning – Udacity",
                url: "https://www.udacity.com/course/deep-learning-pytorch--ud188",
                source: "Udacity",
              },
              {
                type: "github",
                title: "PyTorch Examples Repository",
                url: "https://github.com/pytorch/examples",
                source: "GitHub",
              },
              {
                type: "medium",
                title: "PyTorch vs TensorFlow: A Head-to-Head Comparison",
                url: "https://towardsdatascience.com/pytorch-vs-tensorflow-spotting-the-difference-25c75777377b",
                source: "Towards Data Science",
              },
            ],
            tags: ["pytorch", "frameworks", "training"],
          },
        ],
      },
      {
        id: "gen-ai-phase-3",
        number: 3,
        title: "Transformer Architecture",
        description:
          "The architecture that changed everything — self-attention, multi-head attention, and positional encodings.",
        topics: [
          {
            id: "gen-ai-attention",
            title: "Attention Mechanism & Self-Attention",
            description:
              "Understand the Query-Key-Value formulation, scaled dot-product attention, and why transformers parallelise so well.",
            difficulty: "intermediate",
            estimatedHours: 15,
            subtopics: [
              "Sequence-to-Sequence Problems",
              "Scaled Dot-Product Attention (Q, K, V)",
              "Multi-Head Attention",
              "Positional Encoding (Absolute & Rotary RoPE)",
              "Encoder & Decoder Stacks",
              "Layer Normalization & Feed-Forward Blocks",
            ],
            resources: [
              {
                type: "paper",
                title: "Attention Is All You Need (Vaswani et al., 2017)",
                url: "https://arxiv.org/abs/1706.03762",
                source: "arXiv",
              },
              {
                type: "article",
                title: "The Illustrated Transformer – Jay Alammar",
                url: "https://jalammar.github.io/illustrated-transformer/",
                source: "Jay Alammar",
              },
              {
                type: "article",
                title: "The Annotated Transformer – Harvard NLP",
                url: "https://nlp.seas.harvard.edu/annotated-transformer/",
                source: "Harvard NLP",
              },
              {
                type: "video",
                title: "Andrej Karpathy: Let's Build GPT from Scratch",
                url: "https://www.youtube.com/watch?v=kCc8FmEb1nY",
                source: "YouTube",
              },
              {
                type: "medium",
                title: "Transformers Explained: Understanding the Model Behind GPT-3",
                url: "https://towardsdatascience.com/transformers-explained-visually-not-just-how-but-why-they-work-so-well-d840bd61a9d3",
                source: "Towards Data Science",
              },
            ],
            tags: ["transformers", "attention", "architecture"],
          },
          {
            id: "gen-ai-tokenization",
            title: "Tokenization & Embeddings",
            description:
              "BPE, WordPiece, SentencePiece — how raw text becomes model-ready tokens and embeddings.",
            difficulty: "intermediate",
            estimatedHours: 8,
            subtopics: [
              "Byte-Pair Encoding (BPE)",
              "WordPiece & Unigram Language Model",
              "SentencePiece Tokenizer",
              "Token Vocabulary Design",
              "Embedding Layers vs Frozen Embeddings",
              "Tokenizer Visualisation & Debugging",
            ],
            resources: [
              {
                type: "article",
                title: "Hugging Face: Summary of the Tokenizers",
                url: "https://huggingface.co/docs/transformers/tokenizer_summary",
                source: "Hugging Face",
              },
              {
                type: "github",
                title: "tiktoken – OpenAI Tokenizer",
                url: "https://github.com/openai/tiktoken",
                source: "GitHub",
              },
              {
                type: "medium",
                title: "A Deep Dive into Tokenization",
                url: "https://towardsdatascience.com/a-deep-dive-into-tokenization-3f94fae8add8",
                source: "Towards Data Science",
              },
            ],
            tags: ["tokenization", "BPE", "embeddings"],
          },
        ],
      },
      {
        id: "gen-ai-phase-4",
        number: 4,
        title: "Large Language Models (LLMs)",
        description:
          "GPT, BERT, T5, Llama, Claude, Gemini — anatomy and training objectives of frontier models.",
        topics: [
          {
            id: "gen-ai-llm-architectures",
            title: "LLM Architectures & Training Objectives",
            description:
              "Decoder-only (GPT), encoder-only (BERT), encoder-decoder (T5) — objectives that shape model behaviour.",
            difficulty: "intermediate",
            estimatedHours: 20,
            subtopics: [
              "Causal Language Modelling (CLM) – Decoder-only",
              "Masked Language Modelling (MLM) – Encoder-only",
              "Sequence-to-Sequence – Encoder-Decoder",
              "Scaling Laws (Chinchilla Paper)",
              "Pre-training Data Curation & Filtering",
              "Context Length & Positional Encoding Scaling",
            ],
            resources: [
              {
                type: "paper",
                title: "Language Models are Few-Shot Learners (GPT-3)",
                url: "https://arxiv.org/abs/2005.14165",
                source: "arXiv",
              },
              {
                type: "paper",
                title: "Llama 2: Open Foundation and Fine-Tuned Chat Models",
                url: "https://arxiv.org/abs/2307.09288",
                source: "arXiv",
              },
              {
                type: "paper",
                title: "Training Compute-Optimal LLMs (Chinchilla)",
                url: "https://arxiv.org/abs/2203.15556",
                source: "arXiv",
              },
              {
                type: "docs",
                title: "Anthropic: Claude Model Card",
                url: "https://www.anthropic.com/research/model-card",
                source: "Anthropic",
              },
              {
                type: "article",
                title: "The Illustrated GPT-2 – Jay Alammar",
                url: "https://jalammar.github.io/illustrated-gpt2/",
                source: "Jay Alammar",
              },
              {
                type: "medium",
                title: "Relearning Machine Learning: Fundamentals in Plain English",
                url: "https://medium.com/@geetkal67/relearning-machine-learning-fundamentals-in-plain-english-7b1d2768eb81",
                source: "Medium",
              },
              {
                type: "docs",
                title: "Hugging Face NLP Course – Chapter 1",
                url: "https://huggingface.co/learn/nlp-course/chapter1/1",
                source: "Hugging Face",
              },
            ],
            tags: ["LLM", "GPT", "BERT", "Llama", "scaling"],
          },
          {
            id: "gen-ai-finetuning",
            title: "Fine-Tuning, LoRA & RLHF",
            description:
              "Adapt pre-trained models with full fine-tuning, LoRA/QLoRA parameter-efficient methods, and RLHF alignment.",
            difficulty: "advanced",
            estimatedHours: 25,
            subtopics: [
              "Supervised Fine-Tuning (SFT)",
              "LoRA: Low-Rank Adaptation",
              "QLoRA: 4-bit Quantized LoRA",
              "PEFT: Parameter-Efficient Fine-Tuning Library",
              "RLHF: Reward Modelling & PPO",
              "DPO: Direct Preference Optimisation",
              "Constitutional AI (Anthropic)",
              "Quantisation: GPTQ, GGUF, AWQ",
            ],
            resources: [
              {
                type: "paper",
                title: "LoRA: Low-Rank Adaptation of Large Language Models",
                url: "https://arxiv.org/abs/2106.09685",
                source: "arXiv",
              },
              {
                type: "paper",
                title: "QLoRA: Efficient Finetuning of Quantized LLMs",
                url: "https://arxiv.org/abs/2305.14314",
                source: "arXiv",
              },
              {
                type: "paper",
                title: "Training language models to follow instructions (InstructGPT)",
                url: "https://arxiv.org/abs/2203.02155",
                source: "arXiv",
              },
              {
                type: "docs",
                title: "Hugging Face PEFT Library Docs",
                url: "https://huggingface.co/docs/peft/index",
                source: "Hugging Face",
              },
              {
                type: "article",
                title: "Hugging Face RLHF Blog Post",
                url: "https://huggingface.co/blog/rlhf",
                source: "Hugging Face",
              },
              {
                type: "github",
                title: "trl – Transformer Reinforcement Learning",
                url: "https://github.com/huggingface/trl",
                source: "GitHub",
              },
              {
                type: "medium",
                title: "Fine-Tuning LLMs: LoRA and QLoRA Explained with Code",
                url: "https://towardsdatascience.com/fine-tuning-llms-lora-and-qlora-explained-with-codes-cc44e5e0eb3b",
                source: "Towards Data Science",
              },
            ],
            tags: ["fine-tuning", "LoRA", "QLoRA", "RLHF", "alignment"],
          },
        ],
      },
      {
        id: "gen-ai-phase-5",
        number: 5,
        title: "Image & Multimodal Generation",
        description:
          "GANs, VAEs, Diffusion Models, DALL-E, Stable Diffusion — generating pixels and beyond.",
        topics: [
          {
            id: "gen-ai-diffusion",
            title: "Diffusion Models & Image Generation",
            description:
              "The forward/reverse diffusion process, DDPM, DDIM, latent diffusion and Stable Diffusion.",
            difficulty: "advanced",
            estimatedHours: 20,
            subtopics: [
              "GANs: Generator vs Discriminator",
              "VAEs: Latent Space Learning",
              "DDPM: Denoising Diffusion Probabilistic Models",
              "DDIM: Deterministic Sampling",
              "Latent Diffusion Models (LDM)",
              "Stable Diffusion & ControlNet",
              "Classifier-Free Guidance (CFG)",
              "Text-to-Image: DALL-E 3, Midjourney, Imagen",
            ],
            resources: [
              {
                type: "paper",
                title: "Denoising Diffusion Probabilistic Models (Ho et al.)",
                url: "https://arxiv.org/abs/2006.11239",
                source: "arXiv",
              },
              {
                type: "paper",
                title: "High-Resolution Image Synthesis with Latent Diffusion",
                url: "https://arxiv.org/abs/2112.10752",
                source: "arXiv",
              },
              {
                type: "article",
                title: "Lilian Weng: What are Diffusion Models?",
                url: "https://lilianweng.github.io/posts/2021-07-11-diffusion-models/",
                source: "Lilian Weng's Blog",
              },
              {
                type: "video",
                title: "Stable Diffusion Explained – Computerphile",
                url: "https://www.youtube.com/watch?v=1CIpzeNxIhU",
                source: "YouTube",
              },
              {
                type: "medium",
                title: "The Illustrated Stable Diffusion",
                url: "https://jalammar.github.io/illustrated-stable-diffusion/",
                source: "Jay Alammar",
              },
            ],
            tags: ["diffusion", "GANs", "image-generation", "stable-diffusion"],
          },
          {
            id: "gen-ai-multimodal",
            title: "Multimodal Models",
            description:
              "Vision-language models, CLIP, GPT-4V, Gemini Vision — bridging vision and language.",
            difficulty: "advanced",
            estimatedHours: 15,
            subtopics: [
              "CLIP: Contrastive Language-Image Pre-training",
              "Vision Transformers (ViT)",
              "GPT-4V & GPT-4o Vision Capabilities",
              "Gemini 1.5 Pro Multimodal",
              "LLaVA: Large Language and Vision Assistant",
              "Audio & Video Generation Frontiers",
            ],
            resources: [
              {
                type: "paper",
                title: "Learning Transferable Visual Models (CLIP, OpenAI)",
                url: "https://arxiv.org/abs/2103.00020",
                source: "arXiv",
              },
              {
                type: "paper",
                title: "An Image is Worth 16x16 Words (ViT)",
                url: "https://arxiv.org/abs/2010.11929",
                source: "arXiv",
              },
              {
                type: "docs",
                title: "OpenAI GPT-4V System Card",
                url: "https://openai.com/research/gpt-4v-system-card",
                source: "OpenAI",
              },
              {
                type: "docs",
                title: "Google Gemini Technical Report",
                url: "https://storage.googleapis.com/deepmind-media/gemini/gemini_1_report.pdf",
                source: "Google DeepMind",
              },
              {
                type: "medium",
                title: "Multimodal AI: A Survey and Future Directions",
                url: "https://towardsdatascience.com/multimodal-ai-a-survey-and-future-directions-b8f1ef0b0f5b",
                source: "Towards Data Science",
              },
            ],
            tags: ["multimodal", "CLIP", "vision", "GPT-4V"],
          },
        ],
      },
      {
        id: "gen-ai-phase-6",
        number: 6,
        title: "Production LLM APIs & Evaluation",
        description:
          "OpenAI, Anthropic, Google APIs — evaluation, benchmarks, and responsible AI.",
        topics: [
          {
            id: "gen-ai-apis",
            title: "LLM APIs & Provider Landscape",
            description:
              "OpenAI, Anthropic, Google, Mistral, Cohere — API design patterns and cost optimisation.",
            difficulty: "beginner",
            estimatedHours: 10,
            subtopics: [
              "OpenAI Chat Completions API",
              "Anthropic Messages API",
              "Google Gemini API",
              "Meta Llama via Groq / Together AI",
              "Streaming Responses & Token Counting",
              "Rate Limiting & Cost Estimation",
            ],
            resources: [
              {
                type: "docs",
                title: "OpenAI API Reference",
                url: "https://platform.openai.com/docs/api-reference",
                source: "OpenAI",
              },
              {
                type: "docs",
                title: "Anthropic API Documentation",
                url: "https://docs.anthropic.com/en/api/getting-started",
                source: "Anthropic",
              },
              {
                type: "docs",
                title: "Google AI for Developers",
                url: "https://ai.google.dev/docs",
                source: "Google",
              },
              {
                type: "github",
                title: "OpenAI Cookbook",
                url: "https://github.com/openai/openai-cookbook",
                source: "GitHub",
              },
            ],
            tags: ["API", "OpenAI", "Anthropic", "Gemini", "production"],
          },
          {
            id: "gen-ai-eval",
            title: "LLM Evaluation & Benchmarks",
            description:
              "MMLU, HellaSwag, HumanEval, MT-Bench — systematic approaches to measuring model quality.",
            difficulty: "intermediate",
            estimatedHours: 12,
            subtopics: [
              "Perplexity & Token-Level Metrics",
              "BLEU, ROUGE for Text Generation",
              "MMLU, HellaSwag, ARC Benchmarks",
              "HumanEval & MBPP for Code",
              "LLM-as-Judge (GPT-4 Evaluation)",
              "Truthfulness: TruthfulQA",
              "Hallucination Detection",
            ],
            resources: [
              {
                type: "paper",
                title: "Measuring Massive Multitask Language Understanding (MMLU)",
                url: "https://arxiv.org/abs/2009.03300",
                source: "arXiv",
              },
              {
                type: "github",
                title: "Open LLM Leaderboard – Hugging Face",
                url: "https://huggingface.co/spaces/HuggingFaceH4/open_llm_leaderboard",
                source: "Hugging Face",
              },
              {
                type: "medium",
                title: "Evaluating LLMs: A Guide to Benchmarks and Metrics",
                url: "https://towardsdatascience.com/evaluating-llms-a-guide-to-benchmarks-and-metrics-3d5e8e02bd73",
                source: "Towards Data Science",
              },
              {
                type: "github",
                title: "LMSYS Chatbot Arena",
                url: "https://chat.lmsys.org/",
                source: "LMSYS",
              },
            ],
            tags: ["evaluation", "benchmarks", "MMLU", "hallucination"],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // TRACK 2 — AGENTIC AI
  // ─────────────────────────────────────────────────────────────
  {
    id: "agentic-ai",
    title: "Agentic AI",
    tagline: "Building autonomous AI systems",
    description:
      "Design and build AI agents that reason, plan, use tools, and collaborate — from single-agent ReAct loops to complex multi-agent orchestration.",
    colorClass: "blue",
    accentFrom: "#1d4ed8",
    accentTo: "#3b82f6",
    borderColor: "border-blue-700/40",
    bgGlow: "rgba(29, 78, 216, 0.08)",
    icon: "🤖",
    totalHours: 180,
    phases: [
      {
        id: "agentic-phase-1",
        number: 1,
        title: "Agent Fundamentals & ReAct",
        description:
          "What makes an AI agent — perception, reasoning, action loops and the ReAct framework.",
        topics: [
          {
            id: "agentic-foundations",
            title: "AI Agent Architecture",
            description:
              "The core perceive-reason-act loop, tool use, and what distinguishes an agent from a chatbot.",
            difficulty: "beginner",
            estimatedHours: 10,
            subtopics: [
              "Agent vs Chatbot vs Workflow",
              "Perceive → Reason → Act Loop",
              "Environment, State, & Observations",
              "Action Space Design",
              "Task Completion Criteria",
              "Autonomy Levels (L0–L5 Analogy)",
            ],
            resources: [
              {
                type: "article",
                title: "Lilian Weng: LLM Powered Autonomous Agents",
                url: "https://lilianweng.github.io/posts/2023-06-23-agent/",
                source: "Lilian Weng's Blog",
              },
              {
                type: "medium",
                title: "A Gentle Intro to Chaining LLMs, Agents, and utils via LangChain",
                url: "https://medium.com/towards-data-science/a-gentle-intro-to-chaining-llms-agents-and-utils-via-langchain-16cd385fca81",
                source: "Towards Data Science",
              },
              {
                type: "docs",
                title: "Anthropic: Building Effective Agents",
                url: "https://docs.anthropic.com/en/docs/build-with-claude/agents",
                source: "Anthropic",
              },
              {
                type: "medium",
                title: "The Complete Guide to Building AI Agents",
                url: "https://towardsdatascience.com/ai-agents-the-ultimate-guide-7ae6f37ebf48",
                source: "Towards Data Science",
              },
            ],
            tags: ["agents", "architecture", "autonomy"],
          },
          {
            id: "agentic-react",
            title: "ReAct: Reason + Act Framework",
            description:
              "Synergising reasoning traces and actions — the foundational pattern for tool-using agents.",
            difficulty: "intermediate",
            estimatedHours: 12,
            subtopics: [
              "ReAct: Thought → Action → Observation Loop",
              "Scratchpad Reasoning",
              "Tool Descriptions & Schema Design",
              "Error Recovery in ReAct",
              "ReAct vs Chain-of-Thought",
              "Implementing ReAct from Scratch",
            ],
            resources: [
              {
                type: "paper",
                title: "ReAct: Synergizing Reasoning and Acting in LLMs",
                url: "https://arxiv.org/abs/2210.03629",
                source: "arXiv",
              },
              {
                type: "video",
                title: "ReAct Pattern Explained – Prompt Engineering Guide",
                url: "https://www.youtube.com/watch?v=Eug2clsLtFs",
                source: "YouTube",
              },
              {
                type: "medium",
                title: "Hands-on: Build Agentic Workflow using LangGraph | Part-1",
                url: "https://medium.com/@anuragmishra_27746/hands-on-build-agentic-workflow-using-langgraph-key-learnings-from-langchain-academy-part-1-9ad96d6c9210",
                source: "Medium",
              },
            ],
            tags: ["ReAct", "reasoning", "tool-use"],
          },
        ],
      },
      {
        id: "agentic-phase-2",
        number: 2,
        title: "Tool Use & Function Calling",
        description:
          "Equip agents with tools — web search, code execution, APIs, databases.",
        topics: [
          {
            id: "agentic-tools",
            title: "Function Calling & Tool Schemas",
            description:
              "OpenAI function calling, Anthropic tool use — define, invoke, and handle tool results.",
            difficulty: "intermediate",
            estimatedHours: 15,
            subtopics: [
              "JSON Schema for Tool Definitions",
              "OpenAI Function Calling API",
              "Anthropic Tool Use API",
              "Parallel Tool Calling",
              "Tool Result Handling & Error Recovery",
              "Custom Tool Development (Web Search, Code Exec, DB)",
            ],
            resources: [
              {
                type: "docs",
                title: "OpenAI Function Calling Guide",
                url: "https://platform.openai.com/docs/guides/function-calling",
                source: "OpenAI",
              },
              {
                type: "docs",
                title: "Anthropic Tool Use Documentation",
                url: "https://docs.anthropic.com/en/docs/build-with-claude/tool-use",
                source: "Anthropic",
              },
              {
                type: "github",
                title: "OpenAI Cookbook: Function Calling Examples",
                url: "https://github.com/openai/openai-cookbook/blob/main/examples/How_to_call_functions_with_chat_models.ipynb",
                source: "GitHub",
              },
              {
                type: "medium",
                title: "Building LLM Agents with Tool Use: A Practical Guide",
                url: "https://towardsdatascience.com/building-llm-agents-with-tool-use-a-practical-guide-f6b63f2d8e5a",
                source: "Towards Data Science",
              },
            ],
            tags: ["function-calling", "tool-use", "APIs"],
          },
        ],
      },
      {
        id: "agentic-phase-3",
        number: 3,
        title: "Memory Systems",
        description:
          "Short-term, long-term, episodic, and semantic memory for persistent, context-aware agents.",
        topics: [
          {
            id: "agentic-memory",
            title: "Agent Memory Architecture",
            description:
              "Four types of memory — in-context, external retrieval, episodic logs, and semantic knowledge.",
            difficulty: "intermediate",
            estimatedHours: 15,
            subtopics: [
              "In-Context (Working) Memory",
              "External Long-Term Memory (Vector Stores)",
              "Episodic Memory: Storing Past Interactions",
              "Semantic Memory: Structured Knowledge",
              "Memory Retrieval Strategies",
              "Memory Compression & Summarisation",
              "MemGPT Architecture",
            ],
            resources: [
              {
                type: "paper",
                title: "MemGPT: Towards LLMs as Operating Systems",
                url: "https://arxiv.org/abs/2310.08560",
                source: "arXiv",
              },
              {
                type: "article",
                title: "Lilian Weng: Building LLM Applications for Production",
                url: "https://huyenchip.com/2023/04/11/llm-engineering.html",
                source: "Chip Huyen",
              },
              {
                type: "medium",
                title: "Making Sense of Memory in AI Agents",
                url: "https://medium.com/@iamleonie/making-sense-of-memory-in-ai-agents-037b21bde8ce",
                source: "Medium",
              },
              {
                type: "docs",
                title: "LangChain Memory Docs",
                url: "https://python.langchain.com/docs/modules/memory/",
                source: "LangChain",
              },
            ],
            tags: ["memory", "persistence", "MemGPT", "episodic"],
          },
        ],
      },
      {
        id: "agentic-phase-4",
        number: 4,
        title: "Planning & Advanced Reasoning",
        description:
          "Tree of Thoughts, self-reflection, task decomposition — agents that plan before they act.",
        topics: [
          {
            id: "agentic-planning",
            title: "Planning Strategies & Decomposition",
            description:
              "CoT, ToT, self-consistency, self-reflection, subgoal decomposition — advanced agent reasoning.",
            difficulty: "advanced",
            estimatedHours: 18,
            subtopics: [
              "Chain-of-Thought (CoT) Prompting",
              "Tree of Thoughts (ToT)",
              "Self-Consistency Sampling",
              "Self-Reflection & Critique",
              "Task Decomposition (DECOMP, Plan-and-Solve)",
              "MCTS for Agent Planning",
              "Subagent Delegation Patterns",
            ],
            resources: [
              {
                type: "paper",
                title: "Tree of Thoughts: Deliberate Problem Solving with LLMs",
                url: "https://arxiv.org/abs/2305.10601",
                source: "arXiv",
              },
              {
                type: "paper",
                title: "Chain-of-Thought Prompting (Wei et al., 2022)",
                url: "https://arxiv.org/abs/2201.11903",
                source: "arXiv",
              },
              {
                type: "paper",
                title: "Self-Refine: Iterative Refinement with Self-Feedback",
                url: "https://arxiv.org/abs/2303.17651",
                source: "arXiv",
              },
              {
                type: "medium",
                title: "Advanced Agent Reasoning: ToT, CoT, and Self-Reflection",
                url: "https://towardsdatascience.com/advanced-agent-reasoning-tot-cot-and-self-reflection-4b8c8c3b4a52",
                source: "Towards Data Science",
              },
            ],
            tags: ["planning", "CoT", "ToT", "self-reflection"],
          },
        ],
      },
      {
        id: "agentic-phase-5",
        number: 5,
        title: "Multi-Agent Systems",
        description:
          "Orchestrator-subagent patterns, debate, consensus, and collaborative multi-agent networks.",
        topics: [
          {
            id: "agentic-multiagent",
            title: "Multi-Agent Orchestration Patterns",
            description:
              "Supervisor, pipeline, debate, and swarm patterns for systems of cooperating agents.",
            difficulty: "advanced",
            estimatedHours: 20,
            subtopics: [
              "Supervisor / Orchestrator Pattern",
              "Pipeline (Sequential) Agents",
              "Parallel Agent Execution",
              "Agent Debate & Consensus",
              "Role-Based Agent Assignment",
              "Communication Protocols Between Agents",
              "Shared State & Message Passing",
            ],
            resources: [
              {
                type: "paper",
                title: "AutoGen: Enabling Next-Gen LLM Applications",
                url: "https://arxiv.org/abs/2308.08155",
                source: "arXiv",
              },
              {
                type: "paper",
                title: "Generative Agents: Interactive Simulacra of Human Behavior",
                url: "https://arxiv.org/abs/2304.03442",
                source: "arXiv",
              },
              {
                type: "docs",
                title: "LangGraph Multi-Agent Documentation",
                url: "https://langchain-ai.github.io/langgraph/",
                source: "LangGraph",
              },
              {
                type: "medium",
                title: "Future of Coding — Multi-Agent LLM Framework using LangGraph",
                url: "https://medium.com/@anuragmishra_27746/future-of-coding-multi-agent-llm-framework-using-langgraph-092da9493663",
                source: "Medium",
              },
            ],
            tags: ["multi-agent", "orchestration", "AutoGen", "swarm"],
          },
        ],
      },
      {
        id: "agentic-phase-6",
        number: 6,
        title: "Agent Frameworks & Production",
        description:
          "LangChain, LangGraph, CrewAI, AutoGen, Semantic Kernel — and how to deploy safely.",
        topics: [
          {
            id: "agentic-langchain",
            title: "LangChain & LangGraph",
            description:
              "The most widely-used agent framework — chains, agents, tools, and stateful graph workflows.",
            difficulty: "intermediate",
            estimatedHours: 20,
            subtopics: [
              "LCEL: LangChain Expression Language",
              "LangChain Agents & AgentExecutor",
              "LangGraph: Stateful Agent Graphs",
              "Checkpointing & Persistence",
              "Human-in-the-Loop with LangGraph",
              "LangSmith: Tracing & Evaluation",
            ],
            resources: [
              {
                type: "docs",
                title: "LangChain Python Docs",
                url: "https://python.langchain.com/docs/introduction",
                source: "LangChain",
              },
              {
                type: "docs",
                title: "LangGraph Documentation",
                url: "https://langchain-ai.github.io/langgraph/",
                source: "LangGraph",
              },
              {
                type: "video",
                title: "LangGraph Tutorial – Harrison Chase",
                url: "https://www.youtube.com/watch?v=9BPCV5TYPmg",
                source: "YouTube",
              },
              {
                type: "medium",
                title: "Introduction to LangGraph: A Beginner's Guide",
                url: "https://medium.com/@cplog/introduction-to-langgraph-a-beginners-guide-14f9be027141",
                source: "Medium",
              },
            ],
            tags: ["LangChain", "LangGraph", "LCEL", "LangSmith"],
          },
          {
            id: "agentic-crewai-autogen",
            title: "CrewAI, AutoGen & Other Frameworks",
            description:
              "Role-based CrewAI crews, Microsoft AutoGen conversations, and LlamaIndex agents.",
            difficulty: "intermediate",
            estimatedHours: 15,
            subtopics: [
              "CrewAI: Roles, Goals & Tasks",
              "Microsoft AutoGen Conversations",
              "LlamaIndex Agents",
              "Semantic Kernel (Microsoft)",
              "Haystack Agent Pipelines",
              "Choosing the Right Framework",
            ],
            resources: [
              {
                type: "docs",
                title: "CrewAI Documentation",
                url: "https://docs.crewai.com/",
                source: "CrewAI",
              },
              {
                type: "docs",
                title: "AutoGen Documentation",
                url: "https://microsoft.github.io/autogen/",
                source: "Microsoft",
              },
              {
                type: "docs",
                title: "LlamaIndex Agents Guide",
                url: "https://docs.llamaindex.ai/en/stable/module_guides/deploying/agents/",
                source: "LlamaIndex",
              },
              {
                type: "docs",
                title: "Semantic Kernel Overview",
                url: "https://learn.microsoft.com/en-us/semantic-kernel/overview/",
                source: "Microsoft Learn",
              },
              {
                type: "medium",
                title: "Building Multi-Agents Supervisor System from Scratch with LangGraph & Langsmith",
                url: "https://medium.com/@anuragmishra_27746/building-multi-agents-supervisor-system-from-scratch-with-langgraph-langsmith-b602e8c2c95d",
                source: "Medium",
              },
            ],
            tags: ["CrewAI", "AutoGen", "Semantic Kernel", "LlamaIndex"],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // TRACK 3 — CONTEXT ENGINEERING
  // ─────────────────────────────────────────────────────────────
  {
    id: "context-engineering",
    title: "Context Engineering",
    tagline: "The art of feeding the right information",
    description:
      "Master prompt engineering, RAG pipelines, vector databases, chunking strategies, prompt caching, and advanced context management for production AI systems.",
    colorClass: "cyan",
    accentFrom: "#0e7490",
    accentTo: "#06b6d4",
    borderColor: "border-cyan-700/40",
    bgGlow: "rgba(6, 182, 212, 0.08)",
    icon: "⚙️",
    totalHours: 160,
    phases: [
      {
        id: "context-phase-1",
        number: 1,
        title: "Prompt Engineering",
        description:
          "The systematic craft of designing, versioning, and optimising prompts for reliable model output.",
        topics: [
          {
            id: "context-prompt-basics",
            title: "Prompt Engineering Fundamentals",
            description:
              "Zero-shot, few-shot, role prompting, system/user/assistant structure, and output formatting.",
            difficulty: "beginner",
            estimatedHours: 12,
            subtopics: [
              "System vs User vs Assistant Roles",
              "Zero-Shot & One-Shot Prompting",
              "Few-Shot Prompting: Example Selection",
              "Role & Persona Prompting",
              "Output Format Control (Markdown, JSON, XML)",
              "Negative Instructions & Constraints",
              "Prompt Templating & Versioning",
            ],
            resources: [
              {
                type: "docs",
                title: "Anthropic Prompt Engineering Guide",
                url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
                source: "Anthropic",
              },
              {
                type: "article",
                title: "Prompt Engineering Guide (DAIR.AI)",
                url: "https://www.promptingguide.ai/",
                source: "DAIR.AI",
              },
              {
                type: "docs",
                title: "OpenAI Prompt Engineering Best Practices",
                url: "https://platform.openai.com/docs/guides/prompt-engineering",
                source: "OpenAI",
              },
              {
                type: "github",
                title: "OpenAI Cookbook: Prompt Engineering",
                url: "https://cookbook.openai.com/",
                source: "GitHub",
              },
              {
                type: "medium",
                title: "The Art of Prompt Engineering: A Complete Guide",
                url: "https://medium.com/the-generator/the-perfect-prompt-prompt-engineering-cheat-sheet-d0b9c62a2bba",
                source: "Medium",
              },
              {
                type: "medium",
                title: "Prompt Engineering Techniques Every Developer Should Know",
                url: "https://towardsdatascience.com/prompt-engineering-techniques-every-developer-should-know-6b0b4c8b6f2a",
                source: "Towards Data Science",
              },
            ],
            tags: ["prompt-engineering", "few-shot", "templates"],
          },
          {
            id: "context-cot",
            title: "Advanced Prompting: CoT, Self-Consistency & Structured Output",
            description:
              "Chain-of-thought, step-back, self-consistency, and structured JSON/XML extraction.",
            difficulty: "intermediate",
            estimatedHours: 10,
            subtopics: [
              "Chain-of-Thought (CoT) Prompting",
              "Zero-Shot CoT: 'Let's think step by step'",
              "Self-Consistency Majority Voting",
              "Step-Back Prompting",
              "Generated Knowledge Prompting",
              "Structured Output: JSON Mode & Tool Schemas",
              "Constitutional Prompting",
            ],
            resources: [
              {
                type: "paper",
                title: "Chain-of-Thought Prompting Elicits Reasoning in LLMs",
                url: "https://arxiv.org/abs/2201.11903",
                source: "arXiv",
              },
              {
                type: "paper",
                title: "Self-Consistency Improves Chain of Thought Reasoning",
                url: "https://arxiv.org/abs/2203.11171",
                source: "arXiv",
              },
              {
                type: "article",
                title: "Prompt Engineering Techniques – Prompting Guide",
                url: "https://www.promptingguide.ai/techniques/cot",
                source: "DAIR.AI",
              },
              {
                type: "medium",
                title: "ReAct vs Chain-of-Thought (CoT): The Complete, Practical Guide",
                url: "https://medium.com/@dewasheesh.rana/react-vs-chain-of-thought-cot-069205427450",
                source: "Medium",
              },
            ],
            tags: ["CoT", "self-consistency", "structured-output"],
          },
        ],
      },
      {
        id: "context-phase-2",
        number: 2,
        title: "Context Windows & Token Economics",
        description:
          "Understanding context limits, token counting, information density, and long-context models.",
        topics: [
          {
            id: "context-windows",
            title: "Context Windows & Token Management",
            description:
              "Context limits, token counting strategies, information prioritisation, and the lost-in-the-middle problem.",
            difficulty: "beginner",
            estimatedHours: 8,
            subtopics: [
              "Token Counting (tiktoken, tokenize)",
              "Context Window Sizes: 4K to 2M tokens",
              "The Lost-in-the-Middle Problem",
              "Context Prioritisation Strategies",
              "Sliding Window Approaches",
              "Summarisation for Context Compression",
            ],
            resources: [
              {
                type: "paper",
                title: "Lost in the Middle: How LLMs Use Long Contexts",
                url: "https://arxiv.org/abs/2307.03172",
                source: "arXiv",
              },
              {
                type: "docs",
                title: "Anthropic: Long Context Tips",
                url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/long-context-tips",
                source: "Anthropic",
              },
              {
                type: "medium",
                title: "Context Window Strategies for LLMs",
                url: "https://towardsdatascience.com/context-window-strategies-for-large-language-models-e3b5c8f7a9d2",
                source: "Towards Data Science",
              },
            ],
            tags: ["context-window", "tokens", "long-context"],
          },
        ],
      },
      {
        id: "context-phase-3",
        number: 3,
        title: "RAG: Retrieval-Augmented Generation",
        description:
          "Naive RAG, advanced RAG, modular RAG — giving models access to fresh, private knowledge.",
        topics: [
          {
            id: "context-rag-basic",
            title: "RAG Fundamentals",
            description:
              "The Load → Chunk → Embed → Store → Retrieve → Generate pipeline — the backbone of knowledge-grounded AI.",
            difficulty: "intermediate",
            estimatedHours: 18,
            subtopics: [
              "Why RAG? Hallucinations & Knowledge Cutoff",
              "Document Loaders (PDF, Web, Database)",
              "Text Chunking & Splitting",
              "Embedding Model Selection",
              "Vector Store Ingestion",
              "Similarity Search & Retrieval",
              "Context Injection into Prompts",
              "RAG with LangChain & LlamaIndex",
            ],
            resources: [
              {
                type: "paper",
                title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP",
                url: "https://arxiv.org/abs/2005.11401",
                source: "arXiv",
              },
              {
                type: "paper",
                title: "Benchmarking Large Language Models in RAG (RAG Survey 2024)",
                url: "https://arxiv.org/abs/2312.10997",
                source: "arXiv",
              },
              {
                type: "docs",
                title: "LangChain RAG Tutorial",
                url: "https://python.langchain.com/docs/tutorials/rag/",
                source: "LangChain",
              },
              {
                type: "docs",
                title: "LlamaIndex: Building RAG Applications",
                url: "https://docs.llamaindex.ai/en/stable/getting_started/starter_example/",
                source: "LlamaIndex",
              },
              {
                type: "medium",
                title: "Retrieval-Augmented Generation (RAG): From Theory to LangChain Implementation",
                url: "https://medium.com/towards-artificial-intelligence/retrieval-augmented-generation-rag-from-theory-to-langchain-implementation-4e9bd5f6a4f2",
                source: "Towards AI",
              },
              {
                type: "medium",
                title: "Advanced RAG Techniques: An Illustrated Overview",
                url: "https://towardsdatascience.com/advanced-rag-techniques-an-illustrated-overview-04d193d8fec6",
                source: "Towards Data Science",
              },
            ],
            tags: ["RAG", "retrieval", "knowledge", "pipeline"],
          },
          {
            id: "context-rag-advanced",
            title: "Advanced & Modular RAG",
            description:
              "HyDE, Self-RAG, CRAG, Fusion Retrieval, GraphRAG — pushing RAG beyond naive similarity search.",
            difficulty: "advanced",
            estimatedHours: 20,
            subtopics: [
              "HyDE: Hypothetical Document Embeddings",
              "Self-RAG: Self-Reflective Retrieval",
              "CRAG: Corrective RAG",
              "RAG-Fusion: Multi-Query Retrieval",
              "Reranking with Cross-Encoders (Cohere)",
              "GraphRAG: Knowledge Graph + RAG",
              "Parent-Child Document Retrieval",
              "RAPTOR: Recursive Abstractive Processing",
            ],
            resources: [
              {
                type: "paper",
                title: "Self-RAG: Learning to Retrieve, Generate, Reflect",
                url: "https://arxiv.org/abs/2310.11511",
                source: "arXiv",
              },
              {
                type: "paper",
                title: "HyDE: Precise Zero-Shot Dense Retrieval",
                url: "https://arxiv.org/abs/2212.10496",
                source: "arXiv",
              },
              {
                type: "paper",
                title: "From Local to Global: GraphRAG (Microsoft)",
                url: "https://arxiv.org/abs/2404.16130",
                source: "arXiv",
              },
              {
                type: "medium",
                title: "Optimizing RAGs: Overcoming Architecture Hurdles for Peak Performance — Part 1",
                url: "https://medium.com/@anuragmishra_27746/optimizing-rags-overcoming-architecture-hurdles-for-peak-performance-part-1-8b5493b6a114",
                source: "Medium",
              },
              {
                type: "github",
                title: "Microsoft GraphRAG Repository",
                url: "https://github.com/microsoft/graphrag",
                source: "GitHub",
              },
            ],
            tags: ["HyDE", "Self-RAG", "GraphRAG", "reranking", "advanced-RAG"],
          },
        ],
      },
      {
        id: "context-phase-4",
        number: 4,
        title: "Embeddings & Vector Databases",
        description:
          "Semantic embeddings, similarity metrics, and production vector DB options.",
        topics: [
          {
            id: "context-embeddings",
            title: "Embeddings & Semantic Search",
            description:
              "Text embeddings, sentence transformers, similarity metrics, and embedding model benchmarks.",
            difficulty: "intermediate",
            estimatedHours: 12,
            subtopics: [
              "Word2Vec, GloVe, FastText (Historical)",
              "Sentence Transformers (all-MiniLM, BGE, E5)",
              "OpenAI text-embedding-3 Models",
              "Cosine Similarity & Dot Product",
              "MTEB Benchmark for Embedding Models",
              "Embedding Dimensions & Trade-offs",
              "Sparse vs Dense Vectors",
            ],
            resources: [
              {
                type: "article",
                title: "MTEB: Massive Text Embedding Benchmark",
                url: "https://huggingface.co/spaces/mteb/leaderboard",
                source: "Hugging Face",
              },
              {
                type: "docs",
                title: "OpenAI Embeddings Guide",
                url: "https://platform.openai.com/docs/guides/embeddings",
                source: "OpenAI",
              },
              {
                type: "github",
                title: "Sentence Transformers Library",
                url: "https://github.com/UKPLab/sentence-transformers",
                source: "GitHub",
              },
              {
                type: "medium",
                title: "A Beginner's Guide to Text Embeddings",
                url: "https://medium.com/@hari4om/word-embedding-d816f643140",
                source: "Medium",
              },
            ],
            tags: ["embeddings", "semantic-search", "sentence-transformers"],
          },
          {
            id: "context-vectordb",
            title: "Vector Databases",
            description:
              "Pinecone, Weaviate, Chroma, Qdrant, pgvector — architectures, ANN algorithms, and production trade-offs.",
            difficulty: "intermediate",
            estimatedHours: 15,
            subtopics: [
              "HNSW: Hierarchical Navigable Small World",
              "IVF: Inverted File Index",
              "Product Quantisation (PQ)",
              "Pinecone: Managed Vector DB",
              "Weaviate: Schema-based Multimodal",
              "Chroma: Local-first for Dev",
              "Qdrant: Payload Filtering",
              "pgvector: Postgres Extension",
              "Hybrid Search: BM25 + Vector",
            ],
            resources: [
              {
                type: "docs",
                title: "Pinecone Learning Center",
                url: "https://docs.pinecone.io/home",
                source: "Pinecone",
              },
              {
                type: "docs",
                title: "Weaviate Documentation",
                url: "https://weaviate.io/developers/weaviate",
                source: "Weaviate",
              },
              {
                type: "docs",
                title: "Chroma Documentation",
                url: "https://docs.trychroma.com/",
                source: "Chroma",
              },
              {
                type: "docs",
                title: "Qdrant Documentation",
                url: "https://qdrant.tech/documentation/",
                source: "Qdrant",
              },
              {
                type: "medium",
                title: "Getting Started with Weaviate: A Beginner's Guide to Search with Vector Databases",
                url: "https://medium.com/towards-data-science/getting-started-with-weaviate-a-beginners-guide-to-search-with-vector-databases-14bbb9285839",
                source: "Towards Data Science",
              },
              {
                type: "medium",
                title: "Choosing the Right Vector Database for Your AI App",
                url: "https://towardsdatascience.com/choosing-the-right-vector-database-for-your-ai-application-9b7b3e5c2d1a",
                source: "Towards Data Science",
              },
            ],
            tags: ["vector-db", "Pinecone", "Weaviate", "Chroma", "HNSW"],
          },
        ],
      },
      {
        id: "context-phase-5",
        number: 5,
        title: "Chunking & Document Processing",
        description:
          "How you split documents determines retrieval quality — master every chunking strategy.",
        topics: [
          {
            id: "context-chunking",
            title: "Chunking Strategies",
            description:
              "Fixed-size, recursive, semantic, and document-aware chunking — every trade-off explained.",
            difficulty: "intermediate",
            estimatedHours: 12,
            subtopics: [
              "Fixed-Size Character Chunking",
              "Recursive Character Text Splitter",
              "Semantic Chunking (Embedding Similarity)",
              "Markdown & Code-Aware Splitters",
              "Parent-Child Document Retrieval",
              "Sentence Window Retrieval",
              "Chunk Overlap & Boundary Handling",
              "Metadata Enrichment (file, page, section)",
            ],
            resources: [
              {
                type: "article",
                title: "Chunking Strategies for LLM Applications",
                url: "https://www.pinecone.io/learn/chunking-strategies/",
                source: "Pinecone",
              },
              {
                type: "docs",
                title: "LangChain Text Splitters",
                url: "https://python.langchain.com/docs/modules/data_connection/document_transformers/",
                source: "LangChain",
              },
              {
                type: "medium",
                title: "The 5 Levels of Text Splitting",
                url: "https://medium.com/@anuragmishra_27746/five-levels-of-chunking-strategies-in-rag-notes-from-gregs-video-7b735895694d",
                source: "Medium",
              },
              {
                type: "medium",
                title: "Advanced RAG: Choosing the Best Chunking Strategy",
                url: "https://towardsdatascience.com/advanced-rag-choosing-the-best-chunking-strategy-68e0f6cf2ab3",
                source: "Towards Data Science",
              },
            ],
            tags: ["chunking", "text-splitting", "document-processing"],
          },
        ],
      },
      {
        id: "context-phase-6",
        number: 6,
        title: "Prompt Caching & Context Optimisation",
        description:
          "Cache prompts, compress context, rerank results — make production AI fast and cheap.",
        topics: [
          {
            id: "context-caching",
            title: "Prompt Caching",
            description:
              "Anthropic's prompt caching, OpenAI cache, and strategies to maximise cache hit rate and cut costs.",
            difficulty: "intermediate",
            estimatedHours: 8,
            subtopics: [
              "Anthropic Prompt Caching (cache_control)",
              "OpenAI Prompt Caching (auto)",
              "Cache Hit Rate Optimisation",
              "Static vs Dynamic Prompt Sections",
              "Cache TTL and Expiry Strategies",
              "Cost Reduction: Cached vs Uncached Tokens",
            ],
            resources: [
              {
                type: "docs",
                title: "Anthropic Prompt Caching Documentation",
                url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching",
                source: "Anthropic",
              },
              {
                type: "docs",
                title: "OpenAI Prompt Caching Guide",
                url: "https://platform.openai.com/docs/guides/prompt-caching",
                source: "OpenAI",
              },
              {
                type: "article",
                title: "Prompt Caching with Claude",
                url: "https://www.anthropic.com/news/prompt-caching",
                source: "Anthropic",
              },
            ],
            tags: ["prompt-caching", "cost-optimisation", "performance"],
          },
          {
            id: "context-compression",
            title: "Context Compression & Reranking",
            description:
              "LLMLingua, LongLLMLingua, Cohere Rerank — compress and prioritise context for quality and speed.",
            difficulty: "advanced",
            estimatedHours: 15,
            subtopics: [
              "LLMLingua: Token-Level Compression",
              "Selective Context: Compressing LLM Context",
              "Cohere Rerank API",
              "Cross-Encoder Reranking",
              "Query Expansion & Reformulation",
              "Maximal Marginal Relevance (MMR)",
              "RAGAS: RAG Evaluation Framework",
            ],
            resources: [
              {
                type: "paper",
                title: "LLMLingua: Compressing Prompts for Accelerated LLM Inference",
                url: "https://arxiv.org/abs/2310.05736",
                source: "arXiv",
              },
              {
                type: "docs",
                title: "Cohere Rerank Documentation",
                url: "https://docs.cohere.com/reference/rerank",
                source: "Cohere",
              },
              {
                type: "github",
                title: "RAGAS: Evaluation Framework for RAG",
                url: "https://github.com/explodinggradients/ragas",
                source: "GitHub",
              },
              {
                type: "medium",
                title: "Context Compression Techniques for Production RAG",
                url: "https://towardsdatascience.com/context-compression-techniques-for-production-rag-systems-4f2c8b9e1d3a",
                source: "Towards Data Science",
              },
              {
                type: "medium",
                title: "Evaluating RAG Applications with RAGAs",
                url: "https://medium.com/towards-data-science/evaluating-rag-applications-with-ragas-81d67b0ee31a",
                source: "Towards Data Science",
              },
            ],
            tags: ["compression", "reranking", "RAGAS", "LLMLingua"],
          },
        ],
      },
    ],
  },
];
