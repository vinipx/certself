---
id: tool-scoping
title: Tool scoping & tool_choice
sidebar_label: Tool scoping
---

# Tool scoping & tool_choice

## The principle: least privilege for tools

Every agent should have only the tools it needs for its current role. This is not just a best practice — it directly affects tool selection reliability.

**Why fewer tools = better selection:**
- With 4-5 tools, each tool description is distinct and salient
- With 18 tools, descriptions compete and Claude makes worse choices
- Out-of-role tools get misused (a synthesis agent with web search will sometimes search when it should synthesize)

## Task-scoped tool profiles

```python
# Exploration phase: read only
exploration_options = ClaudeAgentOptions(
    tools=["Read", "Glob", "Grep"],
    allowed_tools=["Read", "Glob", "Grep"],
    permission_mode="dontAsk"
)

# Development phase: add editing and the shell
development_options = ClaudeAgentOptions(
    tools=["Read", "Glob", "Grep", "Edit", "Write", "Bash"],
    permission_mode="acceptEdits"
)

# Deployment phase: connect the deployment server only now
deployment_options = ClaudeAgentOptions(
    tools=["Read", "Glob", "Grep"],
    mcp_servers={"deploy": deploy_server},
    allowed_tools=["mcp__deploy__run_tests", "mcp__deploy__deploy_staging"]
)
```

:::caution `allowed_tools` doesn't limit an agent
It only pre-approves the tools it lists. Others still exist, and Claude can still ask to use them. To take a tool away, leave it out of `tools`, add it to `disallowed_tools`, or don't connect its MCP server.
:::

## tool_choice configuration

```python
# Auto — Claude decides whether to use a tool (default)
{"tool_choice": {"type": "auto"}}

# Any — Claude must use at least one tool
{"tool_choice": {"type": "any"}}

# Forced — Claude must call this specific tool
{"tool_choice": {"type": "tool", "name": "extract_invoice_data"}}

# None — Claude can't call tools (not listed in the exam guide)
{"tool_choice": {"type": "none"}}
```

:::caution Not every model accepts this
The exam guide expects `any` and forced selection. Several newer models, such as Opus 5.6 and Sonnet 5.6, reject `any` and forced selection with a 400 error. There, use `auto` with strict tools, or structured outputs. See [define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools).
:::

**Use forced tool_choice for pipeline steps** where you know exactly which tool must run:

```python
# Extraction pipeline — always use the extraction tool
extraction_response = client.messages.create(
    model="claude-sonnet-4-6",
    tools=[extraction_tool],
    tool_choice={"type": "tool", "name": "extract_invoice_data"},
    messages=[{"role": "user", "content": invoice_text}]
)
```

## Subagent tool assignment example

```python
SUBAGENT_TOOLS = {
    "web_search_agent": [
        "search_web",           # primary function
        "fetch_page_content",   # needed for web work
    ],
    "doc_analysis_agent": [
        "read_pdf",             # primary function
        "extract_tables",       # document-specific
        "search_document_text", # document-specific
    ],
    "synthesis_agent": [
        "format_citations",     # synthesis-specific
        "check_consistency",    # synthesis-specific
        # NO web search — synthesis agents shouldn't search
    ],
    "coordinator": [
        "Task",                 # spawns subagents ("Agent" in current docs)
        "search_web",           # coordinator-level web check
    ]
}
```

## Tool definitions use context too

Every tool definition you send takes up context, even when Claude never uses the tool. With many tools, there are two ways to reduce that:

- **Connect less:** give each agent or phase only the tools it needs.
- **Load on demand:** with tool search, Claude finds a tool first and only then loads its full definition. In the API, add the tool search tool to the request and mark the other tools with `defer_loading: true`. Never defer the search tool itself, and keep the few tools that you always need loaded.

Prompt caching makes repeated definitions cheaper, but they still take up the same amount of context.

## Official documentation
- [Tool search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool)
- [Define tools: control tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- [Agent SDK — permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
