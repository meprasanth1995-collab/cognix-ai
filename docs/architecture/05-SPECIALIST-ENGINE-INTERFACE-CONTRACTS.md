
# COGNIX AI — Specialist Engine Interface Contracts

**Document:** 05 — Specialist Engine Interface Contracts
**Project:** COGNIX AI
**Status:** Proposed Architecture
**Version:** 1.0
**Last Updated:** 2026-12-05

---

## 1. Purpose

This document defines the standard communication contracts between the COGNIX AI Intelligence Orchestrator and its specialist engines.

The objective is to ensure that every specialist engine:

- Follows a consistent request and response structure.
- Can be developed independently.
- Can be replaced or upgraded without redesigning the platform.
- Respects user permissions, privacy rules and autonomy limits.
- Provides traceable and structured results.
- Handles errors consistently.
- Can be tested independently.

These contracts describe the intended architecture. They do not mean that the engines have already been implemented.

## 2. Core Design Principles

All specialist engines must follow these principles:

1. **Modularity:** Each engine has a clearly defined responsibility.
2. **Consistency:** All engines use a shared communication contract.
3. **Interoperability:** Engines communicate through documented interfaces.
4. **Privacy:** Engines receive only the data necessary for their assigned task.
5. **Authorization:** Every operation respects the user's permissions.
6. **Traceability:** Important operations produce structured execution records.
7. **Reliability:** Errors, timeouts and unavailable dependencies are handled safely.
8. **Replaceability:** An engine can be replaced without breaking unrelated engines.
9. **Extensibility:** New engines can be registered without redesigning the orchestrator.
10. **Human control:** Consequential actions remain subject to the required user approval.

## 3. Specialist Engine Categories

The platform may contain the following engines:

| Engine | Primary Responsibility |
|---|---|
| General Intelligence | General conversation and assistance |
| Research Intelligence | Research, analysis and source evaluation |
| Learning Intelligence | Teaching, explanations and personalized learning |
| Career Intelligence | Career planning, job discovery and applications assistance |
| News Intelligence | Personalized news and industry monitoring |
| Creative Intelligence | Writing, brainstorming and creative work |
| Coding Intelligence | Software development and technical assistance |
| Personal Intelligence | User-approved personal context and preferences |
| Goal Intelligence | Goal planning and progress tracking |
| Productivity Intelligence | Tasks, schedules and organization |
| Health and Fitness Intelligence | General wellness and workout planning |
| Travel Intelligence | Trip research and itinerary planning |
| Media Recommendation Intelligence | Books, films and entertainment recommendations |
| Document Intelligence | Document understanding and processing |
| Data Intelligence | Data analysis and visualization |
| Automation Intelligence | Authorized workflow execution |

The engine catalogue is expandable. Not every engine must be developed in the initial release.

## 4. Standard Engine Metadata

Every registered engine must provide metadata.

Proposed metadata structure:

```ts
interface EngineMetadata {
  engineId: string;
  displayName: string;
  description: string;
  version: string;
  contractVersion: string;
  category: string;
  capabilities: string[];
  supportedInputTypes: string[];
  supportedOutputTypes: string[];
  requiresPersonalProfile: boolean;
  requiresExternalTools: boolean;
  supportsStreaming: boolean;
  supportsAsyncExecution: boolean;
  permissionScopes: string[];
  autonomyLevel: 1 | 2 | 3;
  status: "active" | "disabled" | "maintenance";
}
```

The registry must validate metadata before making an engine available to the orchestrator.

## 5. Standard Engine Request Contract

All engines must accept a common request envelope.

Proposed TypeScript contract:

```ts
interface EngineRequest {
  requestId: string;
  conversationId?: string;
  userId: string;

  engineId: string;
  task: string;

  input: {
    text?: string;
    structuredData?: Record<string, unknown>;
    attachments?: AttachmentReference[];
  };

  context?: {
    conversationSummary?: string;
    relevantMessages?: string[];
    approvedProfileContext?: Record<string, unknown>;
    relevantKnowledge?: Record<string, unknown>[];
  };

  permissions: {
    grantedScopes: string[];
    deniedScopes: string[];
    approvalRequired: boolean;
    approvalReference?: string;
  };

  execution: {
    autonomyLevel: 1 | 2 | 3;
    timeoutMs?: number;
    priority?: "low" | "normal" | "high";
    streaming?: boolean;
  };

  metadata?: Record<string, unknown>;
}
```

### Request requirements

- `requestId` must uniquely identify the operation.
- `userId` must be verified by the trusted application layer.
- `engineId` must identify a registered engine.
- `task` must describe the requested operation.
- Personal profile context must contain only approved and relevant information.
- Permission data must be generated or verified by trusted platform services, not blindly accepted from the client.
- Attachments must be referenced securely rather than exposing unrestricted storage paths.
- The engine must not assume that a requested permission has been granted merely because it appears in user input.

