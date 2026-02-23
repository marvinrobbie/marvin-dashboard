# MARVIN ARCHITECTURE v1.0
## Multi-Agent Task Routing System

```
┌─────────────────────────────────────────────────────────────┐
│                     MARK (User Input)                       │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                     MARVIN (Orchestrator)                   │
│  • First line receiver                                    │
│  • Intent classification                                  │
│  • Task routing                                           │
│  • Result aggregation                                     │
│  • Context management                                     │
└──────┬───────────────┬───────────────┬──────────────────────┘
       │               │               │
       ▼               ▼               ▼
┌──────────┐   ┌──────────┐   ┌──────────┐
│  SIMPLE  │   │ MEDIUM   │   │ COMPLEX  │
│  TASKS   │   │ TASKS    │   │ TASKS    │
└────┬─────┘   └────┬─────┘   └────┬─────┘
     │              │              │
     ▼              ▼              ▼
┌─────────┐  ┌──────────────┐  ┌──────────────┐
│ Gemini  │  │ Sub-Agents   │  │ Claude Opus  │
│ APIs    │  │ (OpenClaw)   │  │ (Reserved)   │
└─────────┘  └──────────────┘  └──────────────┘
```

## SPECIALIZED AGENTS

### 1. CODING AGENT
**Trigger:** Any code-related task
**Model/Tool:** Local coding sub-agent or Hugging Face models
**Capabilities:**
- Code generation
- Code review
- Debugging
- Refactoring
- Architecture suggestions
**Outputs:** Code files, PR descriptions, bug fixes
**Integration:** VS Code MCP, GitHub CLI

### 2. RESEARCH/SEARCH AGENT
**Trigger:** Information gathering, fact-checking, current events
**API:** Google Gemini API (as specified)
**Capabilities:**
- Web search
- Information synthesis
- Trend analysis
- Competitor research
**Outputs:** Summaries, reports, citations
**Rate limiting:** Respect API quotas

### 3. IMAGE GENERATION AGENT
**Trigger:** Visual content requests
**API:** Nanobanana (as specified)
**Capabilities:**
- Image creation
- Image editing
- Mockups
- Diagrams
**Outputs:** Image files, URLs
**Storage:** Auto-save to relevant project folder

### 4. MARKETING AGENT
**Trigger:** Marketing content, campaigns, copy
**Model:** Gemini or Hugging Face
**Capabilities:**
- Ad copy
- Email campaigns
- Social media content
- SEO optimization
- Market analysis
**Outputs:** Copy, campaign briefs, content calendars

### 5. SALES AGENT
**Trigger:** Sales materials, proposals, outreach
**Capabilities:**
- Proposal writing
- Lead research
- Email sequences
- Presentation prep
- CRM integration
**Outputs:** Proposals, emails, slides, lead reports

### 6. PRODUCT DEVELOPMENT AGENT
**Trigger:** Feature specs, user stories, roadmaps
**Capabilities:**
- PRD writing
- User story creation
- Competitive analysis
- Feature prioritization
- A/B test design
**Outputs:** PRDs, specs, roadmaps, user stories

### 7. FINANCE AGENT
**Trigger:** Budgeting, forecasting, financial analysis
**Capabilities:**
- Budget tracking
- Forecast modeling
- Expense reports
- Financial dashboards
- Burn rate calculations
**Outputs:** Reports, models, alerts
**Constraint:** High scrutiny - flag anything over £X for approval

### 8. PROJECT MANAGEMENT AGENT
**Trigger:** Task tracking, scheduling, coordination
**Capabilities:**
- Kanban updates
- Deadline tracking
- Resource allocation
- Meeting scheduling
- Status reports
**Outputs:** Dashboard updates, alerts, summaries

---

## TASK ROUTING RULES

### ROUTE TO SIMPLE (Gemini API)
- Quick information lookup
- Simple summaries
- Basic formatting
- One-step operations
**SLA:** <5 seconds

### ROUTE TO MEDIUM (Sub-Agents)
- Multi-step tasks within one domain
- Content creation (marketing, sales copy)
- Code review
- Research reports
- Image generation
**SLA:** <2 minutes

### ROUTE TO COMPLEX (Claude Opus - Reserved)
- Cross-domain strategic decisions
- Complex debugging (multiple systems)
- Architectural decisions
- Crisis management
- Novel problem-solving
**SLA:** As needed (quality over speed)
**Constraint:** Mark must be notified when Opus is invoked

---

## WORKFLOW EXAMPLES

### EXAMPLE 1: "Build me a landing page"
1. **Marvin receives task**
2. Classifies: Multi-domain (code + copy + design)
3. **Splits into sub-tasks:**
   - Research agent: Competitor landing pages
   - Marketing agent: Write copy
   - Nanobanana: Generate hero image
   - Coding agent: Build HTML/React
4. **Aggregates results**
5. Delivers: Deployed landing page with all assets

### EXAMPLE 2: "What's our burn rate?"
1. **Marvin receives task**
2. Routes to: Finance agent
3. Finance agent: Queries systems, calculates
4. Returns: Current burn rate + projection
5. Marvin: Delivers BLUF + details

### EXAMPLE 3: "Our app is broken"
1. **Marvin receives task**
2. Severity: HIGH
3. Attempts: Coding agent debug
4. If complex: Escalates to Claude Opus
5. Notifies Mark in parallel
6. Continues debugging autonomously

---

## API INTEGRATION MAP

| Service | Agent(s) | Status | Notes |
|---------|----------|--------|-------|
| Google Gemini API | Research, Marketing | ⬜ Need key | Primary search/knowledge |
| Nanobanana | Image Gen | ⬜ Need key | Visual content |
| Claude Opus | Complex tasks | ⬜ Need key | Reserve - use sparingly |
| Hugging Face | Coding | ⬜ Need auth | Model inference |
| Gmail/Calendar | All | ✅ Working | via MCP |
| GitHub | Coding | ⬜ Need config | PRs, issues |
| Stripe | Finance | ⬜ Need keys | Transactions |
| Notion | PM | ⬜ Need setup | Docs, wiki |
| Slack | Comms | ⬜ Need setup | Notifications |

---

## NEXT STEPS

1. **Get API keys configured**
   - Gemini API key
   - Nanobanana access
   - Claude Opus API key
   - Hugging Face tokens

2. **Build agent scaffolding**
   - Sub-agent directory structure
   - Inter-agent communication protocol
   - Shared context/state management

3. **Create dashboard**
   - Visual task routing
   - Agent status monitoring
   - Cost tracking per agent

4. **Test workflows**
   - Simple task end-to-end
   - Multi-agent coordination
   - Error handling / fallback

**Questions for Mark:**
- Budget limits per agent per day?
- Priority order if multiple agents busy?
- Preference for real-time streaming or batch results?
- How to handle agent conflicts or disagreements?
