"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";
import {
  Activity,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers3,
  Pause,
  Play,
  Radio,
} from "lucide-react";
import {
  ARCHITECTURE_EDGES,
  ARCHITECTURE_LAYERS,
  ARCHITECTURE_NODES,
  ARCHITECTURE_WORKFLOWS,
  type ArchitectureNodeId,
  type ContractLanguage,
  type WorkflowId,
} from "../../lib/architecture";
import "./architecture-diagram.css";

// Anchors matched mathematically to the 4-column desktop grid
// (4 columns of 21.7% with 4.4% column-gap in a 1000 x 390 SVG coordinate space)
const NODE_ANCHORS: Record<
  ArchitectureNodeId,
  { leftX: number; rightX: number; centerY: number }
> = {
  "angular-client": { leftX: 0, rightX: 217, centerY: 195 },
  "api-gateway": { leftX: 261, rightX: 478, centerY: 195 },
  "payroll-service": { leftX: 522, rightX: 739, centerY: 60 },
  "commerce-service": { leftX: 522, rightX: 739, centerY: 195 },
  "ai-service": { leftX: 522, rightX: 739, centerY: 330 },
  "sql-efcore": { leftX: 783, rightX: 1000, centerY: 60 },
  "hangfire-worker": { leftX: 783, rightX: 1000, centerY: 195 },
  "ollama-runtime": { leftX: 783, rightX: 1000, centerY: 330 },
};

const KEYWORDS = new Set([
  "export",
  "const",
  "return",
  "public",
  "sealed",
  "class",
  "async",
  "await",
  "if",
  "else",
  "record",
  "throw",
  "new",
  "using",
  "var",
  "string",
  "false",
  "true",
  "null",
]);

const LANGUAGE_BADGE: Record<ContractLanguage, string> = {
  csharp: "C# / .NET 8",
  typescript: "TypeScript",
  json: "JSON",
};

function buildBezierPath(
  from: ArchitectureNodeId,
  to: ArchitectureNodeId,
): string {
  const start = NODE_ANCHORS[from];
  const end = NODE_ANCHORS[to];
  const x1 = start.rightX + 2;
  const y1 = start.centerY;
  const x2 = end.leftX - 4;
  const y2 = end.centerY;
  const midX = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
}