## 6. Attachment Reference Contract

Attachments should use controlled references.

```ts
interface AttachmentReference {
  attachmentId: string;
  storageReference?: string;
  fileName?: string;
  mimeType: string;
  sizeBytes?: number;
  accessPurpose: string;
}
```

The platform must verify ownership, access permissions, file type and applicable size limits before an engine receives attachment content.

## 7. Standard Engine Response Contract

All engines must return a common response envelope.

```ts
interface EngineResponse {
  requestId: string;
  engineId: string;
  engineVersion: string;

  status: "success" | "partial" | "failed" | "requires_approval";

  result?: {
    text?: string;
    structuredData?: Record<string, unknown>;
    attachments?: AttachmentReference[];
  };

  evidence?: EvidenceReference[];

  warnings?: string[];

  approval?: {
    required: boolean;
    reason?: string;
    requestedAction?: string;
  };

  execution?: {
    startedAt?: string;
    completedAt?: string;
    durationMs?: number;
  };

  error?: EngineError;
}
```

### Response requirements

- Every response must include the original `requestId`.
- Partial results must be identified as partial.
- Unverified claims must not be presented as verified facts.
- Evidence should be provided when the task requires research or external information.
- Errors must use the standard error structure.
- An engine must never report an external action as successful unless its result has been verified.

## 8. Evidence and Provenance Contract

Research-oriented engines must identify the origin of important information.

```ts
interface EvidenceReference {
  evidenceId: string;
  sourceType: "web" | "document" | "database" | "user_input" | "tool";
  title?: string;
  sourceUrl?: string;
  retrievedAt?: string;
  publishedAt?: string;
  reliability?: "unassessed" | "low" | "medium" | "high";
  supportingClaim?: string;
}
```

Evidence requirements:

- Preserve source references where available.
- Distinguish facts from estimates and interpretations.
- Include publication and retrieval dates when available.
- Do not fabricate citations or source details.
- Respect source licensing, access restrictions and privacy.
- Clearly identify missing or conflicting evidence.

## 9. Standard Error Contract

```ts
interface EngineError {
  code: string;
  message: string;
  category:
    | "validation"
    | "authorization"
    | "permission"
    | "dependency"
    | "timeout"
    | "rate_limit"
    | "resource"
    | "internal";

  retryable: boolean;
  retryAfterMs?: number;
  details?: Record<string, unknown>;
}
```

Suggested error codes:

| Code | Meaning |
|---|---|
| INVALID_REQUEST | Request validation failed |
| ENGINE_NOT_FOUND | Engine is not registered |
| ENGINE_DISABLED | Engine is unavailable |
| PERMISSION_DENIED | Required permission is missing |
| APPROVAL_REQUIRED | User approval is needed |
| CONTEXT_UNAVAILABLE | Required context is unavailable |
| MODEL_UNAVAILABLE | AI model service is unavailable |
| TOOL_UNAVAILABLE | Required tool is unavailable |
| RATE_LIMITED | Request limit reached |
| EXECUTION_TIMEOUT | Execution exceeded its time limit |
| RESOURCE_NOT_FOUND | Requested resource does not exist |
| INTERNAL_ERROR | Unexpected internal failure |

Sensitive internal details must never be exposed in user-facing error messages.

## 10. Permission Propagation

Permission checks must apply throughout the execution chain.

The intended flow is:

1. User submits a request.
2. Authentication identifies the user.
3. Authorization services determine applicable permissions.
4. The orchestrator selects the required engine.
5. The engine receives only the approved context and permission scopes.
6. Any external tool access is checked separately.
7. Consequential actions request approval where required.
8. The platform records appropriate audit events.

An engine cannot grant itself additional permissions.

Permissions must be checked at the point of action, not only when the original request is received.

## 11. Model and Tool Gateway Access

Specialist engines must access AI models and external tools through approved gateway interfaces.

They must not independently:

- Store provider API keys.
- Bypass platform authorization.
- Access another user's data.
- Call unapproved external services.
- Execute unrestricted external actions.
- Circumvent rate limits or safety controls.

The Model and Tool Gateway is responsible for:

- Provider selection.
- Credential protection.
- Request validation.
- Usage and quota tracking.
- Rate limiting.
- Provider error handling.
- Logging and monitoring.
- Future provider replacement.

## 12. Asynchronous Execution

Long-running tasks should support asynchronous execution.

Proposed task states:

```ts
type EngineTaskStatus =
  | "queued"
  | "running"
  | "waiting_for_approval"
  | "completed"
  | "partially_completed"
  | "failed"
  | "cancelled"
  | "expired";
```

An asynchronous task should expose:

