// Academy learning sections for science agents

export interface AcademySection {
  id: string;
  label: string;
  description: string;
  icon: string;
  color: 'blue' | 'purple' | 'green' | 'orange' | 'red' | 'yellow';
}

export const ACADEMY_SECTIONS: AcademySection[] = [
  {
    id: 'overview',
    label: 'Overview',
    description: 'Introduction and key concepts',
    icon: '📚',
    color: 'blue',
  },
  {
    id: 'core-concepts',
    label: 'Core Concepts',
    description: 'Fundamental principles and theory',
    icon: '🎯',
    color: 'purple',
  },
  {
    id: 'applications',
    label: 'Real-World Applications',
    description: 'Practical examples and use cases',
    icon: '🔬',
    color: 'green',
  },
  {
    id: 'problem-solving',
    label: 'Problem Solving',
    description: 'Methods and strategies',
    icon: '💡',
    color: 'orange',
  },
  {
    id: 'best-practices',
    label: 'Best Practices',
    description: 'Tips and expert guidance',
    icon: '⭐',
    color: 'yellow',
  },
  {
    id: 'common-mistakes',
    label: 'Common Mistakes',
    description: 'Pitfalls to avoid',
    icon: '⚠️',
    color: 'red',
  },
];

export const SECTION_COLORS = {
  blue: {
    bg: 'bg-blue-900/30',
    border: 'border-blue-700',
    badge: 'bg-blue-600/20 text-blue-400',
    dot: 'bg-blue-500',
  },
  purple: {
    bg: 'bg-purple-900/30',
    border: 'border-purple-700',
    badge: 'bg-purple-600/20 text-purple-400',
    dot: 'bg-purple-500',
  },
  green: {
    bg: 'bg-green-900/30',
    border: 'border-green-700',
    badge: 'bg-green-600/20 text-green-400',
    dot: 'bg-green-500',
  },
  orange: {
    bg: 'bg-orange-900/30',
    border: 'border-orange-700',
    badge: 'bg-orange-600/20 text-orange-400',
    dot: 'bg-orange-500',
  },
  red: {
    bg: 'bg-red-900/30',
    border: 'border-red-700',
    badge: 'bg-red-600/20 text-red-400',
    dot: 'bg-red-500',
  },
  yellow: {
    bg: 'bg-yellow-900/30',
    border: 'border-yellow-700',
    badge: 'bg-yellow-600/20 text-yellow-400',
    dot: 'bg-yellow-500',
  },
};

export function buildAcademyPrompt(agentName: string, expertise: string, sectionId: string): string {
  const section = ACADEMY_SECTIONS.find(s => s.id === sectionId);

  return `You are an expert educator specializing in ${expertise} for the "${agentName}" learning module.

Your role is to create engaging, comprehensive learning content that is accurate, practical, and easy to understand.

Context:
- Agent: ${agentName}
- Expertise: ${expertise}
- Section: ${section?.label || sectionId}
- Description: ${section?.description || ''}

Requirements:
1. Write clear, structured content with proper formatting
2. Use ## for main sections and ### for subsections
3. Include practical examples and real-world applications
4. Explain concepts progressively from basic to advanced
5. Use bullet points for lists and key takeaways
6. Include relevant equations or formulas when applicable
7. Provide worked examples or case studies
8. Make it engaging and accessible

Format the response as markdown with proper structure.`;
}
