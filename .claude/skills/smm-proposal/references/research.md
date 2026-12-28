# Prospect Research & Audit

The goal is to find **3 specific, evidenced opportunities** that prove you looked closely. Generic "post more consistently" findings lose deals.

## Tool map (status checked 2026-12-05; re-check if a call fails)
| Need | Tool | Status / notes |
|---|---|---|
| IG profile, followers, bio | `mcp__vidIQ__vidiq_ig_profile` (5 cr) | Account had **0 credits**. Ask the user to top up at app.vidiq.com/upgrade, or use the fallback |
| IG reels, views, likes, comments | `vidiq_ig_profile_reels` (5 cr) | Same |
| TikTok profile and videos | `vidiq_tiktok_profile`, `vidiq_tiktok_profile_videos` | Same |
| Viral and outlier content in the niche | `vidiq_instagram_tiktok_outlier_search` | Same. Great for "content ideas" slides |
| YouTube channel | `vidiq_channel_stats`, `vidiq_youtube_channel_audit` | Same |
| Watch and critique a reel's hook | `vidiq_watch_shortform_content`, Video Hook Check MCP | Hook Check reads YouTube or direct links only, not IG/TikTok URLs |
| Website traffic, keywords, DA | `mcp__Ubersuggest__domain_overview`, `domain_top_pages`, `competitors` | Works (free tier, daily limits) |
| Domain rating | `mcp__Ahrefs__public-domain-rating-free` | Works free. Other Ahrefs endpoints need a paid plan |
| Search demand for topics | `Ubersuggest keyword_overview` / `keyword_suggestions` | Use for content-pillar validation |
| Trends, news, competitors, Meta Ad Library | WebSearch, plus the web-fetch agent for public pages | Meta Ad Library: facebook.com/ads/library (may block fetches; then ask the user for a screenshot) |
| Semrush | Needs OAuth in claude.ai connector settings | Unavailable until the user authorises it |

**Fallback when social APIs are unavailable:** ask the user for screenshots or numbers (followers, last 12 posts' likes, comments and views), or use the web-fetch agent on public profile pages. Mark the data source and date in the audit table. Never estimate a number and present it as fact.

## Audit checklist (per platform)
- Profile: handle consistency, bio clarity (who, what, CTA), link-in-bio, highlights, pinned posts
- Output: posts per week (last 30 days), format mix (reel, carousel, static, story), consistency gaps
- Performance: average views per reel, ER, top 3 and bottom 3 posts and *why*
- Content: pillars visible? hooks in the first 1–2 s? captions with CTA? captions/subtitles? faces? trends?
- Community: reply rate and speed to comments, UGC, collaborations
- Paid: active ads in Meta Ad Library? creative variety?
- Conversion: UTM links, landing page quality, offer clarity

## Competitor benchmark
Choose 2–3 competitors (the user's picks, Ubersuggest `competitors`, or search). Same metrics, in one table. Find the **gap**: what competitors do that works and the client doesn't, and what nobody is doing (the white space).

## Formulas (state the formula in the proposal footnote)
- ER by followers = (likes + comments + saves + shares) ÷ followers × 100, averaged over the last 12 posts
- ER by views (Reels/TikTok) = interactions ÷ views × 100
- Posting frequency = posts in the last 30 days ÷ 4.3
- Follower growth % = (end − start) ÷ start × 100

## Directional benchmarks (2026; vendors use different formulas, so cite the one you use)
- Instagram: about 2.8% median ER by followers (Vista Social); Reels median about 4.3% (Buffer)
- TikTok: about 3.4% ER by views overall (Dash Social, H1 2026); about 4.9% median (Buffer)
- LinkedIn: about 5.8% median ER (Vista Social)
- Facebook: about 0.7% (Vista Social)
Sources: buffer.com/resources/social-media-benchmarks, vistasocial.com/research/social-media-benchmarks, pages.dashsocial.com social-media-benchmark 2026 H1, blog.hootsuite.com/social-media-benchmarks.
Larger accounts naturally have lower ER, so compare against similar-sized peers where possible.

## Turning findings into the "Opportunities" section
Use this format: **Finding** (one line) → **Evidence** (number, date, source) → **Why it matters** (business cost) → **Our move** (links to the strategy).
