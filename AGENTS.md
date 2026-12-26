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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Store facts (name, WhatsApp number, delivery fee, hours) live only in `src/lib/store-config.ts` and the menu only in `src/lib/menu.ts` — one place to edit, no copies in components.
- Money is integer cents everywhere; format only at display with `formatBRL` — avoids float rounding in totals.
- Order rules (totals, validation, WhatsApp message) are pure functions in `src/lib/cart.ts`, tested in `src/test/cart.test.ts` — components only call them.
- Orders live in the Lovable Cloud `orders` table and are written only by `createOrder` in `src/lib/orders.functions.ts`, which re-prices items from the menu — the browser has no write access, so totals cannot be forged.
- The owner panel sits under `src/routes/_authenticated/`; access is the `admin` role in `user_roles`, granted to the first account that signs in via `claim_first_admin()` — no hardcoded owner email.
