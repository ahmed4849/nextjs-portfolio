export type WorkflowId = "payroll" | "rag" | "commerce";

export type ArchitectureLayerIndex = 1 | 2 | 3 | 4;

export type ArchitectureNodeId =
  | "angular-client"
  | "api-gateway"
  | "payroll-service"
  | "commerce-service"
  | "ai-service"
  | "sql-efcore"
  | "hangfire-worker"
  | "ollama-runtime";

export type ContractLanguage = "typescript" | "csharp" | "json";

export interface ArchitectureLayer {
  index: ArchitectureLayerIndex;
  code: string;
  label: string;
  shortLabel: string;
  nodeIds: ArchitectureNodeId[];
}

export interface ArchitectureNode {
  id: ArchitectureNodeId;
  tier: string;
  tierIndex: ArchitectureLayerIndex;
  role: string;
  title: string;
  shortSubtitle: string;
  protocol: string;
  latency: string;
  stack: string;
  description: string;
  responsibilities: string[];
  contractTitle: string;
  contractLanguage: ContractLanguage;
  contractCode: string;
}

export interface ArchitectureEdge {
  from: ArchitectureNodeId;
  to: ArchitectureNodeId;
  label: string;
}

export interface WorkflowTraceStep {
  nodeId: ArchitectureNodeId;
  action: string;
  detail: string;
  protocolNote: string;
  latencyHint: string;
}

export interface ArchitectureWorkflow {
  id: WorkflowId;
  label: string;
  shortLabel: string;
  summary: string;
  activeNodes: ArchitectureNodeId[];
  activeEdges: Array<[ArchitectureNodeId, ArchitectureNodeId]>;
  steps: WorkflowTraceStep[];
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    index: 1,
    code: "01",
    label: "01. Client Layer",
    shortLabel: "Client Layer",
    nodeIds: ["angular-client"],
  },
  {
    index: 2,
    code: "02",
    label: "02. API Gateway & Auth",
    shortLabel: "Gateway & Auth",
    nodeIds: ["api-gateway"],
  },
  {
    index: 3,
    code: "03",
    label: "03. .NET 8 Domain Services",
    shortLabel: ".NET 8 Services",
    nodeIds: ["payroll-service", "commerce-service", "ai-service"],
  },
  {
    index: 4,
    code: "04",
    label: "04. Data, Jobs & Local AI",
    shortLabel: "Data, Jobs & AI",
    nodeIds: ["sql-efcore", "hangfire-worker", "ollama-runtime"],
  },
];

export const ARCHITECTURE_EDGES: ArchitectureEdge[] = [
  { from: "angular-client", to: "api-gateway", label: "HTTPS / JWT Bearer" },
  { from: "api-gateway", to: "payroll-service", label: "MediatR / REST" },
  { from: "api-gateway", to: "commerce-service", label: "RBAC REST" },
  { from: "api-gateway", to: "ai-service", label: "Scoped Stream" },
  { from: "payroll-service", to: "sql-efcore", label: "EF Core LINQ" },
  { from: "payroll-service", to: "hangfire-worker", label: "Payslip Queue" },
  { from: "commerce-service", to: "sql-efcore", label: "Atomic TX" },
  { from: "commerce-service", to: "hangfire-worker", label: "Dispatch Job" },
  { from: "ai-service", to: "sql-efcore", label: "ACL & Audit" },
  { from: "ai-service", to: "ollama-runtime", label: "Local Prompt" },
];

