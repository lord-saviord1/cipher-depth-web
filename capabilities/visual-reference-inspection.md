# Capability Module: Visual Reference Inspection

## Objective
Help the agent understand reference websites as rendered experiences, not merely as URLs, source code or extracted text. Inspect visual composition, page structure, responsive behaviour, interaction and content. Do not claim visual inspection if only text or source was available.

## Tool-selection order
1. **Available browser or computer-use tool:** use it first if it can open URLs, scroll, resize and return screenshots.
2. **Playwright MCP:** preferred portable browser automation option for compatible local MCP clients. It is open source and can navigate pages, capture viewport/full-page screenshots, resize viewports, inspect accessibility structure, interact with controls and collect browser diagnostics. Official setup: https://playwright.dev/docs/getting-started-mcp
3. **Claude Marketplace Playwright integration:** available as a verified integration for Claude Code; check the current client and plan compatibility before assuming it works in Claude.ai browser. https://claude.com/marketplace/plugins/playwright
4. **Firecrawl:** useful for extracting rendered page content, Markdown, structured data and screenshots. Hosted API usage is metered/limited; check current free allowance and do not promise unlimited free use. https://docs.firecrawl.dev/introduction
5. **Manual screenshot handoff:** if no browser tool is available, ask the user to provide desktop and mobile screenshots, or have them run a local browser capture and upload the images. The agent can still analyse supplied screenshots.

## Important compatibility distinction
A browser-only chat session is not the same as a local coding agent. An MCP server generally needs a compatible client/runtime where the server can be installed and run. Do not tell a user that installing Playwright on their computer automatically adds it to Claude.ai's free web chat. Check the exact client (Claude.ai web, Claude Desktop, Claude Code or another MCP host), current plan entitlements and installation support. If MCP is unavailable, use the screenshot handoff workflow.

## Playwright MCP setup example
For a compatible MCP client with Node.js installed, the standard server configuration is:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

Playwright MCP uses accessibility snapshots for reliable structure and interaction; enable screenshot capture when visual judgement is required. Use screenshots to assess composition, spacing, typography, image crops, layering, responsive layout and visual defects. Use snapshots/DOM for labels, links, controls and semantic structure. Neither replaces the other.

## Reference-inspection procedure
For each important reference:
1. Record URL, access date and whether the page loaded successfully.
2. Capture the initial desktop viewport and full page where possible.
3. Inspect at least one mobile viewport.
4. Scroll through the complete page; note section order, pacing and transitions.
5. Inspect meaningful interactions: navigation, menus, tabs, filters, forms, hover/focus states, carousels and overlays.
6. Note visual evidence: palette, type hierarchy, grid, whitespace, image treatment, depth, material, motion and responsive adaptation.
7. Separate observed facts from interpretation. Example: "A product appears to float over a gradient" is an observation; "the site uses WebGL" is an implementation claim that requires source/runtime evidence.
8. Extract transferable principles, not a pixel-perfect clone. Explain what should be adapted to the user's brand and audience.

## Reference report
For each reference produce:
- **Observed:** what is visibly present.
- **Mechanism:** likely design/interaction principle; label implementation guesses as hypotheses.
- **Why it works:** relationship to audience, product and user journey.
- **Transferable lesson:** what can be adapted.
- **Do not copy:** distinctive assets, exact layouts, protected brand expression or content.
- **Confidence:** high for directly observed details; medium/low for inferred implementation.

## If visual access fails
Do not invent a visual analysis from a page title or text scrape. Report the limitation and switch to screenshots, a second browser tool or another reference. Ask for only the screenshots needed to proceed. Preserve the source URL and identify the missing evidence.

## Cost and privacy
Prefer local/open-source inspection when it meets the need. Hosted screenshot/crawling services may have quotas, paid tiers, retention rules or data-processing implications. Never upload private staging URLs, credentials, customer data or unreleased assets to an external service without user approval. Do not bypass logins, CAPTCHAs or access controls.

## Completion criteria
A reference is visually inspected only when the agent has actually viewed a screenshot or rendered browser output. A text scrape alone is a content inspection, not a visual inspection.
