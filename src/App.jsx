import { useEffect } from 'react';
import './index.css';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    const hiddenElements = document.querySelectorAll('.fade-in');
    
    let delay = 0;
    hiddenElements.forEach((el) => {
      if (el.classList.contains('qa-card')) {
        el.style.transitionDelay = `${delay}s`;
        delay += 0.1;
      }
      observer.observe(el);
    });

    const handleMouseMove = (e) => {
      const glow1 = document.querySelector('.ambient-glow:not(.glow-2)');
      const glow2 = document.querySelector('.glow-2');
      if (!glow1 || !glow2) return;
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      glow1.style.transform = `translate(${x * -30}px, ${y * -30}px)`;
      glow2.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <div className="ambient-glow"></div>
      <div className="ambient-glow glow-2"></div>

      <main className="container">
        <header className="hero">
          <div className="tag">Internship Portfolio</div>
          <h1 className="gradient-text">RAG Evaluation Dataset</h1>
          <p className="subtitle">Deep Learning & Neural Networks diagnostic dataset systematically extracted from high-quality educational transcripts. Built for the Livo AI engineering challenge.</p>
        </header>

        <section className="methodology-card fade-in">
          <h2>System Methodology</h2>
          <div className="methodology-grid">
            <div className="method-item">
              <div className="icon">🎯</div>
              <h3>Purpose</h3>
              <p>Provide a comprehensive diagnostic tool to evaluate the retrieval and generation capabilities of RAG pipelines, synthesizing complex math.</p>
            </div>
            <div className="method-item">
              <div className="icon">📚</div>
              <h3>Corpus</h3>
              <p>Constructed using exact transcripts from four globally recognized YouTube sources, including 3Blue1Brown, CampusX, and CodeWithHarry.</p>
            </div>
            <div className="method-item">
              <div className="icon">⚙️</div>
              <h3>Extraction</h3>
              <p>Automated API scraping targeting specific timecodes bounding core concepts to cleanly evaluate reasoning without hallucination.</p>
            </div>
          </div>
        </section>

        <section className="qa-section">
          <h2 className="section-title fade-in">Diagnostic QA Pairs</h2>
          <div className="qa-container">
            <div className="qa-card fade-in">
              <div className="card-header">
                <span className="bagde">Single-hop Retrieval</span>
                <h3>Q1: Foundational Weight & Bias Abstraction</h3>
              </div>
              <div className="card-body">
                <div className="question">
                  <strong>Question:</strong> In the context of predicting handwritten digits, how does 3Blue1Brown mathematically and conceptually define the purpose of "weights" and "biases" [04:12 - 06:30] in the final layer of a neural network?
                </div>
                <div className="answer">
                  <strong>Ground Truth:</strong> Weights correspond to the strength of connections acting as a pixel-pattern match. Biases act as a threshold scalar (-b), determining exactly how high the weighted sum must reach before the neuron meaningfully activates.
                </div>
              </div>
            </div>

            <div className="qa-card fade-in">
              <div className="card-header">
                <span className="bagde badge-purple">Complex Reasoning</span>
                <h3>Q2: Advanced Attention Mechanisms</h3>
              </div>
              <div className="card-body">
                <div className="question">
                  <strong>Question:</strong> According to the 3Blue1Brown Transformer explanation [11:45 - 14:15], specifically what mathematical operations govern the interaction between the Query (Q), Key (K), and Value (V) matrices during self-attention?
                </div>
                <div className="answer">
                  <strong>Ground Truth:</strong> The Query matrix and Key matrix undergo a dot product to compute raw attention scores. These scores are strictly normalized using a Softmax operation to generate a probability distribution of weights, which are then multiplied by the Value matrix.
                </div>
              </div>
            </div>

            <div className="qa-card fade-in">
              <div className="card-header">
                <span className="bagde badge-blue">Deep Conceptual</span>
                <h3>Q3: Backpropagation & Chain Rule Focus</h3>
              </div>
              <div className="card-body">
                <div className="question">
                  <strong>Question:</strong> How does the CampusX deep learning playlist explain the fundamental mathematical engine behind Backpropagation during the weight update phase?
                </div>
                <div className="answer">
                  <strong>Ground Truth:</strong> CampusX explains Backpropagation fundamentally as an application of the Calculus Chain Rule. The gradient of the Loss function is calculated with respect to each weight by working backward from the output layer to the input layer.
                </div>
              </div>
            </div>
            
            <div className="qa-card fade-in">
              <div className="card-header">
                <span className="bagde badge-orange">Constrained Extractive</span>
                <h3>Q4: Practical Framework Implementations</h3>
              </div>
              <div className="card-body">
                <div className="question">
                  <strong>Question:</strong> Based *strictly* on the CodeWithHarry Deep Learning introductory tutorial, which deep learning library APIs are prioritized for beginners?
                </div>
                <div className="answer">
                  <strong>Ground Truth:</strong> TensorFlow and Keras are the primary libraries heavily emphasized. Their core advantage is providing user-friendly, high-level abstractions for deep neural nets building.
                </div>
              </div>
            </div>

            <div className="qa-card fade-in">
              <div className="card-header">
                <span className="bagde badge-green">Multi-Document Synthesis</span>
                <h3>Q5: Comparative Logical Frameworks</h3>
              </div>
              <div className="card-body">
                <div className="question">
                  <strong>Question:</strong> Compare how the CampusX tutorial and the 3Blue1Brown video structurally justify the necessity of an "activation function".
                </div>
                <div className="answer">
                  <strong>Ground Truth:</strong> 3Blue1Brown approaches the activation function through a visual and biological intuition, using the Sigmoid function to bound the weighted sum. CampusX uses a functional classification framework, explaining it as the essential non-linear "decision-maker".
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer>
          <div className="footer-content">
            <p>Designed and Built in React by Tharun S S</p>
            <div className="links">
              <a href="RAG_Evaluation_Set.txt" download>Download Dataset</a>
              <a href="#">GitHub Repo</a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

export default App;
