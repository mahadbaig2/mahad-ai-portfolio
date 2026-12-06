"""Build an allowlisted graph from a private n8n export."""
import argparse
import json
import math
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "apps/web/public/workflows/smvbasen.json"
ENTRIES = {
    "Newsletter": "Email Automation Form",
    "Social": "Content Generator Form",
    "Blog": "Blog Generator Form1",
}
TYPES = {
    "formTrigger": "Form trigger", "form": "Form", "if": "Conditional",
    "switch": "Switch", "set": "Fields", "supabase": "Supabase", "merge": "Merge",
    "agent": "AI agent", "lmChatOpenAi": "OpenAI model",
    "outputParserStructured": "Structured parser", "gmail": "Gmail",
    "openAi": "OpenAI", "httpRequest": "HTTP request", "cloudinary": "Cloudinary",
    "aggregate": "Aggregate", "convertToFile": "File conversion", "code": "Transform",
    "splitOut": "Split items",
}
KINDS = {"main", "ai_languageModel", "ai_outputParser"}
PRIVATE_LOOKING = re.compile(
    r"https?://|www\.|[\w.+-]+@[\w.-]+\.[a-z]{2,}|\bbearer\b|"
    r"api[ _-]?(?:key|token)|(?:sk|pk)[_-][\w-]{12,}|[0-9a-f]{24,}|authorization",
    re.I,
)
REVIEWED_ALIASES = {
    "Get Claus Images1": "Get founder imagery",
    "Send Revisded Draft - 1": "Send Revised Draft - 1",
}
REVIEWED_LABELS = {
    "Normalize Input",
    "Input Validation",
    "OpenAI Chat Model",
    "Load Brand Context",
    "Structured Output Parser",
    "OpenAI Chat Model1",
    "If",
    "OpenAI Chat Model2",
    "Structured Output Parser1",
    "OpenAI Chat Model3",
    "If1",
    "OpenAI Chat Model4",
    "Structured Output Parser2",
    "OpenAI Chat Model5",
    "Newsletter Draft Agent",
    "Revision Try 1",
    "Send Newsletter Draft",
    "Revision Try - 2",
    "Send Revised Draft - 2",
    "Send Manually",
    "If3",
    "OpenAI Chat Model6",
    "Structured Output Parser3",
    "OpenAI Chat Model7",
    "Revision Try - 3",
    "Merge",
    "Update Revision 1",
    "Merge1",
    "Merge2",
    "Merge3",
    "Email Approved",
    "Add Email Draft",
    "Error Response",
    "Email Approved3",
    "Email Approved4",
    "Update Revision 3",
    "Update Revision ",
    "Content Generator Form",
    "Email Automation Form",
    "Get many rows",
    "AI Agent",
    "OpenAI Chat Model8",
    "Structured Output Parser4",
    "OpenAI Chat Model9",
    "Load Brand Context1",
    "Personal Writing Style",
    "AI Agent1",
    "OpenAI Chat Model10",
    "Structured Output Parser5",
    "OpenAI Chat Model11",
    "Aggregate",
    "Copywriter AI Agent",
    "Copywriter Revision Agent",
    "Set Data",
    "Send Content for Approval",
    "Approval Result",
    "OpenAI Chat Model12",
    "Blog Brand Context",
    "Upload an asset from file data1",
    "Prompt: Personal Image1",
    "Upload an asset from file data2",
    "Linkedin Personal1",
    "Personal Post Caption1",
    "Create a row2",
    "Convert to File2",
    "Message a model2",
    "Edit Fields1",
    "Get All Images1",
    "Get Random Image1",
    "Normalize2",
    "Image Generation - Personal Post1",
    "If4",
    "Edit Fields3",
    "Linkedin Personal2",
    "Personal Post Caption2",
    "Create a row3",
    "Edit Fields2",
    "Normalize3",
    "Switch",
    "If5",
    "Create a row4",
    "Linkedin Company1",
    "Facebook Company1",
    "Company Post Caption1",
    "Normalize4",
    "Prompt: Company Image1",
    "Convert to File3",
    "Message a model3",
    "Upload to cloudinary1",
    "Image Generation - Company Post1",
    "Create a row5",
    "Linkedin Company2",
    "Facebook Company2",
    "Company Post Caption2",
    "Normalize5",
    "Wordpress Request",
    "Edit Fields4",
    "OpenAI Chat Model13",
    "Structured Output Parser6",
    "OpenAI Chat Model14",
    "Structured Output Parser7",
    "OpenAI Chat Model15",
    "Copywriter Revision Agent1",
    "Send Content for Approval1",
    "Approval Result1",
    "Wordpress Request2",
    "OpenAI Chat Model16",
    "Structured Output Parser8",
    "OpenAI Chat Model17",
    "Copywriter Revision Agent2",
    "Send Content for Approval2",
    "Approval Result2",
    "Wordpress Request3",
    "OpenAI Chat Model18",
    "Structured Output Parser9",
    "OpenAI Chat Model19",
    "Message a model4",
    "HTTP Request",
    "Blog Generator Form1",
    "Form",
    "Message a model5",
    "Split Out",
    "Aggregate1",
    "If6",
    "Embed Code Generation",
    "Refine response",
    "Set Values",
    "Create a row6",
    "Upload an asset from file data4",
    "Create a row8",
    "If8",
    "Send message and wait for response",
    "Update a row",
    "Message a model7",
    "Embed Code Generation2",
    "Wordpress Request5",
    "If13",
    "If11",
    "Create a row9",
    "Get Custom Form",
    "Prompt: Company Image2",
    "Image Generation - Company Post2",
    "Convert to File4",
    "Wordpress Request6",
    "If14",
    "Get Dropdown Option",
    "Aggregate2",
}


