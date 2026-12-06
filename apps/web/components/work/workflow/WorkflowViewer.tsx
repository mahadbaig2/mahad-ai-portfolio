"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Bot, Braces, FileInput, GitBranch, Globe, Maximize2, Merge, Minus, Plus, RotateCcw, Split, SquarePen, Workflow, X } from "lucide-react";
import { BRANCHES, branchNodes, NODE_HEIGHT, NODE_WIDTH, nodeNotes, typeNotes, type Branch, type WorkflowGraph, type WorkflowNode } from "./graph";

type Point = { x: number; y: number };
type Camera = Point & { zoom: number };
const toolbarButton = "inline-flex min-h-10 items-center justify-center gap-1.5 rounded border border-outline-variant px-2.5 text-sm font-semibold hover:bg-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
const clampZoom = (zoom: number) => Math.max(0.025, Math.min(1.8, zoom));
const midpoint = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

const nodeStyles = {
  "Form trigger": { icon: SquarePen, accent: "text-orange-700 dark:text-orange-300" },
  "Form": { icon: SquarePen, accent: "text-orange-700 dark:text-orange-300" },
  "Conditional": { icon: GitBranch, accent: "text-amber-700 dark:text-amber-300" },
  "Switch": { icon: Split, accent: "text-amber-700 dark:text-amber-300" },
  "Merge": { icon: Merge, accent: "text-sky-700 dark:text-sky-300" },
  "AI agent": { icon: Bot, accent: "text-violet-700 dark:text-violet-300" },
  "Structured parser": { icon: Braces, accent: "text-indigo-700 dark:text-indigo-300" },
  "HTTP request": { icon: Globe, accent: "text-[#4545ff] dark:text-[#a2a2ff]" },
  "File conversion": { icon: FileInput, accent: "text-blue-700 dark:text-blue-300" },
  "Fields": { icon: SquarePen, accent: "text-teal-700 dark:text-teal-300" },
  "Transform": { icon: Braces, accent: "text-teal-700 dark:text-teal-300" },
} as const;
const serviceLogos: Record<string, string> = {
  Supabase: "supabase.svg",
  Gmail: "gmail.png",
  "OpenAI model": "openai.svg",
  OpenAI: "openai.svg",
  Cloudinary: "cloudinary.svg",
};
const genericNodeStyle = { icon: Workflow, accent: "text-primary" };

