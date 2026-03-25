---
name: product-roadmap
description: Product roadmap planning skill for PRD writing, feature prioritization, and version planning. Use when user mentions product requirements, feature planning, roadmap creation, PRD documents, sprint planning, MoSCoW prioritization, RICE scoring, or version releases. Triggers for defining product vision, breaking down features, prioritizing backlog items, and creating actionable release plans.
---

# Product Roadmap Planning Skill

A comprehensive skill for creating effective product roadmaps, PRDs, and feature prioritization.

## PRD Structure

### Standard PRD Template
```markdown
# Product Requirements Document

## 1. Overview
- **Project Name**: [Name]
- **Product Vision**: [What we're building and why]
- **Target Users**: [Who will use this feature]
- **Success Metrics**: [How we'll measure success]

## 2. User Stories & Requirements
### 2.1 User Story 1
**As a** [user type]
**I want to** [action]
**So that** [benefit]

**Acceptance Criteria**:
- [ ] [Criterion 1]
- [ ] [Criterion 2]

### 2.2 User Story 2
...

## 3. Functional Requirements
### 3.1 Core Features
| Feature | Priority | Description |
|---------|----------|-------------|
| [Name] | P0 | [Description] |

### 3.2 Edge Cases
- [Case 1]: [Handling approach]

## 4. Non-Functional Requirements
- Performance: [Requirements]
- Security: [Requirements]
- Accessibility: [Requirements]

## 5. Technical Considerations
- [API changes needed]
- [Database schema changes]
- [Third-party dependencies]

## 6. Out of Scope
- [What we're NOT building in this release]

## 7. Timeline
- **Design**: [Dates]
- **Development**: [Dates]
- **QA**: [Dates]
- **Release**: [Date]
```

## Feature Prioritization Methods

### RICE Scoring
```
RICE Score = (Reach × Impact × Confidence) / Effort

Where:
- Reach: How many users affected per quarter (1-10)
- Impact: How much it affects user success (0.25, 0.5, 1, 2, 3)
- Confidence: How sure are we about estimates (0.5, 0.8, 1.0)
- Effort: Person-months required (1-10)
```

### RICE Example Calculation
```markdown
## Feature: User Dashboard Redesign

| Factor | Score | Notes |
|--------|-------|-------|
| Reach | 8 | 8,000 users/quarter |
| Impact | 2 | High positive effect |
| Confidence | 0.8 | Based on user research |
| Effort | 3 | 3 person-months |

RICE Score = (8 × 2 × 0.8) / 3 = 4.27
```

### MoSCoW Method
```
M - Must Have (P0): Core functionality, deal-breakers if missing
S - Should Have (P1): Important but not critical
C - Could Have (P2): Nice to have if time permits
W - Won't Have (P3): Explicitly decided not to do this release
```

### Priority Matrix
```
                    High Impact
                         │
         ┌────────────────┼────────────────┐
         │                │                │
         │    QUADRANT 2  │   QUADRANT 1   │
         │   (Quick Wins) │  (Major        │
High     │                │  Projects)     │
Priority  │────────────────┼────────────────│
         │    QUADRANT 3  │   QUADRANT 4   │
         │   (Fill-ins)    │  (Reconsider)  │
         │                │                │
         └────────────────┼────────────────┘
                         │
                    Low Impact

Quadrant 1: High priority, High impact → Do first
Quadrant 2: High priority, Low impact → Schedule for quick wins
Quadrant 3: Low priority, High impact → Consider if capacity allows
Quadrant 4: Low priority, Low impact → Deprioritize
```

## Roadmap Creation

### Timeline Planning
```markdown
## Roadmap Timeline

### Q1 2024 - Foundation
- [x] User authentication system
- [x] Basic profile management
- [ ] Dashboard v1

### Q2 2024 - Core Features
- [ ] Advanced search
- [ ] Notification system
- [ ] Data export

### Q3 2024 - Growth
- [ ] Social features
- [ ] API integrations
- [ ] Mobile optimization

### Q4 2024 - Scale
- [ ] Performance optimization
- [ ] Analytics dashboard
- [ ] Admin tools
```

