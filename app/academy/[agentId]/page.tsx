'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { SCIENCE_AGENTS } from '@/lib/science-agents';
import { ACADEMY_SECTIONS, SECTION_COLORS } from '@/lib/academy-sections';
import Link from 'next/link';

type SectionState = 'idle' | 'generating' | 'done' | 'error';

export default function AgentAcademyPage() {
  const params = useParams();
  const router = useRouter();
  const agentId = params.agentId as string;

  const agent = SCIENCE_AGENTS.find(a => a.id === agentId);

  const [activeSection, setActiveSection] = useState<string>(ACADEMY_SECTIONS[0].id);
  const [content, setContent] = useState<Record<string, string>>({});
  const [states, setStates] = useState<Record<string, SectionState>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  if (!agent) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-400 mb-4">Agent not found: {agentId}</p>
          <Link href="/academy" className="text-blue-400 hover:text-blue-300">
            ← Back to Academy
          </Link>
        </div>
      </div>
    );
  }

  const currentSection = ACADEMY_SECTIONS.find(s => s.id === activeSection);
  const currentContent = content[activeSection];
  const currentState = states[activeSection] ?? 'idle';
  const sc = SECTION_COLORS[currentSection?.color || 'blue'];

  const generateSection = async (sectionId: string) => {
    if (content[sectionId]) return;

    setStates(prev => ({ ...prev, [sectionId]: 'generating' }));

    try {
      // Simulate content generation - in production, call actual API
      const mockContent = generateMockContent(agent.name, agent.expertise, sectionId);
      setContent(prev => ({ ...prev, [sectionId]: mockContent }));
      setStates(prev => ({ ...prev, [sectionId]: 'done' }));
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Generation failed';
      setErrors(prev => ({ ...prev, [sectionId]: errorMsg }));
      setStates(prev => ({ ...prev, [sectionId]: 'error' }));
    }
  };

  const copySection = () => {
    if (currentContent) {
      navigator.clipboard.writeText(currentContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const doneCount = Object.values(states).filter(s => s === 'done').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between gap-4 mb-3">
            <Link href="/academy" className="text-slate-400 hover:text-slate-300 text-sm">
              ← Academy
            </Link>
            <span className="text-slate-500 text-sm">{doneCount}/{ACADEMY_SECTIONS.length} sections</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{agent.icon}</span>
            <div>
              <h1 className="text-2xl font-bold text-white">{agent.name}</h1>
              <p className="text-sm text-slate-400">{agent.expertise}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-120px)]">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 lg:border-r border-slate-800 bg-slate-900/30 p-4 lg:p-6">
          {/* Agent Info */}
          <div className="mb-6 pb-6 border-b border-slate-700">
            <div className="mb-3">
              <p className="text-xs text-slate-500 font-semibold mb-1">ROLE</p>
              <p className="text-sm text-slate-300">{agent.role}</p>
            </div>
            <div className="mb-3">
              <p className="text-xs text-slate-500 font-semibold mb-1">LEVEL</p>
              <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                agent.learningLevel === 'Beginner' ? 'bg-green-600/20 text-green-400' :
                agent.learningLevel === 'Intermediate' ? 'bg-yellow-600/20 text-yellow-400' :
                'bg-red-600/20 text-red-400'
              }`}>
                {agent.learningLevel}
              </span>
            </div>
          </div>

          {/* Section Navigation */}
          <nav className="space-y-2">
            {ACADEMY_SECTIONS.map((section) => {
              const state = states[section.id] ?? 'idle';
              const isActive = activeSection === section.id;
              const colors = SECTION_COLORS[section.color];

              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group ${
                    isActive ? 'bg-slate-800 border border-slate-700' : 'hover:bg-slate-800/50'
                  }`}
                >
                  {/* Status indicator */}
                  <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center text-sm">
                    {state === 'generating' ? (
                      <span className="animate-spin">⟳</span>
                    ) : state === 'done' ? (
                      <span className="text-emerald-400">✓</span>
                    ) : state === 'error' ? (
                      <span className="text-red-400">!</span>
                    ) : (
                      <span className="text-slate-500 text-xs">○</span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className={`text-sm font-medium truncate ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}`}>
                      {section.label}
                    </p>
                    <p className="text-xs text-slate-600 truncate">{section.description}</p>
                  </div>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* Section Header */}
          <div className={`border-b border-slate-800 px-6 py-4 ${sc.bg}`}>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl leading-none">{currentSection?.icon}</span>
                <div>
                  <h2 className="text-lg font-bold text-white">{currentSection?.label}</h2>
                  <p className="text-sm text-slate-400">{currentSection?.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {currentContent && !['generating', 'idle'].includes(currentState) && (
                  <button
                    onClick={copySection}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-lg transition-colors"
                  >
                    {copied ? '✓ Copied' : 'Copy'}
                  </button>
                )}

                {currentState === 'generating' ? (
                  <button disabled className="px-4 py-1.5 bg-slate-700 text-slate-500 text-xs font-semibold rounded-lg cursor-not-allowed">
                    Generating…
                  </button>
                ) : (
                  <button
                    onClick={() => generateSection(activeSection)}
                    className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold rounded-lg transition-colors"
                  >
                    {currentContent ? 'Regenerate' : 'Generate'}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-6">
            {currentState === 'idle' && !currentContent && (
              <div className={`border border-dashed ${sc.border} rounded-2xl p-16 text-center`}>
                <p className="text-4xl mb-4">{currentSection?.icon}</p>
                <p className="text-slate-400 text-sm mb-1 font-medium">{currentSection?.label}</p>
                <p className="text-slate-600 text-xs mb-6">{currentSection?.description}</p>
                <button
                  onClick={() => generateSection(activeSection)}
                  className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  Generate {currentSection?.label}
                </button>
              </div>
            )}

            {currentState === 'error' && errors[activeSection] && (
              <div className="bg-red-900/30 border border-red-700/50 rounded-xl p-4 text-red-300 text-sm">
                {errors[activeSection]}
              </div>
            )}

            {(currentContent || currentState === 'generating') && (
              <div className="prose prose-invert max-w-none">
                {currentState === 'generating' && !currentContent && (
                  <div className="flex items-center gap-3 text-slate-500 text-sm mb-4">
                    <span className="animate-spin">⟳</span>
                    Generating {currentSection?.label}…
                  </div>
                )}

                {currentContent && (
                  <div className="text-slate-300 whitespace-pre-wrap text-sm leading-relaxed">
                    {currentContent}
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

function generateMockContent(agentName: string, expertise: string, sectionId: string): string {
  const sectionTitles: Record<string, string> = {
    overview: 'Overview',
    'core-concepts': 'Core Concepts',
    applications: 'Real-World Applications',
    'problem-solving': 'Problem Solving Methods',
    'best-practices': 'Best Practices & Tips',
    'common-mistakes': 'Common Mistakes to Avoid',
  };

  const content: Record<string, string> = {
    overview: `# ${agentName} Learning Module

## Welcome to Your Learning Journey

The ${agentName} module is designed to help you master ${expertise}. This comprehensive course covers everything from basic concepts to advanced applications.

## What You'll Learn

This module provides deep insights into:
- Foundational concepts and principles
- Real-world applications and examples
- Problem-solving techniques
- Best practices from industry experts
- Common pitfalls and how to avoid them

## How to Use This Module

1. **Start with Overview** — Get familiar with key concepts
2. **Explore Core Concepts** — Dive deeper into the theory
3. **Study Applications** — See how it works in practice
4. **Learn Problem Solving** — Master key techniques
5. **Review Best Practices** — Get expert tips
6. **Avoid Common Mistakes** — Learn from common errors

## Your Learning Path

Each section builds on previous knowledge. Work through them sequentially for best results, but feel free to revisit any section as needed.

Good luck with your learning journey!`,

    'core-concepts': `# Core Concepts & Principles

## Fundamental Ideas

The ${agentName} focuses on understanding the fundamental principles of ${expertise}.

### Key Principles

1. **Foundation** — Understanding the basic framework and terminology
2. **Theory** — Grasping the underlying scientific principles
3. **Interconnections** — Seeing how different concepts relate
4. **Applications** — Applying theory to real situations

## Building Your Understanding

Start with the simplest concepts and progressively build complexity:

### Level 1: Introduction
- Basic definitions and terminology
- Simple examples
- Initial applications

### Level 2: Development
- More complex relationships
- Advanced concepts
- Multiple applications

### Level 3: Mastery
- Deep understanding
- Real-world problem solving
- Expert-level applications

## Key Formulas & Concepts

Essential knowledge for mastery:
- Fundamental principles
- Critical equations
- Important relationships
- Common patterns

## Practice Concepts

Apply what you've learned through:
- Example problems
- Conceptual questions
- Real-world scenarios`,

    applications: `# Real-World Applications

## Practical Examples

The ${agentName} has numerous practical applications across various fields.

### Industry Applications

**Field 1: Research**
- Application in academic research
- Experimental design
- Data analysis

**Field 2: Industry**
- Commercial applications
- Production processes
- Quality control

**Field 3: Healthcare/Technology**
- Practical implementations
- Solving real problems
- Improving outcomes

## Case Studies

### Case Study 1: Real-World Problem
A detailed example showing:
- The problem situation
- How principles apply
- The solution
- Results achieved

### Case Study 2: Practical Implementation
Another example demonstrating:
- Practical challenges
- Problem-solving approach
- Implementation strategy
- Lessons learned

## Current Trends

What's happening in the field:
- Emerging applications
- New discoveries
- Evolving practices
- Future directions

## Career Applications

How this knowledge applies to careers:
- Job opportunities
- Required skills
- Industry demand
- Growth potential`,

    'problem-solving': `# Problem Solving Methods & Strategies

## Systematic Approach

Master these problem-solving techniques for ${agentName}:

### Step 1: Understand the Problem
- Read carefully
- Identify what's given
- Determine what's needed
- Check for special conditions

### Step 2: Plan Your Approach
- Choose relevant principles
- Select appropriate methods
- Organize your solution
- Consider alternative approaches

### Step 3: Execute Your Solution
- Apply concepts correctly
- Show all work
- Use proper units
- Check reasonableness

### Step 4: Verify Your Answer
- Check units
- Test boundary conditions
- Review logic
- Compare with known results

## Key Problem Types

### Type 1: Conceptual Problems
- Requires understanding principles
- Multiple correct approaches
- Develops intuition

### Type 2: Quantitative Problems
- Requires calculations
- Specific numerical answer
- Tests application skills

### Type 3: Synthesis Problems
- Combines multiple concepts
- Requires deep understanding
- Real-world relevance

## Practice Problems & Solutions

Work through examples:
- Guided practice problems
- Step-by-step solutions
- Common errors to avoid
- Alternative methods

## Tips & Tricks

Expert strategies for success:
- Time management techniques
- Shortcut methods
- Estimation skills
- Verification strategies`,

    'best-practices': `# Best Practices & Expert Tips

## Expert Strategies

Learn from professionals who work with ${expertise}:

### Strategy 1: Preparation
- Master fundamentals first
- Build solid foundation
- Review regularly
- Practice consistently

### Strategy 2: Efficient Problem Solving
- Use systematic approaches
- Check work carefully
- Organize calculations
- Use tools effectively

### Strategy 3: Deep Understanding
- Focus on concepts, not just answers
- Ask why, not just how
- Make connections
- Build intuition

## Professional Standards

What experts do:
- Precision and accuracy
- Clear documentation
- Proper methodology
- Quality verification

## Time Management

Effective approaches:
- Break problems into steps
- Allocate time wisely
- Work efficiently
- Know when to ask for help

## Continuous Learning

Keep improving:
- Stay current with developments
- Practice regularly
- Study examples
- Learn from mistakes

## Resources for Success

Tools and materials:
- Reference materials
- Calculation tools
- Visualization aids
- Community resources`,

    'common-mistakes': `# Common Mistakes & How to Avoid Them

## Frequent Errors

Learn what others commonly get wrong:

### Mistake 1: Misunderstanding Concepts
**What goes wrong:** Incomplete understanding of fundamentals

**Why it happens:** Rushing through basics, not questioning assumptions

**How to avoid it:**
- Focus on deep understanding
- Ask yourself "why" frequently
- Test your knowledge
- Discuss concepts with others

### Mistake 2: Calculation Errors
**What goes wrong:** Arithmetic or algebraic mistakes

**Why it happens:** Rushing, careless mistakes, notation errors

**How to avoid it:**
- Work slowly and carefully
- Double-check calculations
- Use organized notation
- Verify with alternative methods

### Mistake 3: Unit Errors
**What goes wrong:** Mixing units or wrong unit conversions

**Why it happens:** Not tracking units, careless conversions

**How to avoid it:**
- Always track units
- Convert before calculating
- Check final units
- Use dimensional analysis

### Mistake 4: Misapplying Methods
**What goes wrong:** Using wrong approach for problem type

**Why it happens:** Not understanding when methods apply

**How to avoid it:**
- Understand method requirements
- Check applicability first
- Consider alternatives
- Learn about limitations

## Red Flags

Watch for these warning signs:
- Answers that don't make sense
- Unrealistic magnitudes
- Wrong units
- Logic contradictions

## Learning from Mistakes

How to improve:
- Review all errors
- Understand why mistake occurred
- Implement corrections
- Practice until proficient

## Self-Checking Strategies

Verify your work:
- Reasonableness checks
- Alternative methods
- Limiting cases
- Dimensional analysis`,
  };

  return content[sectionId] || `# ${sectionTitles[sectionId]}\n\nContent for this section coming soon...`;
}