def require(condition, field):
    if not condition:
        raise ValueError(f"Invalid public graph field: {field}")


def validate(graph):
    require(set(graph) == {"nodes", "edges", "entries"}, "root")
    ids = set()
    for node in graph["nodes"]:
        i = node.get("id", "")
        require(set(node) == {"id", "label", "type", "x", "y"}, "node keys")
        require(re.fullmatch(r"n\d+", i) and i not in ids, "node ID")
        ids.add(i)
        for key in ("label", "type"):
            value = node[key]
            require(isinstance(value, str) and 0 < len(value) <= 72, f"{i}.{key}")
            require(not PRIVATE_LOOKING.search(value), f"{i}.{key}")
        require(node["type"] in TYPES.values() or node["type"] == "Workflow action", f"{i}.type")
        for key in ("x", "y"):
            require(type(node[key]) in (int, float) and math.isfinite(node[key]), f"{i}.{key}")
    for index, edge in enumerate(graph["edges"]):
        i = f"e{index}"
        require(set(edge) == {"id", "source", "target", "kind", "out", "in"}, f"{i}.keys")
        require(edge["id"] == i and edge["kind"] in KINDS, f"{i}.id or kind")
        require(edge["source"] in ids and edge["target"] in ids, f"{i}.endpoint")
        require(all(type(edge[k]) is int and edge[k] >= 0 for k in ("out", "in")), f"{i}.ports")
    require(set(graph["entries"]) == set(ENTRIES), "entries")
    by_id = {n["id"]: n for n in graph["nodes"]}
    for branch, entry in graph["entries"].items():
        require(entry in by_id and by_id[entry]["type"] == "Form trigger", f"entries.{branch}")


def convert(source):
    require(source.get("name") == "Newsletter Campaign Sender", "workflow identity")
    nodes, edges, ids = [], [], {}
    for index, raw in enumerate(source["nodes"]):
        i = f"n{index}"
        name = raw["name"]
        require(name not in ids, f"{i}.duplicate name")
        ids[name] = i
        kind = TYPES.get(raw["type"].rsplit(".", 1)[-1], "Workflow action")
        label = REVIEWED_ALIASES.get(name, name if name in REVIEWED_LABELS else f"{kind} {index + 1}")
        x, y = raw["position"]
        nodes.append({"id": i, "label": label, "type": kind, "x": x, "y": y})
    for source_name, groups in source["connections"].items():
        require(source_name in ids, "connection source")
        for group, ports in groups.items():
            require(group in KINDS, "connection kind")
            for output, connections in enumerate(ports):
                for entry in connections or []:
                    i = f"e{len(edges)}"
                    require(entry["node"] in ids and entry["type"] == group, f"{i}.target or kind")
                    edges.append({
                        "id": i, "source": ids[source_name], "target": ids[entry["node"]],
                        "kind": group, "out": output, "in": entry["index"],
                    })
    require(all(name in ids for name in ENTRIES.values()), "verified entry names")
    graph = {"nodes": nodes, "edges": edges, "entries": {key: ids[name] for key, name in ENTRIES.items()}}
    validate(graph)
    return graph


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("private_export", type=Path)
    args = parser.parse_args()
    if args.private_export.resolve().is_relative_to(ROOT):
        parser.error("Keep the private export outside the repository.")
    graph = convert(json.loads(args.private_export.read_text(encoding="utf-8")))
    serialized = json.dumps(graph, ensure_ascii=False, allow_nan=False, separators=(",", ":"))
    require(not PRIVATE_LOOKING.search(serialized), "serialized graph")
    OUTPUT.write_text(serialized + "\n", encoding="utf-8")
    print(f"Public graph: {len(graph['nodes'])} nodes, {len(graph['edges'])} edges.")
