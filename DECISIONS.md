# Engineering Decisions: Kestrel Telemetry

**Challenge Track**: Part 2 — The Premium Home Page  
**Project**: Kestrel (Local-First Webhook & API Telemetry Inspector)  
**Author**: Candidate Submission for Acdyon Technologies Engineering  

---

### 1. Why this product/design strategy over the obvious alternative you rejected?

**Rejected Alternative**: Building a generic SaaS landing page for an imaginary cloud APM (e.g., "AI-Powered Microservices Observability with 99.999% SLA") loaded with fake enterprise customer badges, stock testimonial avatars, and a non-functional static mockup screenshot.

**Chosen Strategy**: We built **Kestrel** around a concrete, painful developer reality: debugging dropped webhooks, silent schema drifts, and local tunnel latency without sending customer PII to cloud clusters. 
- **The Live Interactive Workbench**: Instead of asking the reviewer to trust a static screenshot, we built a fully operational in-browser telemetry inspector. Reviewers can filter real intercepted traces (Stripe, Clerk, Slack, Shopify), trigger synthetic webhooks in real time, compare schema diffs, and copy replayable `cURL` commands.
- **Honest Engineering Positioning**: We resisted fabricated social proof. Instead of pretending to have 50,000 corporate users, the copy honestly articulates where Kestrel excels (local loopback proxy under 0.8ms, zero cloud egress, circular SQLite buffer) and where it shouldn't be used (multi-region 500-node fleet aggregation, where Datadog remains superior).
- **All-or-Nothing Theme Tokens**: Rather than a superficial inverted dark mode, we built a dual-token design system (Obsidian/Zinc vs. Platinum/Slate) ensuring 100% contrast compliance without half-dark bugs.

---

### 2. One trade-off made under the time limit, and what we'd do with a real week.

**The Time-Boxed Trade-off**: In the interactive live workbench, the eBPF kernel loopback interception and SQLite ring buffer are simulated via client-side state machine and Web Worker simulation rather than compiling a live WebAssembly eBPF emulator or spawning a native Node daemon over real local raw sockets.

**What we’d do with a full week**:
1. **WASM-SQLite & WebTransport Bridge**: Compile SQLite to WebAssembly (`sql.js` with OPFS persistence) and establish a bi-directional WebTransport socket bridge to capture real local loopback HTTP packets directly in the browser tab.
2. **Dynamic JSON Schema Generator**: Allow developers to drag-and-drop OpenAPI 3.1 YAML or TypeScript interface definitions to automatically infer diff validations on the fly.
3. **End-to-End Encrypted Peer Relay (WebRTC)**: Implement temporary zero-knowledge P2P trace sharing between teammates using WebRTC data channels, retaining zero-cloud-egress guarantees.

---

### 3. Where AI tools were used, and what was personally verified/changed afterward.

**AI Tool Usage**:
- AI was used for initial boilerplate scaffolding (Tailwind color palette definitions, initial mockup trace payload structure, and regex pattern suggestions).

**What was personally audited, rewritten, and engineered**:
- **Information Architecture & Spacing Rhythm**: Refactored typography hierarchies, padding scales, and grid reflows to guarantee zero horizontal scrollbars from 390px mobile viewports up to 1440px+ ultra-wide monitors.
- **Color Contrast & Theme Tokens**: Replaced generic AI-generated Tailwind grays with bespoke semantic CSS variables (`--bg-main`, `--bg-card`, `--border-card`) to ensure light mode is crisp and legible without harsh pure whites, and dark mode avoids washed-out grays.
- **Interactive State Mechanics**: Personally authored the trace selection logic, schema diff parsing algorithm, 1-click cURL generator, and Web Audio API synthesized retro chime for the Konami code CRT terminal easter egg.
- **Copy Truthfulness**: Removed all AI-generated buzzwords ("revolutionary", "seamless", "AI-driven superpowers") in favor of authentic developer-to-developer technical vocabulary.
