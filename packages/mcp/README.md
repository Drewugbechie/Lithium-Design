# @lithium-design/mcp

A Model Context Protocol server for [Lithium Design](https://github.com/Drewugbechie/Lithium-Design). Coding agents can search the system and read exact component specs while they write code.

```bash
claude mcp add lithium -- npx -y @lithium-design/mcp
```

For Claude Desktop, Cursor and other clients:

```json
{
  "mcpServers": {
    "lithium": { "command": "npx", "args": ["-y", "@lithium-design/mcp"] }
  }
}
```

Tools: `search_components`, `get_component`, `list_components`, `get_tokens`, `get_guidelines`.
