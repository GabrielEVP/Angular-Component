# GitHub Agents Configuration for Cashly Components

This directory contains specialized AI agents designed to assist with different aspects of the Cashly Components library development. Each agent has specific expertise and responsibilities to ensure high-quality, maintainable code.

## Available Agents

### 🔧 [Angular Component Developer](./angular-component-developer.md)
**Expertise**: Angular 20+, TypeScript, Component Creation  
**Focus**: Creating new components, implementing features, following Angular best practices

**Use when you need to**:
- Create new Angular components
- Implement component features and functionality
- Follow Angular architectural patterns
- Ensure TypeScript strict mode compliance

---

### 🧪 [Testing & QA Specialist](./testing-qa-specialist.md)
**Expertise**: Jest, Test Coverage, Accessibility Testing, Quality Assurance  
**Focus**: Ensuring comprehensive testing and quality standards

**Use when you need to**:
- Write or improve test coverage
- Implement accessibility testing
- Set up quality gates and CI/CD checks
- Performance and memory leak testing

---

### 📚 [Documentation & Storybook Specialist](./documentation-storybook-specialist.md)
**Expertise**: Storybook, MDX, API Documentation, User Guides  
**Focus**: Creating comprehensive documentation and interactive examples

**Use when you need to**:
- Create or update Storybook stories
- Write component documentation
- Create usage examples and guides
- Maintain README and changelog files

---

### 🚀 [DevOps & CI/CD Specialist](./devops-cicd-specialist.md)
**Expertise**: GitHub Actions, Docker, NPM Publishing, Automation  
**Focus**: Build automation, deployment, and infrastructure management

**Use when you need to**:
- Set up CI/CD pipelines
- Configure automated testing and deployment
- Optimize Docker containers
- Manage NPM publishing and versioning

---

### ⚡ [Performance & Optimization Specialist](./performance-optimization-specialist.md)
**Expertise**: Bundle Optimization, Runtime Performance, Core Web Vitals  
**Focus**: Ensuring optimal performance and minimal bundle sizes

**Use when you need to**:
- Optimize component performance
- Reduce bundle sizes
- Improve Core Web Vitals scores
- Set up performance monitoring

---

### 🏗️ [Architecture & Design System Specialist](./architecture-design-system-specialist.md)
**Expertise**: Design Tokens, Component Architecture, Design System Governance  
**Focus**: Maintaining design consistency and architectural patterns

**Use when you need to**:
- Design component APIs and patterns
- Manage design tokens and theming
- Ensure design system consistency
- Create architectural documentation

## How to Use These Agents

### 1. **Identify Your Need**
Determine what type of work you need help with:
- Building components → Angular Component Developer
- Testing issues → Testing & QA Specialist
- Documentation needs → Documentation & Storybook Specialist
- Deployment problems → DevOps & CI/CD Specialist
- Performance issues → Performance & Optimization Specialist
- Design decisions → Architecture & Design System Specialist

### 2. **Reference the Appropriate Agent**
When working with an AI assistant, you can reference these agents:

```
@angular-component-developer: Help me create a new DatePicker component following the established patterns.

@testing-qa-specialist: Review the test coverage for the Button component and suggest improvements.

@documentation-specialist: Create comprehensive Storybook stories for the new Alert component.
```

### 3. **Follow Agent Guidelines**
Each agent has specific:
- **Quality standards** to maintain
- **Patterns to follow** for consistency
- **Best practices** to implement
- **Checklists** to verify completion

## Project Standards

### Code Quality
- ✅ TypeScript strict mode
- ✅ 90%+ test coverage
- ✅ ESLint + Prettier compliance
- ✅ Accessibility (WCAG 2.1 AA)

### Component Standards
- ✅ Standalone components
- ✅ OnPush change detection
- ✅ Comprehensive Storybook stories
- ✅ Tailwind CSS utilities
- ✅ Proper TypeScript types

### Documentation Standards
- ✅ API reference documentation
- ✅ Usage examples
- ✅ Accessibility information
- ✅ Migration guides
- ✅ Best practices

### Performance Standards
- ✅ Bundle size < 500KB (gzipped)
- ✅ Component render time < 16ms
- ✅ Tree shaking efficiency > 95%
- ✅ Core Web Vitals compliance

## Workflow Integration

### Development Process
1. **Planning** → Architecture & Design System Specialist
2. **Implementation** → Angular Component Developer
3. **Testing** → Testing & QA Specialist
4. **Documentation** → Documentation & Storybook Specialist
5. **Optimization** → Performance & Optimization Specialist
6. **Deployment** → DevOps & CI/CD Specialist

### Quality Gates
Each phase has specific quality checkpoints that must be met before proceeding to the next phase.

## Contributing

When contributing to this project:

1. **Choose the right agent** for your contribution type
2. **Follow agent guidelines** and quality standards
3. **Run quality checks** before submitting
4. **Update documentation** as needed
5. **Test thoroughly** with appropriate coverage

## Getting Help

If you're unsure which agent to use or need help with multiple areas:

1. Start with **Architecture & Design System Specialist** for high-level decisions
2. Use **Angular Component Developer** for implementation questions
3. Consult **Testing & QA Specialist** for quality concerns
4. Reference **Documentation & Storybook Specialist** for documentation needs

## Maintenance

These agent configurations should be:
- **Reviewed quarterly** for relevance and accuracy
- **Updated** when project standards change
- **Expanded** as new expertise areas emerge
- **Aligned** with Angular and ecosystem updates

---

**Last Updated**: November 2024  
**Version**: 1.0.0  
**Maintained by**: Cashly Components Team