- Task ID.
- Current status.
- Creation timestamp.
- Last update timestamp.
- Progress information, where meaningful.
- Result reference when completed.
- Cancellation capability where safe and supported.

The platform must prevent duplicate execution of the same action when retries occur.

## 13. Streaming Contract

Engines that support streaming may emit structured events.

```ts
interface EngineStreamEvent {
  requestId: string;
  sequence: number;
  eventType:
    | "started"
    | "progress"
    | "content"
    | "warning"
    | "approval_required"
    | "completed"
    | "failed";

  timestamp: string;
  data?: Record<string, unknown>;
}
```

Streaming requirements:

- Events must be associated with the correct request.
- Sequence numbers should preserve event order.
- Partial content must be distinguishable from completed results.
- Sensitive internal reasoning must not be exposed.
- A final completion or failure event must clearly terminate the stream.

## 14. Context Management

The platform must keep these context categories separate:

1. Current request context.
2. Conversation history and summaries.
3. User-approved Personal Intelligence Profile.
4. Project and knowledge context.
5. Temporary task execution data.

Engines should receive only the context necessary for their assigned task.

Conversation history must not automatically become permanent personal memory.

The Personal Intelligence Profile must follow its separate consent, review, correction and deletion rules.

## 15. Engine Registration and Discovery

The Engine Registry should maintain:

- Engine ID and name.
- Version and contract version.
- Capabilities and supported tasks.
- Input and output types.
- Permission requirements.
- Availability status.
- Health status.
- Compatibility information.

The orchestrator should discover available engines through the registry instead of relying on hard-coded assumptions.

Only validated and authorized engines may be activated.

## 16. Versioning and Compatibility

Use semantic versioning for engine releases:

- MAJOR: Breaking contract changes.
- MINOR: Backward-compatible capabilities.
- PATCH: Backward-compatible fixes.

Every engine must declare its contract version.

The platform should support a controlled migration process for incompatible changes.

Older engine versions should not be removed until dependent components have been migrated and verified.

## 17. Testing Requirements

Every engine must pass the following tests before production activation:

- Request validation tests.
- Response schema tests.
- Permission enforcement tests.
- User data isolation tests.
- Privacy and context minimization tests.
- Error handling tests.
- Timeout and retry tests.
- Dependency failure tests.
- Duplicate execution protection tests.
- Evidence and provenance tests where applicable.
- Performance and resource usage tests.

Engines that perform external actions must also pass approval, authorization and action-verification tests.

## 18. Initial Implementation Strategy

Implementation should proceed incrementally.

### Phase 1 — Contract Foundation

- Define shared TypeScript interfaces.
- Create engine metadata schema.
- Create standard request and response validation.
- Create standard error handling.
- Create a basic Engine Registry.

### Phase 2 — First Working Engine

- Implement the General Intelligence Engine.
- Connect it to the orchestrator.
- Use the Model and Tool Gateway.
- Add request and response validation.
- Test permission enforcement.

### Phase 3 — Specialist Expansion

Introduce Research, Learning, Coding and Document Intelligence as separate modules.

### Phase 4 — Personal and Proactive Intelligence

Introduce Personal Intelligence, Goal Intelligence, News Intelligence and Productivity Intelligence with explicit consent and permission controls.

### Phase 5 — Advanced Capabilities

Introduce additional specialist engines, asynchronous workflows, streaming, automation and advanced orchestration.

All phases must remain compatible with the approved zero-budget starting constraint.

## 19. Cost and Resource Controls

The engine architecture must support:

- Configurable request limits.
- Model usage limits.
- Execution timeouts.
- File size restrictions.
- Rate limiting.
- Caching where appropriate.
- Usage monitoring.
- Provider quota monitoring.
- Free-tier-first implementation.

No paid provider, billing activation or paid infrastructure may be enabled without explicit user approval.

## 20. Acceptance Criteria

The specialist engine contract architecture is considered ready for implementation planning when:

- All engines share documented request and response envelopes.
- Metadata and registration requirements are defined.
- Permission propagation is documented.
- Errors have a consistent structure.
- Evidence and provenance are supported.
- Async execution and streaming are defined.
- Versioning and compatibility rules are established.
- Privacy and context boundaries are clear.
- Testing and activation requirements are documented.

## 21. Future Expansion

The contract system should allow COGNIX AI to integrate future capabilities such as:

- Additional AI model providers.
- Open-source and locally hosted models.
- Multimodal engines.
- Voice and real-time interaction.
- Advanced research systems.
- New specialist engines.
- External integrations.
- User-authorized agent workflows.

Future capabilities must use the same authorization, privacy and safety foundations.

---

**End of Document 05**

**COGNIX AI — One Platform. Multiple Intelligences. Infinite Possibilities.**
