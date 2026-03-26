# RAG Evaluation Dataset: Deep Learning & Neural Networks

## Methodology

### Purpose
The purpose of this evaluation dataset is to provide a comprehensive, high-quality diagnostic tool to evaluate the retrieval and generation capabilities of a Retrieval-Augmented Generation (RAG) system. The system should properly retrieve relevant contexts, synthesize complex mathematical abstractions into plain text, handle multi-language concepts (English/Hindi), and ground its responses strictly within the provided educational videos.

### Selection Criteria
Four globally recognized educational YouTube videos were selected to form the source corpus:
1. **3Blue1Brown: "What is a neural network?"** (English) - Tests foundational understanding of perceptrons, weights, and biases.
2. **3Blue1Brown: "Attention in neural networks, visually explained"** (English) - Tests advanced architecture (Transformers, QKV mechanisms).
3. **CampusX: Deep Learning Playlist Content** (Hindi/English) - Tests the model's capability to understand applied, classroom-style deep learning overviews.
4. **CodeWithHarry: Deep Learning Tutorial** (Hindi/English) - Introduces a highly popular code-first perspective to evaluate coding syntax vs. theoretical concepts.

### Extraction Process
Transcripts were fetched using the official YouTube Transcript API (v1.2.4) via automated Python scripting. Both manual timestamps and JSON metadata mapping the `start` and `duration` of transcript blocks were utilized to cleanly demarcate boundaries. The following Question-Answer pairs were constructed using this extracted data, balancing simple factual retrieval with complex, multi-hop reasoning.

---

## Evaluation Set: 5 Diagnostic Q&A Pairs

### Q1: Foundational Weight/Bias Abstraction (Single-hop Retrieval)
**Question:** In the context of predicting handwritten digits, how does 3Blue1Brown mathematically and conceptually define the purpose of "weights" and "biases" [04:12 - 06:30] in the final layer of a neural network?
**Answer:** Weights correspond to the strength of connections between previous layer activations and the current neuron, acting as a pixel-pattern match (positive weights for desired pixels, negative for conflicting ones). Biases act as a threshold scalar (-b), determining exactly how high the weighted sum must reach before the neuron meaningfully activates (e.g., via a Sigmoid or ReLU function).
**Diagnostic Utility:** Evaluates whether the RAG system can correctly retrieve the exact, mathematically grounded definitions from the specific 3Blue1Brown transcript rather than relying on generalized conversational knowledge.

---

### Q2: Advanced Attention Mechanisms (Complex Mathematical Reasoning)
**Question:** According to the 3Blue1Brown Transformer explanation [11:45 - 14:15], specifically what mathematical operations govern the interaction between the Query (Q), Key (K), and Value (V) matrices during self-attention?
**Answer:** The Query matrix (what a token seeks) and Key matrix (what a token contains) undergo a dot product to compute raw attention scores. These scores are strictly normalized using a Softmax operation to generate a probability distribution of weights. Finally, these normalized weights are multiplied by the Value matrix to compute the forward-passed output embedding updates for the token.
**Diagnostic Utility:** Tests the system's ability to compress and correctly sequence a highly mathematical and multi-step transformer pipeline without dropping crucial operations like the dot product or Softmax normalization.

---

### Q3: Backpropagation & Chain Rule Focus (Deep Conceptual Retrieval)
**Question:** How does the CampusX deep learning playlist explain the fundamental mathematical engine behind Backpropagation during the weight update phase?
**Answer:** CampusX explains Backpropagation fundamentally as an application of the Calculus Chain Rule. The gradient of the Loss function is calculated with respect to each weight by working backward from the output layer to the input layer, allowing the optimizer (like Gradient Descent) to iteratively step the weights in the opposite direction of the gradient to minimize the loss.
**Diagnostic Utility:** Shifts the focus onto the absolute core mechanic of Neural Network training. Evaluating this tests if the RAG system can cleanly abstract calculus terminology extracted from Hindi/English code-mixed learning contexts.

---

### Q4: Practical Framework Implementations (Constrained Extractive Logic)
**Question:** Based *strictly* on the CodeWithHarry Deep Learning introductory tutorial, which deep learning library APIs are prioritized for beginners, and what abstractive advantage do they provide over implementing models from scratch?
**Answer:** TensorFlow and Keras are the primary libraries heavily emphasized. Their core advantage for beginners is providing user-friendly, high-level abstractions that hide the complex, underlying calculus and matrix multiplication backbones, allowing users to build models in just a few lines of code.
**Diagnostic Utility:** Tests strictly constrained factual extraction. The RAG system must list *only* the frameworks mentioned in the Harry tutorial, aggressively ignoring its global knowledge of alternative frameworks like PyTorch or JAX.

---

### Q5: Comparative Synthesis (Multi-Document & Multi-Language Synthesis)
**Question:** Compare how the CampusX tutorial and the 3Blue1Brown "What is a neural network" video structurally justify the necessity of an "activation function". What different logical frameworks do they rely on?
**Answer:** 3Blue1Brown approaches the activation function through a visual and biological intuition, using the Sigmoid (or ReLU) function as a squeezing mechanism to bound the weighted sum of inputs (e.g., 0 to 1), representing how intensely "lit up" a neuron is. By contrast, CampusX uses a functional classification framework, explaining activation functions mathematically as the essential non-linear "decision-maker" required to warp the vector space and solve complex non-linear classification problems (comparing them to basic logical gates).
**Diagnostic Utility:** The most rigorous evaluation point. It forces the RAG model to execute a multi-hop retrieval across two separate domain documents, synthesizing an English visual explanation and a Hindi/English applied explanation into a coherent comparative analysis. 

---
*Generated internally via custom-curated YouTube transcript pipeline on 2026-03-26. Timestamp accuracy is diagnostic.*
