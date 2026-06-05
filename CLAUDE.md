# 🔬 Science Copilot — Development Guidelines

## Project Overview

Science Copilot is an AI-powered learning platform with 40 specialized agents across Physics, Chemistry, Biology, and Mathematics. Each agent has expertise, learning levels, and comprehensive input/output specifications.

## Key Files & Architecture

### Agent Data (`lib/science-agents.ts`)
- **ScienceAgent Interface** — Defines agent structure
- **SCIENCE_AGENTS Array** — 40 agents with full metadata
- **AGENT_GROUPS** — Pre-grouped by domain
- **AGENT_STATS** — Count statistics

### Main Interface (`app/page.tsx`)
- **Expandable Domain Sections** — Physics, Chemistry, Biology, Math
- **Agent Cards** — Show agent info and allow selection
- **Query Interface** — Text input for questions
- **Agent Selection** — Choose specific agents for queries

### Styling
- **Tailwind CSS** — Utility-first CSS framework
- **Color System** — Domain-specific colors (blue/purple/green/orange)
- **Responsive Design** — Mobile, tablet, desktop support

## Working with Agents

### Adding a New Agent

1. Open `lib/science-agents.ts`
2. Add to appropriate array (SCIENCE_AGENTS)
3. Follow this structure:

```typescript
{
  id: 'unique-id',
  name: 'Agent Name',
  domain: 'Physics' | 'Chemistry' | 'Biology' | 'Mathematics',
  icon: '🔬',
  expertise: 'Brief expertise description',
  role: 'Role title',
  learningLevel: 'Beginner' | 'Intermediate' | 'Advanced',
  responsibilities: ['item1', 'item2', ...],
  inputs: ['type1', 'type2', ...],
  frameworks: ['framework1', 'framework2', ...],
  keyOutputs: ['output1', 'output2', ...]
}
```

### Modifying Agent Properties

All agent properties are accessible in `app/page.tsx` and can be displayed or filtered.

## UI/UX Development

### Color Scheme

```typescript
const DOMAIN_COLORS = {
  Physics: { bg: 'bg-blue-900/40', text: 'text-blue-400' },
  Chemistry: { bg: 'bg-purple-900/40', text: 'text-purple-400' },
  Biology: { bg: 'bg-green-900/40', text: 'text-green-400' },
  Mathematics: { bg: 'bg-orange-900/40', text: 'text-orange-400' },
};
```

### Responsive Grid

- **Mobile** (default) — 1 column
- **Tablet** (md:) — 2 columns
- **Desktop** (lg:) — Can be extended to 3+ columns

## Development Workflow

### Start Dev Server
```bash
npm run dev
```
Visit http://localhost:3000

### Build for Production
```bash
npm run build
npm start
```

### TypeScript Checking
```bash
npx tsc --noEmit
```

## Features to Implement

### Phase 1 (Core)
- ✅ Agent listing and exploration
- ✅ Domain organization
- ✅ Agent selection UI

### Phase 2 (Learning)
- [ ] Query processing with Claude API
- [ ] Response formatting
- [ ] Solution step-by-step display
- [ ] Learning history

### Phase 3 (Enhancement)
- [ ] Academy pages for each agent
- [ ] Practice problems
- [ ] Progress tracking
- [ ] Export to PDF/markdown

### Phase 4 (Advanced)
- [ ] Multi-agent collaboration
- [ ] Problem generation
- [ ] Performance analytics
- [ ] Mobile app

## Code Standards

### File Naming
- Components: `PascalCase.tsx`
- Utilities: `camelCase.ts`
- Types: Define in same file or `types.ts`

### Component Structure
```typescript
'use client'; // Only add if using client-side features

import { useState } from 'react';
// ... imports

type Props = {
  // Props definition
};

export default function ComponentName({ props }: Props) {
  // Component logic
  return (
    // JSX
  );
}
```

### Styling Approach
- Use Tailwind CSS for all styling
- No inline styles unless absolutely necessary
- Use responsive prefixes (sm:, md:, lg:)
- Follow color scheme for consistency

## Common Tasks

### Add New Domain
1. Would need to refactor AGENT_GROUPS structure
2. Update DOMAIN_COLORS object
3. Modify domain loop in page.tsx

### Add Academy Pages
1. Create `app/academy/page.tsx`
2. Create `app/academy/[agentId]/page.tsx`
3. Map agent data to learning content
4. Link from agent cards

### Add API Routes
1. Create `app/api/[route]/route.ts`
2. Handle POST/GET requests
3. Use Claude SDK for processing
4. Return structured responses

## Testing Checklist

- [ ] All agents display correctly
- [ ] Domain sections expand/collapse
- [ ] Agent selection highlights properly
- [ ] Query input accepts text
- [ ] Responsive on mobile/tablet/desktop
- [ ] No console errors
- [ ] TypeScript compilation passes
- [ ] Performance acceptable

## Performance Notes

- **Agent Array** — 40 agents, minimal impact
- **Rendering** — Expandable sections reduce initial render
- **Bundle Size** — Keep agent data concise
- **API Calls** — Will need optimization for query processing

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/agent-name

# Commit changes
git commit -m "Add agent: Chemistry Expert"

# Push and create PR
git push origin feature/agent-name
```

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs)
- [React Hooks](https://react.dev/reference/react/hooks)
- [Anthropic API](https://docs.anthropic.com)

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Node Modules Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Check all files
npx tsc --noEmit

# Clear cache
rm -rf .next
npm run build
```

---

**Happy coding! 🔬**
