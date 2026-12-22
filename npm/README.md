# figma-agent-bridge-mcp

Let your AI assistant inspect Figma designs and create editable layers in the file you have open in Figma Desktop. No Figma API key and no hosted relay: an MCP server on your computer talks to a local companion, which pairs with a Figma development plugin.

## Use it

Needs Node 20 or newer and Figma Desktop on Windows or macOS.

1. Add the server to your client, for example Claude Code:

   ```bash
   claude mcp add figma-local -- npx -y figma-agent-bridge-mcp
   ```

2. In Figma Desktop, choose **Plugins → Development → Import plugin from manifest** and select `plugin/manifest.json`. It's inside this package (run `npm root -g` or look in the npx cache), or in the [repository](https://github.com/dhia-eddine-mahdaoui/figma-agent-bridge).
3. Run **Figma Agent Bridge (Local)**, choose **Pair this computer**, and approve the connection in your browser.
4. Ask your assistant to run `figma_status` and check that it reports the file and page you expect.

Pairing state is kept in `~/.figma-local-bridge/state`. Set `FIGMA_BRIDGE_DATA_DIR` to use another folder.

## Tools

`figma_status`, `figma_outline`, `figma_find`, `figma_inspect`, `figma_text`, `figma_tokens`, `figma_library`, `figma_schema`, `figma_edit`, `figma_asset` and `figma_export`. See the [usage guide](https://github.com/dhia-eddine-mahdaoui/figma-agent-bridge/blob/main/USAGE.md).

Claude Desktop users can install the `.mcpb` bundle from the [releases](https://github.com/dhia-eddine-mahdaoui/figma-agent-bridge/releases) instead.

## License

MIT