function highlightLine(line: string, lang: ContractLanguage): ReactNode[] {
  const tokenRegex =
    /(\/\/.*$)|(`[^`]*`|"(?:\\.|[^"\\])*")|(\b[A-Za-z_][A-Za-z0-9_]*\b)|(\b\d+\b)/g;

  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <Fragment key={key++}>{line.slice(lastIndex, match.index)}</Fragment>,
      );
    }

    const [full, comment, str, ident, num] = match;
    if (comment) {
      nodes.push(
        <span key={key++} className="arch-tok-comment">
          {comment}
        </span>,
      );
    } else if (str) {
      const rest = line.slice(tokenRegex.lastIndex);
      const isJsonKey = lang === "json" && /^\s*:/.test(rest);
      nodes.push(
        <span
          key={key++}
          className={isJsonKey ? "arch-tok-key" : "arch-tok-string"}
        >
          {str}
        </span>,
      );
    } else if (ident) {
      const nextChar = line[tokenRegex.lastIndex] ?? "";
      if (KEYWORDS.has(ident)) {
        nodes.push(
          <span key={key++} className="arch-tok-keyword">
            {ident}
          </span>,
        );
      } else if (/^[A-Z]/.test(ident)) {
        nodes.push(
          <span key={key++} className="arch-tok-type">
            {ident}
          </span>,
        );
      } else if (nextChar === "(") {
        nodes.push(
          <span key={key++} className="arch-tok-fn">
            {ident}
          </span>,
        );
      } else {
        nodes.push(<Fragment key={key++}>{ident}</Fragment>);
      }
    } else if (num) {
      nodes.push(
        <span key={key++} className="arch-tok-number">
          {num}
        </span>,
      );
    } else {
      nodes.push(<Fragment key={key++}>{full}</Fragment>);
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(<Fragment key={key++}>{line.slice(lastIndex)}</Fragment>);
  }

  return nodes.length > 0 ? nodes : [<Fragment key={0}>&nbsp;</Fragment>];
}

export function ArchitectureDiagram({ paused }: { paused: boolean }) {
  const [workflowId, setWorkflowId] = useState<WorkflowId>("payroll");
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [selectedNodeId, setSelectedNodeId] =
    useState<ArchitectureNodeId>("angular-client");
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const workflow =
    ARCHITECTURE_WORKFLOWS.find((w) => w.id === workflowId) ??
    ARCHITECTURE_WORKFLOWS[0];

  const activeStep = workflow.steps[stepIndex] ?? workflow.steps[0];
  const inspectedNode = ARCHITECTURE_NODES[selectedNodeId];
  const inspectedStep = workflow.steps.find(
    (step) => step.nodeId === selectedNodeId,
  );
  const isTracing = isPlaying && !paused;

  useEffect(() => {
    if (!isTracing) return;
    const timer = window.setTimeout(() => {
      const next = (stepIndex + 1) % workflow.steps.length;
      setStepIndex(next);
      setSelectedNodeId(workflow.steps[next].nodeId);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [isTracing, stepIndex, workflow]);

  const handleSelectWorkflow = (id: WorkflowId) => {
    const nextWf =
      ARCHITECTURE_WORKFLOWS.find((w) => w.id === id) ??
      ARCHITECTURE_WORKFLOWS[0];
    setWorkflowId(id);
    setStepIndex(0);
    setSelectedNodeId(nextWf.steps[0].nodeId);
    setIsPlaying(false);
  };

  const handleSelectNode = (nodeId: ArchitectureNodeId) => {
    setSelectedNodeId(nodeId);
    setIsPlaying(false);
    const matchingStepIdx = workflow.steps.findIndex(
      (step) => step.nodeId === nodeId,
    );
    if (matchingStepIdx !== -1) {
      setStepIndex(matchingStepIdx);
    }
  };

  const handleSelectStep = (index: number) => {
    setIsPlaying(false);
    setStepIndex(index);
    setSelectedNodeId(workflow.steps[index].nodeId);
  };

  const handleStep = (delta: number) => {
    setIsPlaying(false);
    const next =
      (stepIndex + delta + workflow.steps.length) % workflow.steps.length;
    setStepIndex(next);
    setSelectedNodeId(workflow.steps[next].nodeId);
  };

  const isEdgeActive = (from: ArchitectureNodeId, to: ArchitectureNodeId) =>
    workflow.activeEdges.some(([a, b]) => a === from && b === to);

  const isEdgeCurrentHop = (
    from: ArchitectureNodeId,
    to: ArchitectureNodeId,
  ) => isEdgeActive(from, to) && to === activeStep.nodeId;

  const isNodeInWorkflow = (id: ArchitectureNodeId) =>
    workflow.activeNodes.includes(id);

  const renderNodeCard = (nodeId: ArchitectureNodeId) => {
    const node = ARCHITECTURE_NODES[nodeId];
    const inFlow = isNodeInWorkflow(nodeId);
    const isSelected = selectedNodeId === nodeId;
    const isCurrentStep = activeStep.nodeId === nodeId;
    const stepNum = workflow.steps.findIndex((s) => s.nodeId === nodeId);

    const stateClass = isSelected
      ? "is-selected"
      : isCurrentStep
        ? "is-current"
        : inFlow
          ? "is-in-flow"
          : "is-dimmed";

    return (
      <button
        key={nodeId}
        type="button"
        onClick={() => handleSelectNode(nodeId)}
        aria-pressed={isSelected}
        className={`arch-node ${stateClass}`}
      >
        <div className="arch-node-top">
          <span
            className={`arch-node-badge ${stepNum !== -1 ? "is-step" : ""}`}
          >
            {stepNum !== -1 ? `Step 0${stepNum + 1}` : `Tier 0${node.tierIndex}`}
          </span>
          {isSelected ? (
            <span className="arch-node-status">
              <span className="arch-live-dot" aria-hidden="true" />
              Inspecting
            </span>
          ) : isCurrentStep ? (
            <span className="arch-node-status is-peach">Active</span>
          ) : null}
        </div>
        <div className="arch-node-body">
          <span className="arch-node-title">{node.title}</span>
          <span className="arch-node-sub">{node.shortSubtitle}</span>
        </div>
        <div className="arch-node-foot">
          <span>{node.protocol}</span>
        </div>
      </button>
    );
  };

  const codeLines = inspectedNode.contractCode.split("\n");

  return (
    <div className="arch-diagram" data-paused={paused ? "true" : "false"}>
      {/* Workflow Selector Row & Summary */}
      <div className="arch-toolbar">
        <div
          role="tablist"
          aria-label="Select architecture workflow"
          className="arch-tablist"
        >
          {ARCHITECTURE_WORKFLOWS.map((wf) => {
            const active = wf.id === workflow.id;
            return (
              <button
                key={wf.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectWorkflow(wf.id)}
                className={`arch-tab ${active ? "is-active" : ""}`}
              >
                <span className="arch-tab-dot" aria-hidden="true" />
                <span>{wf.label}</span>
              </button>
            );
          })}
        </div>
        <p className="arch-workflow-summary">{workflow.summary}</p>
      </div>

      {/* Main Dark Architectural Blueprint Frame */}
      <div className="arch-frame">
        {/* Trace Controls & Active Step Bar */}
        <div className="arch-trace-bar">
          <div className="arch-trace-copy">
            <div className="arch-trace-meta">
              <span className="arch-step-pill">
                Trace Step 0{stepIndex + 1} / 0{workflow.steps.length}
              </span>
              <span className="arch-trace-action">{activeStep.action}</span>
            </div>
            <p className="arch-trace-detail">{activeStep.detail}</p>
            <div
              className="arch-step-rail"
              role="group"
              aria-label="Workflow trace steps"
            >
              {workflow.steps.map((step, idx) => (
                <button
                  key={`${workflow.id}-${step.nodeId}`}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  aria-label={`Jump to step ${idx + 1}: ${step.action}`}
                  aria-current={idx === stepIndex ? "step" : undefined}
                  className={`arch-step-pip ${
                    idx === stepIndex
                      ? "is-active"
                      : idx < stepIndex
                        ? "is-visited"
                        : ""
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="arch-trace-controls">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous trace step"
              className="arch-icon-btn"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              disabled={paused}
              aria-pressed={isTracing}
              title={
                paused
                  ? "Site motion is paused — use step arrows or click nodes to inspect"
                  : isTracing
                    ? "Pause automated workflow trace"
                    : "Autoplay workflow trace"
              }
              className={`arch-play-btn ${isTracing ? "is-playing" : ""}`}
            >
              {isTracing ? (
                <>
                  <Pause size={14} aria-hidden="true" />
                  <span>Pause Trace</span>
                </>
              ) : (
                <>
                  <Play size={14} aria-hidden="true" />
                  <span>{paused ? "Motion Paused" : "Play Trace"}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next trace step"
              className="arch-icon-btn"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Desktop 4-Layer Architecture Board with SVG Directional Connectors */}
        <div className="arch-board-desktop">
          <div className="arch-layer-headers" aria-hidden="true">
            {ARCHITECTURE_LAYERS.map((layer) => (
              <div key={layer.index} className="arch-layer-head">
                <span className="arch-layer-code">{layer.code}</span>
                <span>{layer.shortLabel}</span>
              </div>
            ))}
          </div>

          <div className="arch-canvas">
            <svg
              viewBox="0 0 1000 390"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="arch-edges-svg"
            >
              <defs>
                <marker
                  id="arch-arrow-muted"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 2 L 8 5 L 1 8 z" className="arch-marker-muted" />
                </marker>
                <marker
                  id="arch-arrow-active"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 1 2 L 8 5 L 1 8 z"
                    className="arch-marker-active"
                  />
                </marker>
                <marker
                  id="arch-arrow-current"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 1 2 L 8 5 L 1 8 z"
                    className="arch-marker-current"
                  />
                </marker>
              </defs>

              {ARCHITECTURE_EDGES.filter(
                (edge) => !isEdgeActive(edge.from, edge.to),
              ).map((edge) => (
                <path
                  key={`${edge.from}-${edge.to}`}
                  d={buildBezierPath(edge.from, edge.to)}
                  fill="none"
                  strokeWidth="1.25"
                  strokeDasharray="4 5"
                  markerEnd="url(#arch-arrow-muted)"
                  className="arch-edge-muted"
                />
              ))}

              {ARCHITECTURE_EDGES.filter((edge) =>
                isEdgeActive(edge.from, edge.to),
              ).map((edge) => {
                const currentHop = isEdgeCurrentHop(edge.from, edge.to);
                return (
                  <g key={`${edge.from}-${edge.to}-active`}>
                    <path
                      d={buildBezierPath(edge.from, edge.to)}
                      fill="none"
                      strokeWidth={currentHop ? "2.4" : "1.9"}
                      markerEnd={
                        currentHop
                          ? "url(#arch-arrow-current)"
                          : "url(#arch-arrow-active)"
                      }
                      className={
                        currentHop ? "arch-edge-current" : "arch-edge-active"
                      }
                    />
                    {currentHop && !paused && (
                      <path
                        d={buildBezierPath(edge.from, edge.to)}
                        fill="none"
                        strokeWidth="2.4"
                        strokeDasharray="8 14"
                        className="arch-edge-flow"
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="arch-columns">
              <div className="arch-col arch-col-single">
                {renderNodeCard("angular-client")}
              </div>
              <div className="arch-col arch-col-single">
                {renderNodeCard("api-gateway")}
              </div>
              <div className="arch-col arch-col-triple">
                {renderNodeCard("payroll-service")}
                {renderNodeCard("commerce-service")}
                {renderNodeCard("ai-service")}
              </div>
              <div className="arch-col arch-col-triple">
                {renderNodeCard("sql-efcore")}
                {renderNodeCard("hangfire-worker")}
                {renderNodeCard("ollama-runtime")}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Stacked 4-Layer Architecture Board */}
        <div className="arch-board-mobile">
          {ARCHITECTURE_LAYERS.map((layer, layerIdx) => (
            <div key={layer.index} className="arch-mobile-tier">
              <div className="arch-layer-head">
                <span className="arch-layer-code">{layer.code}</span>
                <span>{layer.label.replace(/^\d+\.\s*/, "")}</span>
              </div>
              <div
                className={`arch-mobile-grid ${
                  layer.nodeIds.length > 1 ? "is-multi" : ""
                }`}
              >
                {layer.nodeIds.map((id) => renderNodeCard(id))}
              </div>
              {layerIdx < ARCHITECTURE_LAYERS.length - 1 && (
                <div className="arch-mobile-connector" aria-hidden="true">
                  <span className="arch-mobile-line" />
                  <ArrowDown size={13} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Synced Node Inspector & Interface Contract Panel */}
        <div className="arch-inspector">
          <div className="arch-inspector-info">
            <div className="arch-inspector-eyebrow">
              <span className="arch-inspector-tier">
                <Layers3 size={13} aria-hidden="true" />
                {inspectedNode.tier}
              </span>
              <span className="arch-inspector-role">{inspectedNode.role}</span>
            </div>

            <h3 className="arch-inspector-title">{inspectedNode.title}</h3>
            <p className="arch-inspector-desc">{inspectedNode.description}</p>

            <div className="arch-meta-chips">
              <span className="arch-meta-chip">
                <Radio size={12} aria-hidden="true" />
                <span>
                  {inspectedStep?.protocolNote ?? inspectedNode.protocol}
                </span>
              </span>
              <span className="arch-meta-chip is-peach">
                <Clock size={12} aria-hidden="true" />
                <span>
                  {inspectedStep?.latencyHint ?? inspectedNode.latency}
                </span>
              </span>
              <span className="arch-meta-chip">
                <Activity size={12} aria-hidden="true" />
                <span>{inspectedNode.stack}</span>
              </span>
            </div>

            <ul className="arch-responsibilities">
              {inspectedNode.responsibilities.map((item, idx) => (
                <li key={item}>
                  <span className="arch-resp-num">0{idx + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="arch-inspector-code">
            <div className="arch-code-window">
              <div className="arch-code-header">
                <div className="arch-code-title-wrap">
                  <span className="arch-code-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="arch-code-title">
                    {inspectedNode.contractTitle}
                  </span>
                </div>
                <span className="arch-code-lang">
                  {LANGUAGE_BADGE[inspectedNode.contractLanguage]}
                </span>
              </div>
              <div className="arch-code-scroll">
                <pre className="arch-code-pre">
                  <code>
                    {codeLines.map((line, index) => (
                      <span key={index} className="arch-code-line">
                        <span className="arch-line-num" aria-hidden="true">
                          {index + 1}
                        </span>
                        <span className="arch-line-content">
                          {highlightLine(line, inspectedNode.contractLanguage)}
                        </span>
                      </span>
                    ))}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