export const ARCHITECTURE_NODES: Record<ArchitectureNodeId, ArchitectureNode> = {
  "angular-client": {
    id: "angular-client",
    tier: "Tier 01 · Client Application",
    tierIndex: 1,
    role: "SPA Workspace & RBAC UI",
    title: "Angular 19 Frontend",
    shortSubtitle: "Reactive Forms · *hasPermission · RxJS",
    protocol: "HTTPS / REST · JWT Bearer",
    latency: "~12ms client dispatch",
    stack: "Angular 19 · TypeScript · Tailwind CSS",
    description:
      "Modular Angular single-page workspace handling typed forms, role-guarded UI actions, and reactive state streams.",
    responsibilities: [
      "Enforces UI access rules using custom *hasPermission structural directives synced with JWT claims.",
      "Manages complex multi-step forms with Angular Reactive Forms and strongly typed TypeScript DTOs.",
      "Streams API responses and live filters through RxJS Observables and centralized HTTP interceptors.",
    ],
    contractTitle: "TypeScript · Angular HttpInterceptor & Directive",
    contractLanguage: "typescript",
    contractCode: `// Attaches JWT Bearer & mirrors backend RBAC claims
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthStore).accessToken();
  return next(token
    ? req.clone({ setHeaders: { Authorization: \`Bearer \${token}\` } })
    : req);
};`,
  },
  "api-gateway": {
    id: "api-gateway",
    tier: "Tier 02 · Edge & Security",
    tierIndex: 2,
    role: "Ingress Auth & Policy Routing",
    title: "ASP.NET Core Gateway & Filters",
    shortSubtitle: "JWT Auth · Action Filters · Swagger",
    protocol: "HTTP/2 · OpenAPI 3.0",
    latency: "~6ms filter pipeline",
    stack: ".NET 8 · ASP.NET Core · Custom Filters",
    description:
      "Central entry layer validating credentials, routing requests to domain microservices, and normalizing API envelopes.",
    responsibilities: [
      "Authenticates JWT tokens and API keys via reusable ASP.NET Core custom Action Filters.",
      "Applies global exception handling, request logging, and consistent JSON response wrapping.",
      "Publishes versioned Swagger/OpenAPI documentation for frontend and QA consumers.",
    ],
    contractTitle: "C# · ASP.NET Core Custom Permission Filter",
    contractLanguage: "csharp",
    contractCode: `public sealed class PermissionFilter(string policy) : IAsyncActionFilter
{
    public async Task OnActionExecutionAsync(
        ActionExecutingContext ctx, ActionExecutionDelegate next)
    {
        if (!ctx.HttpContext.User.HasClaim("perm", policy))
            ctx.Result = new ForbidResult();
        else await next();
    }
}`,
  },
  "payroll-service": {
    id: "payroll-service",
    tier: "Tier 03 · .NET 8 Microservice",
    tierIndex: 3,
    role: "CQRS Payroll & Shift Engine",
    title: "Payroll & Timesheet Service",
    shortSubtitle: "Clean Architecture · CQRS · MediatR",
    protocol: "MediatR Commands / Queries",
    latency: "~24ms command handler",
    stack: "C# · .NET 8 · MediatR · Clean Architecture",
    description:
      "Domain service isolating payroll rules, leave accruals, shift calculations, and timesheet approval workflows.",
    responsibilities: [
      "Separates write commands and read queries via CQRS/MediatR handlers for clear testability.",
      "Computes complex shift differentials, overtime thresholds, and leave overlaps deterministically.",
      "Enforces Draft -> Submitted -> Approved/Rejected state transitions on employee timesheets.",
    ],
    contractTitle: "C# · MediatR Command & Shift Handler",
    contractLanguage: "csharp",
    contractCode: `public sealed record ApproveTimesheetCommand(
    Guid TimesheetId, string ReviewerNote) : IRequest<TimesheetDto>;

// Handler validates state machine before committing via EF Core
if (sheet.Status != TimesheetStatus.Submitted)
    throw new DomainException("Only submitted entries can be approved.");`,
  },
  "commerce-service": {
    id: "commerce-service",
    tier: "Tier 03 · .NET 8 Microservice",
    tierIndex: 3,
    role: "Inventory & Transactional Checkout",
    title: "Catalog & Orders Service",
    shortSubtitle: "AutoMapper · RBAC · Order Tracking",
    protocol: "REST / Atomic Transactions",
    latency: "~31ms checkout tx",
    stack: "C# · .NET 8 · AutoMapper · EF Core",
    description:
      "Manages product inventory, role-gated admin mutations, shopping carts, and transactional checkout fulfillment.",
    responsibilities: [
      "Uses AutoMapper profiles to keep domain entities isolated from public request/response DTOs.",
      "Protects catalog writes under Admin role policies while keeping checkout scoped to Customer JWTs.",
      "Tracks multi-stage order status updates inside atomic EF Core database transactions.",
    ],
    contractTitle: "C# · Transactional Checkout Service",
    contractLanguage: "csharp",
    contractCode: `await using var tx = await _db.Database.BeginTransactionAsync(ct);
var order = _mapper.Map<Order>(checkoutCommand);
_db.Orders.Add(order);
await _db.SaveChangesAsync(ct);
await tx.CommitAsync(ct);`,
  },
  "ai-service": {
    id: "ai-service",
    tier: "Tier 03 · .NET 8 Microservice",
    tierIndex: 3,
    role: "Retrieval & Prompt Orchestration",
    title: "AI Retrieval & RAG Service",
    shortSubtitle: "Document Chunking · Context Grounding",
    protocol: "REST / Local HTTP Stream",
    latency: "~45ms top-k retrieval",
    stack: ".NET 8 · RAG Pipeline · Prompt Orchestration",
    description:
      "Orchestrates document search, embeds internal policy questions, and assembles grounded prompts for local inference.",
    responsibilities: [
      "Queries indexed HR, shift, and engineering policy chunks to retrieve top-k relevant context.",
      "Constructs grounded system prompts so answers cite internal rules instead of hallucinating.",
      "Applies tenant and role access filtering before passing retrieved snippets to the local model.",
    ],
    contractTitle: "C# · Grounded RAG Prompt Assembly",
    contractLanguage: "csharp",
    contractCode: `var chunks = await _retriever.SearchTopKAsync(req.Question, k: 4, ct);
var groundedPrompt = PromptBuilder.WithContext(chunks, req.Question);
return await _ollamaClient.GenerateAsync("llama3", groundedPrompt, ct);`,
  },
  "sql-efcore": {
    id: "sql-efcore",
    tier: "Tier 04 · Relational Persistence",
    tierIndex: 4,
    role: "Normalized Storage & Projections",
    title: "SQL Server & MySQL (EF Core)",
    shortSubtitle: "Code-First · Migrations · N+1 Tuned",
    protocol: "TDS / MySQL · EF Core LINQ",
    latency: "~9ms indexed query",
    stack: "EF Core · SQL Server · MySQL · SQLite",
    description:
      "Normalized relational storage with Code-First migrations, composite indexes, and N+1-free read projections.",
    responsibilities: [
      "Eliminates N+1 query loops by using explicit Select projections and AsNoTracking read paths.",
      "Maintains relational integrity across many-to-many Employee-Project and Order-Item schemas.",
      "Applies versioned EF Core migrations consistently across development and production databases.",
    ],
    contractTitle: "C# · N+1-Free EF Core Projection",
    contractLanguage: "csharp",
    contractCode: `var rows = await _db.Employees
    .AsNoTracking()
    .Select(e => new EmployeeAllocationDto(
        e.Id, e.FullName,
        e.ProjectLinks.Select(p => p.Project.Name).ToList()))
    .ToListAsync(ct);`,
  },
  "hangfire-worker": {
    id: "hangfire-worker",
    tier: "Tier 04 · Asynchronous Jobs",
    tierIndex: 4,
    role: "Durable Background Processing",
    title: "Hangfire Background Workers",
    shortSubtitle: "Scheduled Jobs · Retries · Dispatch",
    protocol: "Persistent Job Queue",
    latency: "Async · auto-retry",
    stack: "Hangfire · .NET 8 · SQL Job Storage",
    description:
      "Decouples heavy batch operations from HTTP request latency with reliable retries and recurring schedules.",
    responsibilities: [
      "Processes monthly payroll batch generation and payslip exports off the main API thread.",
      "Recalculates leave balances and dispatches order/approval notifications with automatic retries.",
      "Runs scheduled sync and cleanup tasks with full execution history visibility.",
    ],
    contractTitle: "C# · Hangfire Background Enqueue",
    contractLanguage: "csharp",
    contractCode: `_backgroundJobs.Enqueue<IPayslipWorker>(
    worker => worker.GenerateAndDispatchAsync(
        approvedPeriodId, CancellationToken.None));`,
  },
  "ollama-runtime": {
    id: "ollama-runtime",
    tier: "Tier 04 · Local AI Inference",
    tierIndex: 4,
    role: "Private On-Premise Model Host",
    title: "Local Ollama LLM Runtime",
    shortSubtitle: "On-Premise Models · Embeddings",
    protocol: "Localhost HTTP / JSON",
    latency: "~320ms local completion",
    stack: "Ollama · Local LLMs · Docker",
    description:
      "Self-hosted model runtime executing embeddings and chat completions entirely inside the private network.",
    responsibilities: [
      "Runs local LLM inference and vector embeddings with zero external cloud data exposure.",
      "Receives curated RAG context from the .NET 8 AI Retrieval Service to answer policy questions.",
      "Runs containerized alongside .NET services via Docker for repeatable deployment.",
    ],
    contractTitle: "JSON · Local Ollama Inference Payload",
    contractLanguage: "json",
    contractCode: `{
  "model": "llama3",
  "stream": false,
  "prompt": "Context: Night shifts 22:00-06:00 accrue 1.25x...\\nQ: Overtime rule?"
}`,
  },
};