### Version Planning
```markdown
## Version 2.0 Release Plan

### v2.0.0 (March 2024)
**Theme**: Core Experience
- User dashboard redesign
- New onboarding flow
- Performance improvements

### v2.1.0 (April 2024)
**Theme**: Collaboration
- Team workspaces
- Shared calendars
- Comment system

### v2.2.0 (May 2024)
**Theme**: Integrations
- Slack integration
- Google Calendar sync
- API v2 launch
```

## User Story Writing

### Good User Story Examples
```markdown
## Well-Written User Stories

### Example 1: Specific and Measurable
**As a** project manager
**I want to** see a burndown chart of sprint progress
**So that** I can identify if the team is on track to complete the sprint

**Acceptance Criteria**:
- [ ] Chart displays remaining story points per day
- [ ] Ideal trend line is shown
- [ ] Current day is highlighted
- [ ] Team can filter by sprint

### Example 2: Focuses on Value
**As a** content creator
**I want to** schedule posts in advance
**So that** I can maintain a consistent posting schedule without manual intervention

### Example 3: INVEST Quality
Independent: Can be developed independently
Negotiable: Not overly prescriptive
Valuable: Delivers user value
Estimable: Team can estimate the effort
Small: Can be completed in one sprint
Testable: Has clear acceptance criteria
```

### User Story Mapping
```markdown
## User Story Map

Activity: Upload and Share Photos
├── Story 1: Upload single photo
├── Story 2: Upload multiple photos
├── Story 3: Add photo descriptions
├── Story 4: Organize into albums
├── Story 5: Share album with friends
└── Story 6: Set privacy permissions
```

## Requirements Gathering

### Stakeholder Interview Questions
```markdown
## Interview Template

### Current State
1. What pain points exist in the current process?
2. How does the team currently handle [problem]?
3. What tools are being used?

### Goals
1. What would success look like for this feature?
2. Which metrics should improve?
3. What's the deadline expectation?

### Constraints
1. What technical limitations exist?
2. What budget constraints apply?
3. Are there dependencies on other teams?

### Risks
1. What could go wrong?
2. What might users resist?
3. What could compete for attention?
```

### Requirements Documentation
```markdown
## Requirements List Template

| ID | Requirement | Type | Priority | Status |
|----|-------------|------|----------|--------|
| REQ-001 | User can upload photos up to 20MB | Functional | P0 | Done |
| REQ-002 | System auto-generates thumbnails | Functional | P1 | Done |
| REQ-003 | Upload progress shown | Functional | P1 | Done |
| REQ-004 | Support HEIC format | Functional | P2 | Pending |
```

## Success Metrics

### Metric Definition Framework
```markdown
## OKR Template for Feature

### Objective
[Inspiring statement about what we want to achieve]

### Key Results
- [ ] KR1: [Metric] improves from [baseline] to [target] by [date]
- [ ] KR2: [Metric] improves from [baseline] to [target] by [date]
- [ ] KR3: [Metric] improves from [baseline] to [target] by [date]

### Leading Indicators
- Daily Active Usage (DAU)
- Feature adoption rate
- Time to value

### Lagging Indicators
- Customer satisfaction (CSAT)
- Revenue impact
- Retention improvement
```

### A/B Testing Framework
```markdown
## Experiment Design

### Hypothesis
"If we [change], then [metric] will [increase/decrease] by [X%]
because [rationale]."

### Test Setup
- **Control**: Current experience
- **Variant**: [Description of change]
- **Sample Size**: [Calculation based on MDE]
- **Duration**: [Days needed for statistical significance]

### Success Criteria
- Primary: [Metric with threshold]
- Secondary: [Supporting metrics]
- Guardrail: [Metrics that must not degrade]
```
