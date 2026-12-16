<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Portfolio architecture
- Keep the portfolio as a single scrolling index route with section anchors because the brief explicitly requires scrolling navigation.
- Store editable personal details, document URLs, and project URLs in the browser-safe portfolio module; unavailable originals remain null to prevent fabricated downloads and links.
- Contact uses a validated Gmail compose handoff in a new tab with a retry link, never a delivery claim; web compose avoids iframe mailto restrictions and requires the visitor to send in Gmail.
- Keep external profile and email links as direct new-tab anchors; provider or editor-preview restrictions cannot be bypassed by changing working links.
- Keep the TanStack Start runtime and deployment configuration; do not replace the platform framework for another hosting provider.
- Portrait selection uses session-only object URLs, not shared profile writes, so public visitors cannot permanently change the owner's photo.
- Document previews open in an in-page dialog and downloads fetch the original PDF blob directly because asset CDN CSP blocks Chrome's inline PDF viewer.
- Portfolio resume PDFs are rendered offline from verified portfolio data with scripts/generate-portfolio-resume.py and published as static assets; retain the uploaded original separately to preserve document authenticity.
- Keep education, skill groups and team-strength content in the browser-safe portfolio module so verified facts remain reusable and independently testable.
- Use a native progress element updated through a ref for scroll progress so scrolling does not rerender the full portfolio.
- Capture Tic Tac Toe project screenshots from the actual Tkinter game with the supplied player.png loaded, rather than synthesizing game UI or the owner's face.
