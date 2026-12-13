**Latest scan summary (radpys.com.tr, Dec 13, 2026)**

The scan scores the site 38 out of 100, band critical. Technical health is 100, with 1 error and 1 warning, but the AI-facing checks fail. The scan found 26 issues.

| Category | Score | Note |
|---|---|---|
| Body copy | 0 | Hard gate: AI bots get an empty homepage |
| Crawl and render | 25 | Bots blocked, titles and links built in JavaScript |
| Intent match | 60 | |
| AI citability | 62 | |
| Internal linking | 80 | |
| Demand capture | Not measured | Connect Search Console |

Domain Rating by Ahrefs is 0.

**Top 3 fixes, in order**

1. **Make the homepage readable to AI bots.** GPTBot, ClaudeBot, PerplexityBot and CCBot get an empty page at the homepage. Serve the homepage text in the server HTML, not after JavaScript runs. Start by requesting the homepage with a GPTBot user agent and counting the words. Compare that with a browser. This is the critical issue and the reason the body copy score is 0. The details for this issue are locked on the free plan, so the exact cause (bot-specific response, JavaScript-only content or a CDN rule) is not in the scan yet.

2. **Stop robots.txt from blocking CCBot.** Open https://radpys.com.tr/robots.txt and look for a `User-agent: CCBot` group with `Disallow: /`. CCBot is Common Crawl's crawler, which feeds AI training datasets. Remove the block if you want the site in those datasets. If you want to block it, keep the rule and treat it as a deliberate choice. The details for this issue are also locked on the free plan.

3. **Redirect HTTP to HTTPS.** The scan found that http://radpys.com.tr/ does not redirect. Add a 301 from every http:// URL to its https:// address, at the host or CDN level. Test with `curl -I http://radpys.com.tr/` and confirm a 301 to https.

**Next in line:** the scan ranks a firewall or CDN block on GPTBot, ClaudeBot, PerplexityBot and CCBot fourth. The bots got 401, 403, 429 or 503 responses while Googlebot got 200. Check bot protection settings and confirm in CDN logs before you change rules. Fix 1 and this one may share a cause.

On the free plan, the scan gives the fix list, but the details on the top issues are locked. A paid plan unlocks them and opens pull request fixes. Connecting Search Console would also measure demand capture, which is not scored yet.