function Canvas({ graph }: { graph: WorkflowGraph }) {
  const canvas = useRef<HTMLDivElement>(null);
  const expandButton = useRef<HTMLButtonElement>(null);
  const pointers = useRef(new Map<number, Point>());
  const moved = useRef(false);
  const initialized = useRef(false);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [camera, setCamera] = useState<Camera>(() => {
    const entry = graph.nodes.find((node) => node.id === graph.entries.Newsletter)!;
    return { x: entry.x + 155, y: entry.y, zoom: 0.75 };
  });
  const [selected, setSelected] = useState<string | null>(null);
  const [branch, setBranch] = useState<Branch | null>("Newsletter");
  const [expanded, setExpanded] = useState(false);
  const [search, setSearch] = useState("");
  const activeNode = graph.nodes.find((node) => node.id === selected);
  const byId = new Map(graph.nodes.map((node) => [node.id, node]));
  const adjacent = graph.edges.filter((edge) => edge.source === selected || edge.target === selected);
  const linkedIds = new Set(adjacent.flatMap((edge) => [edge.source, edge.target]));
  const branchIds = branch ? new Set(branchNodes(graph, branch).map((node) => node.id)) : null;
  const results = search.trim() ? graph.nodes.filter((node) => node.label.toLowerCase().includes(search.trim().toLowerCase())).slice(0, 6) : [];

  useEffect(() => {
    const element = canvas.current!;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
      if (!initialized.current && width > 0) {
        initialized.current = true;
        const start = graph.nodes.find((node) => node.id === graph.entries.Newsletter)!;
        const zoom = width < 480 ? 0.78 : 0.92;
        setCamera({ x: start.x + (width / 2 - 32) / zoom, y: start.y + NODE_HEIGHT / 2, zoom });
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [graph]);

  useEffect(() => {
    const element = canvas.current!;
    function wheel(event: WheelEvent) {
      if (!(event.ctrlKey || event.metaKey)) return;
      event.preventDefault();
      const bounds = element.getBoundingClientRect();
      const offset = { x: event.clientX - bounds.left - bounds.width / 2, y: event.clientY - bounds.top - bounds.height / 2 };
      setCamera((current) => {
        const zoom = clampZoom(current.zoom * Math.exp(-event.deltaY * 0.003));
        return { x: current.x + offset.x * (1 / current.zoom - 1 / zoom), y: current.y + offset.y * (1 / current.zoom - 1 / zoom), zoom };
      });
    }
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, []);

  function zoomBy(factor: number) {
    setCamera((current) => ({ ...current, zoom: clampZoom(current.zoom * factor) }));
  }

  function focusNode(node: WorkflowNode) {
    setSelected(node.id);
    setCamera({ x: node.x + NODE_WIDTH / 2, y: node.y + NODE_HEIGHT / 2, zoom: 0.9 });
  }

  function fit(next: Branch | null) {
    const nodes = next ? branchNodes(graph, next) : graph.nodes;
    const left = Math.min(...nodes.map((node) => node.x));
    const right = Math.max(...nodes.map((node) => node.x + NODE_WIDTH));
    const top = Math.min(...nodes.map((node) => node.y));
    const bottom = Math.max(...nodes.map((node) => node.y + NODE_HEIGHT));
    setBranch(next);
    setSelected(next ? graph.entries[next] : null);
    setCamera({
      x: (left + right) / 2, y: (top + bottom) / 2,
      zoom: clampZoom(Math.min((size.width - 36) / (right - left), (size.height - 36) / (bottom - top))),
    });
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;
    const current = { x: event.clientX, y: event.clientY };
    const other = Array.from(pointers.current).find(([id]) => id !== event.pointerId)?.[1];
    if (!moved.current && !other && Math.hypot(current.x - previous.x, current.y - previous.y) < 4) return;
    moved.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, current);
    const bounds = event.currentTarget.getBoundingClientRect();
    setCamera((view) => {
      if (!other) return { ...view, x: view.x - (current.x - previous.x) / view.zoom, y: view.y - (current.y - previous.y) / view.zoom };
      const oldMid = midpoint(previous, other);
      const newMid = midpoint(current, other);
      const oldDist = Math.max(1, Math.hypot(previous.x - other.x, previous.y - other.y));
      const zoom = clampZoom(view.zoom * Math.hypot(current.x - other.x, current.y - other.y) / oldDist);
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      return {
        x: view.x + (oldMid.x - centerX) / view.zoom - (newMid.x - centerX) / zoom,
        y: view.y + (oldMid.y - centerY) / view.zoom - (newMid.y - centerY) / zoom,
        zoom,
      };
    });
  }

  function closeExpanded() {
    setExpanded(false);
    expandButton.current?.focus();
  }

  const port = (node: WorkflowNode, index: number, ai: boolean, output: boolean) => ai
    ? { x: node.x + NODE_WIDTH * (output ? 0.5 : 0.35 + index * 0.22), y: node.y + (output ? 0 : NODE_HEIGHT) }
    : { x: node.x + (output ? NODE_WIDTH : 0), y: node.y + 25 + index * 11 };
  const aiInputPorts = new Map(graph.nodes.map((node) => [node.id, new Set<number>()]));
  const aiSources = new Set<string>();
  const inputPorts = new Map(graph.nodes.map((node) => [node.id, new Set<number>()]));
  const outputPorts = new Map(graph.nodes.map((node) => [node.id, new Set<number>()]));
  for (const edge of graph.edges) {
    if (edge.kind !== "main") {
      aiSources.add(edge.source);
      aiInputPorts.get(edge.target)?.add(edge.in + (edge.kind === "ai_outputParser" ? 1 : 0));
      continue;
    }
    inputPorts.get(edge.target)?.add(edge.in);
    outputPorts.get(edge.source)?.add(edge.out);
  }

  return (
    <div className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container-low text-on-surface"
      onKeyDown={(event) => { if (event.key === "Escape" && expanded) { event.preventDefault(); closeExpanded(); } }}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant p-2">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Workflow branches">
          {BRANCHES.map((name) => (
            <button key={name} type="button" aria-pressed={branch === name} className={`${toolbarButton} aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-on-primary`} onClick={() => fit(name)}>{name}</button>
          ))}
          <button type="button" aria-pressed={!branch} className={`${toolbarButton} aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-on-primary`} onClick={() => fit(null)}>View all</button>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Canvas controls">
          <button type="button" aria-label="Zoom out" className={toolbarButton} onClick={() => zoomBy(1 / 1.25)}><Minus size={16} /></button>
          <button type="button" aria-label="Zoom in" className={toolbarButton} onClick={() => zoomBy(1.25)}><Plus size={16} /></button>
          <button type="button" aria-label="Fit view" className={toolbarButton} onClick={() => fit(branch)}><RotateCcw size={15} /></button>
          <button ref={expandButton} type="button" className={toolbarButton} aria-expanded={expanded} onClick={() => expanded ? closeExpanded() : setExpanded(true)}>
            <Maximize2 size={15} aria-hidden />{expanded ? "Collapse canvas" : "Expand canvas"}
          </button>
        </div>
      </div>
      <div className="relative border-b border-outline-variant p-2">
        <input aria-label="Find a workflow node" placeholder="Find a node…" value={search} onChange={(event) => setSearch(event.target.value)}
          className="w-full rounded border border-outline-variant bg-surface px-2.5 py-1.5 text-sm sm:max-w-xs" />
        {search.trim() && (
          <div className="absolute left-2 right-2 top-full z-10 rounded border border-outline-variant bg-surface p-1 shadow-md sm:right-auto sm:w-72">
            {results.length ? results.map((node) => (
              <button key={node.id} type="button" className="block w-full rounded px-2 py-2 text-left text-sm hover:bg-surface-container-high focus-visible:outline"
                onClick={() => { focusNode(node); setSearch(""); canvas.current?.focus(); }}>{node.label}</button>
            )) : <p className="p-2 text-sm">No matching nodes</p>}
          </div>
        )}
      </div>
      <div ref={canvas} tabIndex={0} role="region" aria-label="Workflow canvas. Use arrow keys to pan and plus or minus to zoom."
        className={`relative cursor-grab touch-none overflow-hidden bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] active:cursor-grabbing ${expanded ? "h-[75vh]" : "h-[25rem] sm:h-[30rem]"}`}
        style={{ backgroundImage: "radial-gradient(color-mix(in srgb, currentColor 24%, transparent) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          if (!pointers.current.size) moved.current = false;
          pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
        }}
        onPointerMove={drag}
        onPointerUp={(event) => pointers.current.delete(event.pointerId)}
        onPointerCancel={(event) => pointers.current.delete(event.pointerId)}
        onPointerLeave={(event) => { if (!event.currentTarget.hasPointerCapture(event.pointerId)) pointers.current.delete(event.pointerId); }}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          const shifts: Record<string, Point> = { ArrowLeft: { x: -70, y: 0 }, ArrowRight: { x: 70, y: 0 }, ArrowUp: { x: 0, y: -70 }, ArrowDown: { x: 0, y: 70 } };
          if (event.key === "+" || event.key === "-") { event.preventDefault(); zoomBy(event.key === "+" ? 1.25 : 0.8); }
          const shift = shifts[event.key];
          if (shift) { event.preventDefault(); setCamera((view) => ({ ...view, x: view.x + shift.x / view.zoom, y: view.y + shift.y / view.zoom })); }
        }}>
        <svg className="absolute inset-0 h-full w-full select-none" aria-label="Saved n8n workflow graph">
          <g transform={`translate(${size.width / 2},${size.height / 2}) scale(${camera.zoom}) translate(${-camera.x},${-camera.y})`}>
            {graph.edges.map((edge) => {
              const ai = edge.kind !== "main";
              const a = port(byId.get(edge.source)!, edge.out, ai, true);
              const b = port(byId.get(edge.target)!, edge.in + (edge.kind === "ai_outputParser" ? 1 : 0), ai, false);
              const bend = Math.max(25, Math.abs(ai ? b.y - a.y : b.x - a.x) * 0.4);
              const controls = ai ? `${a.x} ${a.y - bend}, ${b.x} ${b.y + bend}` : `${a.x + bend} ${a.y}, ${b.x - bend} ${b.y}`;
              const connected = edge.source === selected || edge.target === selected;
              return <path key={edge.id} data-edge-kind={edge.kind} d={`M ${a.x} ${a.y} C ${controls}, ${b.x} ${b.y}`}
                className={connected ? "stroke-primary" : ai ? "stroke-tertiary-container" : "stroke-outline"}
                strokeWidth={connected ? 2.3 : 1.25} vectorEffect="non-scaling-stroke"
                strokeDasharray={ai ? "5 4" : undefined} fill="none"
                opacity={branchIds && !branchIds.has(edge.source) && !connected ? 0.32 : 1} />;
            })}
            {graph.nodes.map((node) => {
              const active = selected === node.id;
              const trigger = node.type === "Form trigger";
              const { icon: Icon, accent } = nodeStyles[node.type as keyof typeof nodeStyles] ?? genericNodeStyle;
              const logo = serviceLogos[node.type];
              const support = node.type === "OpenAI model" || node.type === "Structured parser";
              const readable = camera.zoom >= 0.38;
              const lines = node.label.match(/.{1,17}(?:\s|$)|.{1,17}/g) ?? [node.label];
              return (
                <g key={node.id} data-node-id={node.id} role="button" aria-label={node.label} aria-pressed={active}
                  tabIndex={active || (node.id === graph.entries.Newsletter && !selected && branch === "Newsletter" && camera.zoom > 0.38) ? 0 : -1}
                  transform={`translate(${node.x} ${node.y})`}
                  opacity={branchIds && !branchIds.has(node.id) && !linkedIds.has(node.id) ? 0.38 : 1}
                  className="group/node cursor-pointer outline-none focus-visible:[&>rect]:stroke-[3]"
                  onClick={() => { if (!moved.current) setSelected(node.id); }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); focusNode(node); }
                  }}>
                  <title>{node.label}</title>
                  <rect width={NODE_WIDTH} height={NODE_HEIGHT} rx={support ? 23 : 9}
                    className={active ? "fill-secondary-container stroke-primary" : trigger ? "fill-surface stroke-orange-600" : linkedIds.has(node.id) ? "fill-surface stroke-primary" : "fill-surface stroke-outline group-hover/node:stroke-primary"} strokeWidth={active ? 3 : 1.6} />
                  {logo ? (
                    <image href={`/workflows/logos/${logo}`} x={NODE_WIDTH / 2 - 12} y={readable ? 8 : 21}
                      width={24} height={24} className={logo === "openai.svg" ? "dark:invert" : undefined} aria-hidden />
                  ) : (
                    <Icon x={NODE_WIDTH / 2 - 12} y={readable ? 8 : 21} width={24} height={24} className={accent} aria-hidden />
                  )}
                  {readable && <text x={NODE_WIDTH / 2} y={lines.length > 1 ? 44 : 51} textAnchor="middle" fontSize="11" fontWeight="600" className="fill-on-surface">
                    {lines.slice(0, 2).map((line, index) => (
                      <tspan key={index} x={NODE_WIDTH / 2} dy={index ? 13 : 0}>{line.trim()}{index === 1 && lines.length > 2 ? "…" : ""}</tspan>
                    ))}
                  </text>}
                  {[...(inputPorts.get(node.id) ?? [])].map((n) => <circle key={n} cx={0} cy={25 + n * 11} r={3.2} className="fill-surface stroke-outline" />)}
                  {[...(outputPorts.get(node.id) ?? [])].map((n) => <circle key={n} cx={NODE_WIDTH} cy={25 + n * 11} r={3.2} className="fill-surface stroke-outline" />)}
                  {[...(aiInputPorts.get(node.id) ?? [])].map((n) => (
                    <rect key={n} x={NODE_WIDTH * (0.35 + n * 0.22) - 3.5} y={NODE_HEIGHT - 3.5}
                      width={7} height={7} className="fill-surface stroke-tertiary-container" />
                  ))}
                  {aiSources.has(node.id) && <rect x={NODE_WIDTH / 2 - 3.5} y={-3.5} width={7} height={7} className="fill-surface stroke-tertiary-container" />}
                </g>
              );
            })}
          </g>
        </svg>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant px-3 py-2 text-xs text-on-surface-variant">
        <span>{graph.nodes.length} nodes · {graph.edges.length} connections</span>
        <span>Solid: workflow · Dashed: AI support · {Math.round(camera.zoom * 100)}%</span>
      </div>
      {activeNode && (
        <aside aria-label="Node details" className="border-t border-outline-variant bg-surface p-4">
          <div className="flex items-start justify-between gap-3">
            <div aria-live="polite">
              <p className="text-xs font-semibold text-on-surface-variant">{activeNode.type}</p>
              <p className="font-headline text-lg font-bold text-primary">{activeNode.label}</p>
              <p className="mt-1 text-sm">{nodeNotes[activeNode.label] ?? typeNotes[activeNode.type] ?? "An intermediate action in the saved workflow."}</p>
            </div>
            <button type="button" aria-label="Close node details" className={toolbarButton} onClick={() => { setSelected(null); canvas.current?.focus(); }}><X size={16} /></button>
          </div>
          <ul className="mt-3 flex flex-wrap gap-2 text-xs">
            {adjacent.map((edge) => {
              const outgoing = edge.source === selected;
              const node = byId.get(outgoing ? edge.target : edge.source)!;
              const relation = edge.kind === "ai_languageModel" ? "Model" : edge.kind === "ai_outputParser" ? "Parser" : outgoing ? `Output ${edge.out + 1}` : `Input ${edge.in + 1}`;
              return <li key={edge.id}><button type="button" className="rounded border border-outline-variant px-2 py-1.5 hover:bg-surface-container focus-visible:outline" onClick={() => { focusNode(node); canvas.current?.focus(); }}>
                {relation} · {node.label}
              </button></li>;
            })}
          </ul>
        </aside>
      )}
    </div>
  );
}

export function WorkflowViewer() {
  const [graph, setGraph] = useState<WorkflowGraph | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/workflows/smvbasen.json", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Workflow graph unavailable");
        return response.json() as Promise<WorkflowGraph>;
      })
      .then(setGraph)
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [attempt]);

  return graph ? <Canvas graph={graph} /> : (
    <div className="grid h-[30rem] place-content-center rounded-lg border border-outline-variant bg-surface-container-low p-4 text-center" role="status">
      {failed ? <><p>The workflow graph could not be loaded.</p><button type="button" className={toolbarButton} onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Retry</button></> : "Loading workflow…"}
    </div>
  );
}
