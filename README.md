# 🔬 Science Copilot — AI-Powered Science Learning Platform

An intelligent, multi-agent system for learning and problem-solving across Physics, Chemistry, Biology, and Mathematics. Built with Next.js and Claude AI.

## 📚 Overview

Science Copilot provides **40 specialized AI agents** organized across four major science domains:

- **Physics** (5 agents) — Mechanics, Thermodynamics, Electromagnetism, Optics, Quantum
- **Chemistry** (5 agents) — General, Organic, Inorganic, Kinetics, Analytical
- **Biology** (6 agents) — Cell Biology, Molecular Biology, Genetics, Physiology, Ecology, Microbiology
- **Mathematics** (6 agents) — Algebra, Geometry, Calculus, Linear Algebra, Probability, Discrete Math

## 🎯 Features

### Agent-Based Learning
- **40 Specialized Agents** — Each with unique expertise and learning focus
- **Domain Organization** — Physics, Chemistry, Biology, Mathematics
- **Learning Levels** — Beginner, Intermediate, Advanced
- **Agent Selection** — Choose specific agents or auto-selection

### Interactive Interface
- **Query Interface** — Ask questions and get detailed explanations
- **Agent Explorer** — Browse all agents organized by domain
- **Expandable Details** — View responsibilities, frameworks, inputs, outputs
- **Quick Selection** — One-click agent selection for targeted learning

### Comprehensive Agent Data
- **Role** — Primary expertise and specialization
- **Responsibilities** — Key functions and capabilities
- **Frameworks & Tools** — Methodologies and approaches
- **Input Types** — What the agent accepts
- **Key Outputs** — What the agent produces
- **Learning Level** — Appropriate difficulty level

## 🏗️ Project Structure

```
science-copilot/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main interface
│   └── globals.css         # Global styles
├── lib/
│   └── science-agents.ts   # Agent definitions (40 agents)
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── tailwind.config.ts      # Tailwind CSS config
├── next.config.js          # Next.js config
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Anthropic API key

### Installation

1. Navigate to the project directory:
```bash
cd /c/working/claude-workspace/science-copilot
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Edit .env.local and add your Anthropic API key
ANTHROPIC_API_KEY=your_api_key_here
```

### Development

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## 📋 Available Agents

### Physics Agents (5)
1. **⚙️ Mechanics & Dynamics Expert** — Newton's laws, kinematics, energy
2. **🔥 Thermodynamics & Heat Expert** — Heat transfer, entropy, cycles
3. **⚡ Electromagnetism & Fields Expert** — Electric/magnetic fields, circuits
4. **🌊 Optics & Waves Expert** — Light, interference, diffraction
5. **⚛️ Quantum & Modern Physics Expert** — Quantum mechanics, atomic physics

### Chemistry Agents (5)
1. **🧪 General Chemistry Expert** — Atomic structure, bonding, stoichiometry
2. **🧬 Organic Chemistry Expert** — Structures, reactions, synthesis
3. **⛏️ Inorganic Chemistry Expert** — Coordination chemistry, metals
4. **⏱️ Chemical Kinetics Expert** — Reaction rates, equilibrium, catalysis
5. **🔍 Analytical Chemistry Expert** — Quantitative analysis, spectroscopy

### Biology Agents (6)
1. **🧬 Cell Biology Expert** — Cell structures, organelles, division
2. **🧪 Molecular Biology Expert** — DNA, RNA, proteins, gene expression
3. **👨‍👩‍👧 Genetics & Heredity Expert** — Inheritance, Mendelian genetics
4. **❤️ Physiology & Systems Expert** — Body systems, homeostasis
5. **🌍 Ecology & Evolution Expert** — Evolution, ecosystems, biodiversity
6. **🦠 Microbiology & Immunology Expert** — Microorganisms, immune system

### Mathematics Agents (6)
1. **✖️ Algebra & Equations Expert** — Linear, quadratic, systems
2. **📐 Geometry & Trigonometry Expert** — Shapes, angles, trigonometry
3. **∫ Calculus & Analysis Expert** — Derivatives, integrals, series
4. **⬜ Linear Algebra & Matrices Expert** — Vectors, matrices, eigenvalues
5. **📊 Probability & Statistics Expert** — Distributions, testing, analysis
6. **🔗 Discrete Math & Logic Expert** — Set theory, combinatorics, graphs

## 🎨 User Interface

### Domain View
- **Expandable Sections** — One section per science domain
- **Color-Coded** — Each domain has distinct colors
- **Quick Stats** — Agent count per domain visible in header

### Agent Cards
- **Compact View** — Name, icon, role, expertise
- **Select Button** — Choose agent for queries
- **Expandable Details** — Click to see full information
  - Learning level badge
  - Responsibilities (sample)
  - Frameworks & tools
  - Input types
  - Key outputs

### Query Interface
- **Text Area** — Enter your science question
- **Agent Selection** — Shows currently selected agent
- **Send Button** — Submit query to selected agent(s)

## 📊 Statistics

```
Total Agents: 40
├─ Physics: 5
├─ Chemistry: 5
├─ Biology: 6
└─ Mathematics: 6
```

## 🔧 Technologies Used

- **Framework** — Next.js 16.2.7 (React 18)
- **AI** — Anthropic Claude Sonnet 4.6
- **Styling** — Tailwind CSS 3.4
- **Language** — TypeScript 5.3
- **Icons** — Unicode emojis

## 🎓 Use Cases

### For Students
- Get detailed explanations of complex concepts
- Solve problems step-by-step
- Learn at your own pace with leveled content
- Explore different approaches to the same problem

### For Teachers
- Supplement classroom instruction
- Generate practice problems
- Explain difficult concepts
- Create learning paths

### For Professionals
- Quick reference on domain topics
- Problem-solving assistance
- Method comparisons
- Advanced topic exploration

## 📝 Example Queries

### Physics
- "Calculate the velocity of an object after falling 10 meters"
- "Explain the difference between heat and temperature"
- "Solve a circuit problem with resistors in series"

### Chemistry
- "Balance the equation: Fe + O₂ → Fe₂O₃"
- "Explain the mechanism of an SN2 reaction"
- "Calculate the pH of a 0.1M HCl solution"

### Biology
- "Describe the process of photosynthesis"
- "Explain the genetic code and protein synthesis"
- "What is the role of mitochondria in cells?"

### Mathematics
- "Solve the quadratic equation: x² + 5x + 6 = 0"
- "Find the derivative of f(x) = 3x³ + 2x²"
- "Calculate the probability of rolling a 6 on a die"

## 🔮 Future Enhancements

- [ ] Academy learning paths for each agent
- [ ] Interactive problem solver with step-by-step solutions
- [ ] Multi-agent collaboration for complex problems
- [ ] Problem generation and practice quizzes
- [ ] Progress tracking and learning analytics
- [ ] Export solutions to PDF/markdown
- [ ] Voice input for queries
- [ ] Mobile app version
- [ ] Real-time collaboration features
- [ ] Integration with scientific calculators

## 🤝 Contributing

Contributions are welcome! Areas for contribution:
- Add more agents for other domains
- Improve UI/UX design
- Add new features
- Enhance documentation
- Bug fixes and optimizations

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For issues, questions, or suggestions:
- Create an issue in the repository
- Check existing documentation
- Review agent definitions for capabilities

## 🙏 Acknowledgments

- Built on [Next.js](https://nextjs.org/)
- Powered by [Anthropic Claude](https://anthropic.com)
- Styled with [Tailwind CSS](https://tailwindcss.com)

---

**Science Copilot** — Making science learning intelligent, interactive, and accessible! 🔬📚
"# science-copilot" 
