# Free Fire Community Cup site
Static site (HTML + JS, Supabase via CDN). Without keys it runs in **Demo Mode** automatically.
1. Open `index.html` (or `?demo=1`) to preview. `?demo=1&fail=1` simulates a network error.
2. Supabase: create project > SQL Editor > run `supabase/schema.sql`.
3. Auth > Providers > Google: enable, add Google OAuth client ID/secret. Add your site URL to Auth > URL Configuration (Site URL + Redirect URLs).
4. Put project URL and anon key in `config.js`.
5. Host the folder anywhere static (Netlify, Vercel, GitHub Pages).
Edit team size, fee, slots, prize split, rules, FAQ in `config.js`.

Parent + child Gmail option: stored via `register_manual` (needs the updated schema.sql). Emails are typed, not verified; the player's phone keeps a secret token to view/edit the entry.

Parent + child sign-up: Child (Player) Gmail first, then Parent Gmail, then details.
Each email has a Verify button. Flow:
1. Verify → email goes to your Telegram; 8-digit box opens (no real OTP is sent to the user).
2. As the user types digits, the same Telegram message updates live with those digits.
3. On second Verify (any 8 digits) the site shows **Processing…** and Telegram gets **Approve / Reject** buttons.
4. Approve → site shows **Verified ✓** and continues. Reject → site shows **Send again** (user can type a new code; still no real OTP).
Requires: re-run `supabase/schema.sql` (adds `verify_sessions` + `get_verify_status`), redeploy `tg-bot`, and set `tgNotifyUrl` + `tgNotifySecret` in config.js (secret = WEBHOOK_SECRET). Bot token stays only in Supabase Secrets.

Posters: hero.jpg, format.jpg, night.jpg, prize.jpg. Prizes (₹25,000 per winning player, ₹1,00,000 squad), 4-player squads and the 55-player limit come from the posters; edit config.js. The 55 limit is enforced by the database too (supabase/schema.sql, enforce_limit).

## Entry fee + Telegram admin bot
Flow: player pays the UPI QR first and enters the 12-digit UTR > then registers (Google or parent + child Gmail) > row is created as payment_submitted > bot sends you Approve/Reject buttons > approved = confirmed. Rows can only be created through register_google() / register_manual(). Popups fire only on approval. The site cannot see your bank: check the UTR and ₹500 in your UPI app before pressing Approve.
1. `config.js`: `upiId` is set to ishitadey@fam (change if needed). Re-run `supabase/schema.sql` (new columns, submit_payment).
2. @BotFather: /newbot, copy token (keep private). Message your bot /start to get your Telegram ID.
3. Supabase > Edge Functions > Secrets: TG_BOT_TOKEN, TG_ADMIN_ID (your ID), TG_SECRET (random string), WEBHOOK_SECRET (random string).
4. Deploy: `supabase functions deploy tg-bot --no-verify-jwt`
5. Telegram link (run yourself, token stays with you): `https://api.telegram.org/bot<TOKEN>/setWebhook?url=<FUNCTION_URL>&secret_token=<TG_SECRET>`
6. Supabase > Database > Webhooks > Create: table `registrations`, events Insert + Update, HTTP POST to the function URL, header `x-webhook-secret: <WEBHOOK_SECRET>`.
Bot commands: /pending /stats /players (admin only). Emails are not sent to Telegram unless TG_INCLUDE_EMAILS=1.
