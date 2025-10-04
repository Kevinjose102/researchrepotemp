const mongoose = require('mongoose');
const Paper = require('./models/Paper');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const samplePapers = [
  {
    title: "Deep Learning for NLP",
    authors: ["Kevin Jose", "Alice"],
    abstract: "This paper explores deep learning applications in natural language processing, including transformers and RNNs.",
    link: "https://arxiv.org/abs/1234.5678",
    tags: ["deep learning", "NLP", "AI"]
  },
  {
    title: "Computer Vision Trends",
    authors: ["Bob Smith"],
    abstract: "Survey of current techniques in computer vision, including CNNs and object detection.",
    link: "https://arxiv.org/abs/9876.5432",
    tags: ["computer vision", "AI"]
  },
  {
    title: "Reinforcement Learning: Fundamentals",
    authors: ["Carol Jones"],
    abstract: "An overview of reinforcement learning algorithms and their applications in gaming and robotics.",
    link: "https://arxiv.org/abs/2345.6789",
    tags: ["reinforcement learning", "AI", "machine learning"]
  },
  {
    title: "Graph Neural Networks in Practice",
    authors: ["David Lee", "Emma Wang"],
    abstract: "Explores graph neural networks and their use in social network analysis and chemistry.",
    link: "https://arxiv.org/abs/3456.7890",
    tags: ["graph neural networks", "GNN", "AI"]
  },
  {
    title: "Transformers for Vision",
    authors: ["Frank Miller"],
    abstract: "Adapting transformer architectures for image recognition tasks.",
    link: "https://arxiv.org/abs/4567.8901",
    tags: ["transformers", "computer vision", "deep learning"]
  },
  {
    title: "Federated Learning for Privacy",
    authors: ["Grace Kim", "Henry Chen"],
    abstract: "Techniques in federated learning to protect user privacy in distributed ML.",
    link: "https://arxiv.org/abs/5678.9012",
    tags: ["federated learning", "privacy", "machine learning"]
  },
  {
    title: "Natural Language Generation with GPT",
    authors: ["Isabel Martinez"],
    abstract: "Using GPT models for generating human-like text across various domains.",
    link: "https://arxiv.org/abs/6789.0123",
    tags: ["NLP", "GPT", "language generation"]
  },
  {
    title: "AI in Healthcare Diagnostics",
    authors: ["Jack Wilson", "Kevin Lee"],
    abstract: "Review of AI applications in medical imaging and diagnostics.",
    link: "https://arxiv.org/abs/7890.1234",
    tags: ["healthcare", "AI", "machine learning"]
  },
  {
    title: "Self-Supervised Learning Overview",
    authors: ["Laura Chen"],
    abstract: "Discussion of self-supervised learning methods for image and text data.",
    link: "https://arxiv.org/abs/8901.2345",
    tags: ["self-supervised learning", "AI", "deep learning"]
  },
  {
    title: "Robotics Path Planning",
    authors: ["Michael Scott"],
    abstract: "Algorithms for autonomous robot navigation and path planning in dynamic environments.",
    link: "https://arxiv.org/abs/9012.3456",
    tags: ["robotics", "AI", "path planning"]
  },
  {
    title: "Quantum Computing for AI",
    authors: ["Nina Patel", "Oscar White"],
    abstract: "Exploring potential of quantum computing to accelerate machine learning algorithms.",
    link: "https://arxiv.org/abs/0123.4567",
    tags: ["quantum computing", "AI", "machine learning"]
  },
  {
    title: "Explainable AI Techniques",
    authors: ["Paul Green"],
    abstract: "Methods to make AI models interpretable and explainable for end-users.",
    link: "https://arxiv.org/abs/1234.5679",
    tags: ["explainable AI", "XAI", "AI ethics"]
  },
  {
    title: "Generative Adversarial Networks",
    authors: ["Quinn Brown", "Rachel Adams"],
    abstract: "An introduction to GANs and their applications in image generation and synthesis.",
    link: "https://arxiv.org/abs/2345.6780",
    tags: ["GAN", "deep learning", "AI"]
  },
  {
    title: "Time Series Forecasting with LSTMs",
    authors: ["Steve Johnson"],
    abstract: "Using LSTM networks for predicting stock prices and weather data.",
    link: "https://arxiv.org/abs/3456.7891",
    tags: ["LSTM", "time series", "machine learning"]
  },
  {
    title: "Ethics in Artificial Intelligence",
    authors: ["Tina Lopez"],
    abstract: "Challenges and frameworks for ethical AI design and deployment.",
    link: "https://arxiv.org/abs/4567.8902",
    tags: ["AI ethics", "policy", "responsible AI"]
  }
];


Paper.insertMany(samplePapers)
  .then(() => {
    console.log("Sample papers added!");
    mongoose.connection.close();
  })
  .catch(err => console.log(err));