export const ARCHITECTURE_WORKFLOWS: ArchitectureWorkflow[] = [
  {
    id: "payroll",
    label: "Payroll & Timesheet Flow",
    shortLabel: "Payroll Flow",
    summary:
      "Manager approves a submitted timesheet in Angular 19, triggering CQRS validation, N+1-tuned SQL persistence, and a Hangfire payslip job.",
    activeNodes: [
      "angular-client",
      "api-gateway",
      "payroll-service",
      "sql-efcore",
      "hangfire-worker",
    ],
    activeEdges: [
      ["angular-client", "api-gateway"],
      ["api-gateway", "payroll-service"],
      ["payroll-service", "sql-efcore"],
      ["payroll-service", "hangfire-worker"],
    ],
    steps: [
      {
        nodeId: "angular-client",
        action: "Angular submits approval action",
        detail:
          'Reactive form dispatches PATCH /api/v1/timesheets/{id}/status guarded by *hasPermission("Timesheet.Approve").',
        protocolNote: "PATCH /api/v1/timesheets/{id}/status",
        latencyHint: "~12ms",
      },
      {
        nodeId: "api-gateway",
        action: "JWT & Permission Filter verify role",
        detail:
          "ASP.NET Core gateway validates the Bearer token, checks Manager claims, and routes to the Payroll microservice.",
        protocolNote: "HTTP/2 · JWT Policy Check",
        latencyHint: "~6ms",
      },
      {
        nodeId: "payroll-service",
        action: "MediatR handler calculates shift rules",
        detail:
          "ApproveTimesheetHandler validates the state transition and calculates shift differentials and overtime.",
        protocolNote: "MediatR CQRS Command",
        latencyHint: "~24ms",
      },
      {
        nodeId: "sql-efcore",
        action: "EF Core commits relational update",
        detail:
          "Commits approved hours to SQL Server using tracked write units and indexed projections without N+1 queries.",
        protocolNote: "TDS · EF Core Write Unit",
        latencyHint: "~9ms",
      },
      {
        nodeId: "hangfire-worker",
        action: "Hangfire enqueues payslip dispatch",
        detail:
          "Background job asynchronously generates updated payroll summaries and triggers notification delivery.",
        protocolNote: "SQL Persistent Job Queue",
        latencyHint: "Async",
      },
    ],
  },
  {
    id: "rag",
    label: "Local LLM & RAG Query",
    shortLabel: "Local LLM & RAG",
    summary:
      "Employee asks an HR or engineering question in Angular; .NET 8 retrieves grounded policy chunks and queries a locally hosted Ollama LLM.",
    activeNodes: [
      "angular-client",
      "api-gateway",
      "ai-service",
      "sql-efcore",
      "ollama-runtime",
    ],
    activeEdges: [
      ["angular-client", "api-gateway"],
      ["api-gateway", "ai-service"],
      ["ai-service", "sql-efcore"],
      ["ai-service", "ollama-runtime"],
    ],
    steps: [
      {
        nodeId: "angular-client",
        action: "Angular chat module captures prompt",
        detail:
          "User submits a policy question through the Angular reactive chat input and subscribes to the response stream.",
        protocolNote: "POST /api/v1/rag/ask",
        latencyHint: "~10ms",
      },
      {
        nodeId: "api-gateway",
        action: "Gateway authorizes tenant scope",
        detail:
          "Validates JWT identity and forwards the scoped request to the .NET 8 AI Retrieval Service.",
        protocolNote: "HTTP/2 · Tenant Claim Guard",
        latencyHint: "~5ms",
      },
      {
        nodeId: "ai-service",
        action: "RAG service builds grounded context",
        detail:
          "Embeds the query and retrieves top-k matching company policy segments before assembling the prompt.",
        protocolNote: "Top-K Vector + Policy Builder",
        latencyHint: "~45ms",
      },
      {
        nodeId: "sql-efcore",
        action: "Metadata & permission check in SQL",
        detail:
          "Verifies document access permissions and logs structured conversation audit records in SQL Server.",
        protocolNote: "AsNoTracking ACL + Audit Log",
        latencyHint: "~8ms",
      },
      {
        nodeId: "ollama-runtime",
        action: "Local Ollama generates grounded answer",
        detail:
          "Self-hosted LLM synthesizes a concise answer on-premise with zero private data leaving the network.",
        protocolNote: "Localhost HTTP · llama3",
        latencyHint: "~320ms",
      },
    ],
  },
  {
    id: "commerce",
    label: "E-Commerce Order Pipeline",
    shortLabel: "Order Pipeline",
    summary:
      "Shopper submits cart checkout; .NET 8 maps DTOs with AutoMapper, persists an atomic SQL order, and hands fulfillment off to Hangfire.",
    activeNodes: [
      "angular-client",
      "api-gateway",
      "commerce-service",
      "sql-efcore",
      "hangfire-worker",
    ],
    activeEdges: [
      ["angular-client", "api-gateway"],
      ["api-gateway", "commerce-service"],
      ["commerce-service", "sql-efcore"],
      ["commerce-service", "hangfire-worker"],
    ],
    steps: [
      {
        nodeId: "angular-client",
        action: "Frontend dispatches checkout payload",
        detail:
          "Validates shipping and cart totals on the client and posts strongly typed checkout JSON.",
        protocolNote: "POST /api/v1/orders/checkout",
        latencyHint: "~14ms",
      },
      {
        nodeId: "api-gateway",
        action: "Action filters validate & wrap response",
        detail:
          "Verifies Customer JWT authorization and ensures standardized error/success envelopes.",
        protocolNote: "HTTP/2 · ModelState + Envelope",
        latencyHint: "~6ms",
      },
      {
        nodeId: "commerce-service",
        action: "AutoMapper & domain rules create order",
        detail:
          "Maps cart items to order entities, verifies product stock, and calculates line totals cleanly.",
        protocolNote: "AutoMapper · Stock Guard",
        latencyHint: "~21ms",
      },
      {
        nodeId: "sql-efcore",
        action: "Atomic EF Core transaction commits order",
        detail:
          "Writes Order, OrderItems, and stock decrements together in SQL Server / MySQL.",
        protocolNote: "BeginTransactionAsync · ACID",
        latencyHint: "~11ms",
      },
      {
        nodeId: "hangfire-worker",
        action: "Async confirmation & tracking job",
        detail:
          "Hangfire worker dispatches order receipt notifications and initializes tracking status.",
        protocolNote: "Background Receipt & Tracking",
        latencyHint: "Async",
      },
    ],
  },
];
