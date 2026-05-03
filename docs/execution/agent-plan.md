# MONKMAX Agent Team Plan

## Team Topology

### 1) Product/UI Agent
- Owns route UX and visual system across `/`, `/arena`, `/battle`, `/leaderboard`, `/profile/[id]`.
- Produces reusable UI primitives and motion spec implementation.

### 2) Vision/MediaPipe Agent
- Owns webcam initialization, FaceMesh inference loop, 28-point render mapping, and PSL metric calculations.
- Guarantees landmarks remain client-side only.

### 3) Realtime/Matchmaking Agent
- Owns Socket.io contracts, Redis matchmaking queue sweeps, WebRTC signaling, and vote aggregation.

### 4) Data/Backend Agent
- Owns Prisma schema, persistence transactions, Elo history writes, BullMQ workers, and read APIs for leaderboard/profile.

### 5) QA/Integration Agent
- Owns contract compatibility checks, integration smoke tests, and release readiness criteria.

## Handoff Contracts
- All inter-agent payloads are defined in shared typed contracts before implementation.
- Contract updates require simultaneous consumer updates in same PR.
- QA signs off on route acceptance + event compatibility.

## Done Criteria
- Route and API work includes acceptance checklist updates.
- Realtime and vision flows include deterministic demo steps.
- Milestone artifacts include screenshots + test command outputs.
