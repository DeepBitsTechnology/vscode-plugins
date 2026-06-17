import * as vscode from 'vscode';

/**
 * The DrBinary (Deepbits) MCP server, exposed over the Streamable HTTP transport.
 *
 * The endpoint is OAuth-protected and fully compliant with the MCP authorization
 * spec (protected-resource metadata, dynamic client registration, and PKCE). We
 * therefore declare *only* the server URL: VS Code's built-in MCP client performs
 * the entire OAuth flow (discovery, registration, browser sign-in, token storage,
 * and refresh) on its own. This extension contains no authentication code.
 */
const SERVER_LABEL = 'DrBinary';
const SERVER_URL = 'https://mcp.deepbits.com/mcp';

/**
 * Must match the `id` declared under `contributes.mcpServerDefinitionProviders`
 * in package.json.
 */
const PROVIDER_ID = 'drbinary.mcpServer';

export function activate(context: vscode.ExtensionContext): void {
  // Tie the server's version to the extension version so that VS Code prompts to
  // refresh tools whenever a new release ships.
  const version = context.extension.packageJSON.version as string;

  const provider: vscode.McpServerDefinitionProvider = {
    provideMcpServerDefinitions() {
      return [
        new vscode.McpHttpServerDefinition(
          SERVER_LABEL,
          vscode.Uri.parse(SERVER_URL),
          {},
          version,
        ),
      ];
    },
    // No resolveMcpServerDefinition: authentication is handled natively by VS Code.
  };

  context.subscriptions.push(
    vscode.lm.registerMcpServerDefinitionProvider(PROVIDER_ID, provider),
  );
}

export function deactivate(): void {
  // Nothing to clean up; the registration is disposed via context.subscriptions.
}
