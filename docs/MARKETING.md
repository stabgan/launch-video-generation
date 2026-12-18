# Marketing and advertising a launch video

**Study date:** 2026-12-18  
**Reference asset:** `openrouter-mcp-demo.mp4` — 60.0 s, 4.5 MB, 1920×1080, 30 fps, H.264/AAC, US male voice, original music.

This study is for launch videos like this one: a 60-second product film that has to work as an organic post, a paid ad, a short vertical clip and a warm WhatsApp share. It is written for the OpenRouter MCP Multimodal film but the structure applies to any developer product launch.

---

## 1. The thesis

A launch video is not the campaign. It is the **proof asset** the campaign points at.

The campaign has four jobs:

1. **Earn attention** with a problem the audience already feels.
2. **Prove the claim** with the film, not with adjectives.
3. **Make the next step obvious** — one install command, one repo, one ask.
4. **Repeat in the right room** — X for developer conversation, LinkedIn for trust, Instagram for discovery, WhatsApp for warm distribution.

The 60-second film does job 2. The post copy does job 1. The CTA does job 3. The channel plan does job 4.

### The five rules

- **One audience, one problem, one proof, one ask.** Do not make one post for “everyone.”
- **The post copy is the pre-hook.** The first line earns the play; the first frame earns the next 3 seconds.
- **Assume sound is off.** Captions and on-screen text must carry the argument.
- **Lead with the problem and the proof, not the logo.** The product can appear in the first 3 seconds; the logo alone cannot.
- **Organic first, paid second.** Paid amplifies creative that already earned attention; it does not fix a weak hook.

---

## 2. The asset system

One 60-second master should become a small family of platform-native assets. Do **not** crop the 16:9 master to 9:16; the chart, terminal and captions will be cut off. Re-render the layout for vertical.

| Asset | Shape | Length | Primary use | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Master film** | 16:9, 1920×1080 | 60 s | X, LinkedIn feed, website, YouTube, sales follow-up | **Exists** (`openrouter-mcp-demo.mp4`) |
| **Vertical Reel** | 9:16, 1080×1920 | 30 s | Instagram Reels, WhatsApp Status, YouTube Shorts, TikTok | **To cut** |
| **Vertical teaser** | 9:16, 1080×1920 | 15 s | Instagram Stories, paid ads, WhatsApp Status teaser | **To cut** |
| **Square/portrait ad** | 4:5, 1080×1350; 1:1, 1080×1080 | 15–30 s | LinkedIn mobile feed, LinkedIn video ads | **To cut** |
| **Hook cover** | 16:9 + 9:16 | still | Thumbnails, Reel cover, LinkedIn thumbnail | **To create** |
| **Chart poster** | 16:9 | still | Data/credibility post, carousel, second image | **Exists** (`poster.png`) |
| **Caption files** | `.vtt` / `.srt` | — | Native captions and silent autoplay | **Exists** (`audio/voice.vtt`) |

### 30-second vertical cut

The 30-second cut is the workhorse for Instagram, WhatsApp, Shorts and paid social. It should be re-recorded or tightly re-edited from the 60-second script, not sped up.

| Time | Beat | On-screen | Spoken |
| :--- | :--- | :--- | :--- |
| 0:00–0:04 | **Hook** | Five pills → one hub | “Five servers. Five API keys. Now, one.” |
| 0:04–0:10 | **Promise** | 19 tools · 700+ models · `bunx` | “OpenRouter MCP Multimodal. Nineteen sandboxed tools. Seven hundred plus models.” |
| 0:10–0:15 | **Modalities** | 8 cards | “Chat, vision, audio, video, speech, embeddings, rerank, decisions.” |
| 0:15–0:20 | **Speed** | `~17 ms` vs `47 ms` | “Built on Bun. Zero runtime deps. Seventeen milliseconds.” |
| 0:20–0:24 | **Trust** | Four security cards | “Sandboxed files. SSRF-guarded media. Strict budgets. Safe retries.” |
| 0:24–0:28 | **Traction** | `66,120` chart | “Sixty-six thousand one hundred twenty downloads.” |
| 0:28–0:30 | **Ask** | `bunx @stabgan/openrouter-mcp-multimodal` | “Install it. Star the repo.” |

### 15-second teaser

| Time | Beat | Spoken / on-screen |
| :--- | :--- | :--- |
| 0:00–0:04 | **Hook** | “Five servers. Five API keys. Now, one.” |
| 0:04–0:08 | **Proof** | “19 sandboxed tools. 700+ models. One install.” |
| 0:08–0:12 | **Trust** | “Sandboxed files. SSRF-guarded media. Safe retries.” |
| 0:12–0:15 | **Ask** | “`bunx @stabgan/openrouter-mcp-multimodal` — star the repo.” |

### Thumbnails and covers

- **X/LinkedIn thumbnail:** use the hook frame, not the chart. The hook is “Five servers. Five API keys. Now, one.” A chart is a second-image asset for a credibility post.
- **Instagram Reel cover:** 9:16; 420×654 px is the app guidance; keep the title in the top two-thirds. The bottom third is covered by the caption and controls.
- **Reels ad safe zone:** leave about 14% top, 35% bottom and 6% each side free of text/logo. The current 16:9 layout does not follow this; re-render the vertical cut with the title high and the chart/terminal in the upper-middle.
- **WhatsApp Status:** 9:16; bold text high; no tiny copy; Status may compress softness and has no HD guarantee.

---

## 3. Platform matrix

**The official limits conflict across pages.** For X, the help centre and the developer docs disagree on duration and file size; for LinkedIn, feed video and video ads have different caps; Instagram has different limits in the app, the API and ads; WhatsApp Status moved from 30 s to 90 s on current help pages. Use the conservative row below.

| Platform | Current limit (conservative) | Shape | Our asset | Role | First test |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **X** | 140 s / 512 MB on a free account; API docs 20 min / 512 MB; Premium up to 16 GB. H.264 High, AAC-LC, 30/60 fps, 720p/1080p. | 16:9, 1:1, 9:16 accepted; 16:9 recommended for feed | 60 s 16:9 master; 30 s 9:16 cut | Developer conversation; speed; native launch post | 60 s master; 30 s vertical variant |
| **LinkedIn** | Feed video 3 s–15 min, 5 GB; ads 3 s–30 min, 500 MB; 10–60 fps; 1:2.4–2.4:1. | 16:9 feed; 4:5 / 9:16 / 1:1 ads | 60 s 16:9 master; 30 s 4:5/9:16 ad | Trust; founder story; B2B credibility | 60 s native; 30 s 4:5 ad |
| **Instagram** | App records up to 20 min; Reels over 3 min are not recommended to new audiences; API 3 s–15 min, 300 MB; Reels ads 4 GB. | 9:16, 1080×1920; Reels ads 1440×2560 recommended | 30 s 9:16 Reel; 15 s 9:16 Story/ad | Discovery; visual proof; saves and sends | 30 s Reel; 15 s teaser |
| **WhatsApp** | Status up to 90 s; older pages said 30 s; chat video 64 MB (100 MB on faster connections) or 2 GB as a document; no HD guarantee for Status. | 9:16, 1080×1920 | 30 s 9:16 Status; 15 s teaser | Warm network; close circles; group and channel shares | 30 s Status; 15 s DM teaser |
| **YouTube Shorts / TikTok** (optional) | Vertical 9:16; Shorts and TikTok both reward the first 1–3 s | 9:16 | 30 s vertical | Additional discovery; searchable demo | 30 s vertical |

**Why these cuts fit:** the 60 s master is 4.5 MB — far below X's 512 MB, LinkedIn's 500 MB ad cap, Instagram's 300 MB API cap and WhatsApp's 64 MB chat cap. The risk is not file size; it is the first 3 seconds, the shape and the sound-off experience.

---

## 4. What the 2026 data says

### X

- X's published ranking weights, as analysed in December 2026, put a large weight on video (`PostVideoWeight` 25), replies (5), quotes (7), clicks that stay over 10 seconds (0.385) and continued video watching per second. A “quality view” counts only after 10 seconds. Treat these as directional: the weights change.
- Text still matters. X remains text-first; the video is an attachment that earns the stop. Write a text pre-hook that can stand alone.
- Same-brand comparisons in 2026 found X image posts outperforming video posts on engagement (−36% for video). That does not mean “do not post video”; it means **do not post the video without a strong text hook and a reason to reply**.
- Keep the cut to 30–60 s. Upload natively. Burn in captions. Put the repo link in the reply or a follow-up, not as the whole post.
- Best time from Buffer's 2026 data: **9 a.m. Wednesday**; mid-morning weekdays are a good default. Use your own analytics after the first two weeks.
- Cadence: 3–5 posts/week; more than 15 posts/week is associated with 4–8% fewer views per post in 2026 data. One post a day does not show the same drop.

### LinkedIn

- LinkedIn video engagement by impressions was **5.45–6.70%** in H1 2026 (Socialinsider); it is the strongest video engagement of the major networks. The denominator is impressions, so do not compare it directly with Instagram's follower-based rate.
- **Most people watch on mute.** LinkedIn's creator guidance says to add subtitles; assume sound-off. The exact silent-share number is debated, but the design rule is not.
- Average video watch time is short: **13–15 seconds** (Sprout, 2026). The first 3 seconds and the first 15 seconds carry the post.
- 60–90 s is the safe cold-feed length; 1–3 minutes can work for high-intent audiences and deeper explainers. Socialinsider's 2026 data peaks at 120–180 s for engagement by impressions, but the same study shows 60–90 s is close. Do not make a 3-minute ad unless the content earns it.
- Native upload beats an external video link. The 2026 data on link previews shows a large visibility penalty; upload the MP4 directly, and put the repo link in the first comment or a follow-up if needed.
- Same-brand video was +6% vs the same brand's image posts in Vista Social's 2026 data, even though the network-wide video median is lower than the image median. For a developer launch, video is worth testing on LinkedIn.
- Best time from Buffer's 2026 data: **11 a.m. Thursday**; 2–5 posts/week. LinkedIn posts have a longer shelf life than X.

### Instagram

- Top Reels ranking signals: **watch time, likes and sends**. Sends per reach matter most for non-followers.
- The first **1–3 seconds** decide the skip. Start on the product, the problem or the result; never a logo intro.
- Reels over **3 minutes** are not recommended to new audiences. The 2026 creation guidance suggests 15–60 s for most formats; a 30 s vertical cut is the safe cold-reach asset.
- Engagement by followers for Reels was **0.40–0.80%** in H1 2026, depending on account size; by video length, 45–60 s was the peak at 0.35%, and 1–3 min was +14% versus the same brand's other videos. Translation: test a 30 s and a 60 s vertical; do not assume shorter is always better.
- Original content and clean files matter. Do not post a watermarked export; use the original music, not a licensed track in ads.
- Use **Trial Reels** to show a cut to non-followers first; wait **48 hours** before judging reach.
- Best time from Buffer's 2026 data: **3 p.m. Friday** and weekday 3–6 p.m. are good defaults; use your own Insights.
- Hashtags: 3–5 relevant tags; they help classify, not multiply reach. The caption's first line is the pre-hook. Limit 2,200 characters.

### WhatsApp

- Status is a **24-hour warm network**, not a discovery feed. It works for people who already know you: close friends, early users, developer groups and your Channels audience.
- Current WhatsApp help says **90 seconds** per Status video; older pages said 30 seconds. Use the **30-second vertical cut** so it works on both.
- Status may be softened and has no HD guarantee; keep text large and simple.
- **No hashtags, no corporate tone.** Write like a message to a friend: one line, one reason to reply.
- Use “Reply DEMO for the repo” as the private CTA. Do not mass-DM strangers; share in a few relevant groups and reply to everyone who asks.
- WhatsApp Business can archive Status for up to 30 days and turn it into an ad; Meta sells Status placements through Ads Manager with Instagram Stories, not as a standalone campaign. Use click-to-WhatsApp ads if you have a business number.

### Cross-platform

- Do not post the same text on X, LinkedIn and Instagram. Reuse the film; rewrite the opening line.
- X is a conversation, LinkedIn is a credibility post, Instagram is a visual discovery post, WhatsApp is a personal share.
- Video is not automatically better than images everywhere. X image posts beat video in same-brand 2026 data; LinkedIn video beat images by 6% for the same brand; Instagram video beat images by 20%. Match the format to the platform.
- The 60-second film is the proof. The 30-second vertical is the reach asset. The 15-second teaser is the ad and Story asset.

---

## 5. Messaging and hooks

### Audience

Primary: AI agent developers, MCP server builders, Claude Code/Cursor users, indie AI builders, open-source maintainers, developer-tool founders.

Secondary: AI platform teams, DevRel, technical founders, infrastructure engineers who care about security and costs.

### Message hierarchy

1. **Tension:** five servers, five API keys, glue code for every modality.
2. **Promise:** one MCP server for chat, vision, audio, video, speech, embeddings, rerank and decisions.
3. **Proof:** 19 sandboxed tools, 700+ models, one `bunx` install, 56 KB entry, ~17 ms startup, 159 tests, 66,120 downloads.
4. **Trust:** sandboxed files, SSRF-guarded media, strict spend budgets, safe idempotent retries.
5. **Ask:** install it and star the repo.

### Hook families to test

- **Problem:** “Your agent needs chat, vision, audio, video. Five servers. Five API keys. Now, one.”
- **Contrast:** “One server. Every modality. No glue code.”
- **Proof:** “19 sandboxed tools. 700+ models. One install.”
- **Social proof:** “66,120 downloads. One lean MCP server.”
- **Speed:** “17 milliseconds to start. 56 kilobytes to ship.”

Use the hook that matches the platform:

- **X:** problem or proof; a text-first contrast.
- **LinkedIn:** problem + business consequence; “plumbing, not the model.”
- **Instagram:** problem in the first frame; visual proof in the next 3 seconds.
- **WhatsApp:** one-line personal recommendation; “Five servers → one.”

### Ready-to-post copy

#### X — single post

> Your agent needs chat, vision, audio, video.
>
> Five servers. Five API keys. Now, one.
>
> OpenRouter MCP Multimodal: 19 sandboxed tools, 700+ models, one `bunx` install.
>
> 60s launch film ↓

**First reply:**

> `bunx @stabgan/openrouter-mcp-multimodal`
>
> Repo: github.com/stabgan/openrouter-mcp-multimodal
>
> Built on Bun: 0 runtime deps, 56 KB entry, ~17 ms startup, 159 tests.

#### X — five-post thread

1. “Your agent needs chat, vision, audio, video. Five servers. Five API keys. Now, one.” + film
2. “The model is not the hard part. The plumbing is: five schemas, five retry policies, five bills. One server removes the glue.”
3. “OpenRouter MCP Multimodal: 19 sandboxed tools across 700+ models. Chat, vision, audio, video, speech, embeddings, rerank, decisions.”
4. “Built on Bun. 0 runtime deps. 56 KB entry. ~17 ms startup. 159 tests. Sandboxed files, SSRF-guarded media, strict budgets, safe idempotent retries.”
5. “66,120 downloads. v6.1.1. Run `bunx @stabgan/openrouter-mcp-multimodal`, and star the repo if it saves you a server.”

#### LinkedIn — founder post

> Most AI agent demos don't fail at the model. They fail at the plumbing.
>
> Five servers. Five API keys. Glue code for every modality. That is the tax before the agent does anything useful.
>
> We built OpenRouter MCP Multimodal to collapse that into one MCP server: 19 sandboxed tools across 700+ models — chat, vision, audio, video, speech, embeddings, rerank and decisions.
>
> The 60-second film shows the whole path: the agent trace, the speed, the security, the costs, and the install.
>
> 66,120 downloads later, the ask is simple: try it and star the repo.
>
> Watch the 60s film ↓  
> Repo in the first comment.

**Hashtags:** #AI #MCP #OpenSource #DevTools #Agents (3–5; not a wall).

#### Instagram — Reel caption

> Five servers. Five API keys. Now, one.
>
> 60 seconds → 19 sandboxed tools, 700+ models, one `bunx` install.
>
> Save this for your next agent build. Repo: github.com/stabgan/openrouter-mcp-multimodal
>
> #mcp #aiagents #openrouter #buildinpublic #devtools

**Stories sticker:** “Five servers → one. Tap for the 60s demo.”

#### WhatsApp — Status caption

> Five servers → one. 60s demo. Reply DEMO for the repo.

#### WhatsApp — personal message

> Built a lean MCP server: 19 sandboxed tools, 700+ models, one install. 60s demo below — would love your feedback.

#### Paid ad copy

**LinkedIn video ad (15–30 s, 4:5 or 9:16):**

> Five servers. Five API keys. Now, one.
>
> 19 sandboxed tools. 700+ models. One Bun install.
>
> Watch the 60s film.

CTA: **Learn more**.

**X video ad (30 s, 16:9 or 9:16):**

> Your agent needs every modality. Give it one server.
>
> 19 tools · 700+ models · 0 runtime deps.

CTA: **Watch**.

**Instagram Reels ad (15–30 s, 9:16):**

> Five servers → one. 19 tools. 700+ models. One install.

CTA: **Learn more**.

**WhatsApp click-to-WhatsApp ad (15–30 s, 9:16):**

> Five servers → one. 60s demo. Reply DEMO.

CTA: **Send message**.

---

## 6. Launch calendar

| Day | X | LinkedIn | Instagram | WhatsApp |
| :--- | :--- | :--- | :--- | :--- |
| **T−7** | 15 s teaser + “Why five servers?” | 15 s teaser + “The plumbing tax” | Stories teaser; poll “5 servers or 1?” | — |
| **T−3** | One-line countdown + 15 s clip | Founder note: “What we removed” | Reel 15 s BTS | Close friends: 15 s teaser |
| **T−1** | “Tomorrow: one server” | “Tomorrow: 19 tools, one install” | Stories countdown | 3 relevant groups: “Tomorrow” |
| **Launch day 9:00** | **60 s native film**, hook copy, pinned | — | — | — |
| **Launch day 11:00** | Thread replies 1–5 | **60 s native founder post**; first comment repo | — | — |
| **Launch day 13:00** | Quote “19 tools” | — | **30 s 9:16 Reel** + Stories | — |
| **Launch day 14:00** | Reply to comments | Reply to comments for 60–90 min | Reply to comments | **30 s Status**; personal messages |
| **T+1** | Quote post with `66,120` | Comment on your own post with the chart | Carousel “what’s inside” | Reply to DEMO requests |
| **T+2** | Security thread + 15 s clip | — | 15 s Reel “sandboxed files” | 15 s Status |
| **T+3** | Speed thread + 15 s clip | “How we built it” 60 s native | — | — |
| **T+5** | Start retargeting ad | Launch 30 s 4:5 ad | Launch 30 s 9:16 ad | Click-to-WhatsApp test |
| **T+7** | Recap: best metric + lesson | Recap + feedback question | Trial Reel: new hook | Status: results |
| **T+14** | Scale winner; new hook test | Scale winner; lead-gen test | Scale winner; new Reel | Repeat to new group |

**Cadence:** 3–5 posts/week on X and LinkedIn; 3 Reels/week on Instagram; 2–3 Status posts/week on WhatsApp. Do not post more than 15 times in one week; 2026 data shows 4–8% fewer views per post at that volume.

---

## 7. Paid ads

### What to run first

Do not start with the 60-second film as a cold paid ad. Start with the **15 s teaser** and the **30 s vertical cut**; use the 60 s master for retargeting or high-intent audiences.

| Platform | Objective | Format | Duration | Starting daily budget | First test | Primary KPI |
| :--- | :--- | :--- | :--- | ---: | :--- | :--- |
| **X** | Video views / website clicks | 16:9, native | 30 s | $15–25 | 3 hooks × 1 length | 3 s hold, completion, clicks |
| **LinkedIn** | Video views / website visits | 4:5 and 9:16 | 15–30 s | $25–40 | 15 s vs 30 s | CTR, CPC, qualified visits |
| **Instagram** | Traffic / video views | 9:16 Reels | 15–30 s | $15–25 | 15 s vs 30 s | 3 s hold, sends, CPM |
| **WhatsApp** | Messages | 9:16 click-to-WhatsApp | 15–30 s | $10–20 | 15 s vs 30 s | Replies, cost per reply |

### Minimum viable test

- **$300–$500 over 7 days**: X $100, LinkedIn $150, Instagram $100, WhatsApp $50.
- One variable per test: hook, length or format. Do not change all three at once.
- Run 3 creatives per platform; keep the same landing page and CTA.
- Judge after **10,000 impressions or 100 clicks per variant** (directional), not after 200 views.
- Wait 48 hours on Instagram, 24–48 hours on X, 72 hours on LinkedIn before cutting a variant.
- If a variant has low 3-second hold, change the hook. If it has good hold but low clicks, change the CTA or landing page.

### Scale

- Move **70%** of budget to the winning hook/length; **20%** to new hook tests; **10%** to retargeting viewers and engagers.
- Retarget video viewers (50%+), profile visitors and repo visitors; do not retarget all website visitors with the same ad.
- Use LinkedIn for high-intent B2B; X for developer conversation; Instagram for reach; WhatsApp for warm replies.
- Put the repo link in the ad's landing page, not a direct file. Use a tracked redirect page because GitHub ignores UTM parameters.

---

## 8. Measurement

### Funnel

| Stage | What to measure | Where | Decision |
| :--- | :--- | :--- | :--- |
| **Distribution** | Impressions, reach, CPM | Native analytics + Ads Manager | Are we reaching the right audience? |
| **Attention** | 3 s views, average watch time, completion | Native video analytics | Is the hook holding? |
| **Engagement** | Likes, comments, shares, sends, saves | Native analytics | Is it worth passing on? |
| **Conversion** | Link clicks, repo visits, installs, stars | UTM/redirect + GitHub + npm/PyPI/Docker | Is the CTA working? |
| **Advocacy** | Replies, quotes, mentions, unsolicited shares | Manual + social listening | Are people telling the story for us? |

### Decision rules

- **3-second hold under 40%**: the first frame or first line is wrong; replace the hook.
- **Average watch time under 50% of length**: the middle is too slow; cut the 30 s version.
- **Completion over 70% on a 60 s cut**: test a 90 s or 2-minute deep-dive for high-intent audiences.
- **High impressions, low engagement**: wrong audience or wrong channel; narrow the targeting.
- **High clicks, low stars/installs**: landing page or CTA mismatch; fix the repo/install path.
- **High sends/shares**: this is the winner; make three more versions for different audiences.
- **High comments**: reply and turn the best questions into the next post.

### Benchmarks, with a caveat

- **LinkedIn:** 5.45–6.70% video engagement by impressions in H1 2026; average watch time 13–15 s; 60–90 s is the safe cold-feed length. These are not directly comparable to Instagram's follower-based rate.
- **Instagram Reels:** 0.40–0.80% engagement by followers in H1 2026; 45–60 s was the peak by video length; 1–3 min was +14% vs the same brand's other videos. Top signals: watch time, likes, sends.
- **X:** video weight was 25 in X's published ranking weights in December 2026; replies 5, quote 7, click-and-stay-over-10s 0.385, continued video watching per second 0.005. These are directional, not a promise.
- **Cross-platform:** same-brand video vs image in 2026: LinkedIn +6%, Instagram +20%, X −36%. X is text-first; use the video with a strong text hook, not instead of one.
- **Posting frequency:** more than 15 posts/week is associated with 4–8% fewer views per post; up to one post a day does not show the same drop.

Treat benchmarks as a range, not a target. Your own 14-day baseline beats any industry median.

---

## 9. Creative testing matrix

| Test | Hook | Length / shape | Platform | Budget | Decision |
| :--- | :--- | :--- | :--- | ---: | :--- |
| **1. Hook** | “Five servers. Five API keys. Now, one.” vs “One server. Every modality.” vs “66,120 downloads. One lean MCP server.” | 30 s, 16:9 | X | $100 | Keep the hook with the highest 3 s hold and replies |
| **2. Length** | Winning hook | 15 s vs 30 s | Instagram / WhatsApp | $100 | Keep the length with the best sends or replies |
| **3. Format** | Winning hook | 16:9 vs 4:5 | LinkedIn | $150 | Keep the shape with the best qualified CTR |
| **4. CTA** | Winning hook | “Star the repo” vs “Install it” vs “Reply DEMO” | X / WhatsApp | $100 | Keep the CTA with the lowest cost per qualified action |
| **5. Retargeting** | Security / speed clip | 15 s, 9:16 | Instagram / LinkedIn | $100 | Retarget 50%+ viewers; measure repo visits |

One variable per test. Keep the creative, audience and landing page constant.

---

## 10. What not to do

- **Do not lead with `105 stars` next to `66,120 downloads`.** The ratio is not persuasive; lead with downloads and use the star as the CTA. The film already follows this.
- **Do not claim 85% token reduction** unless this server's own `tools/list` measurement supports it. The X post about MCP token efficiency is product research, not a measured claim for this repo.
- **Do not crop the 16:9 film to 9:16.** Re-render the vertical layout; the chart, terminal and captions will be cut.
- **Do not use licensed music in Reels ads or boosts.** The film uses original synthesized music; keep it that way.
- **Do not post the same copy on every platform.** X is a conversation, LinkedIn is a credibility post, Instagram is a visual discovery post, WhatsApp is a personal share.
- **Do not mass-DM or spam WhatsApp groups.** Use Status, close friends and a few relevant groups; reply to people who ask.
- **Do not judge a post after 24 hours.** Instagram tests in waves; 48 hours is the minimum. LinkedIn is slower than X.
- **Do not optimize for views alone.** A smaller qualified audience that installs and stars is the goal.

---

## 11. 14-day action checklist

**Before launch**

- [ ] Cut the 30 s 9:16 Reel from the 60 s master; re-render, do not crop.
- [ ] Cut the 15 s 9:16 teaser and the 30 s 4:5 LinkedIn ad.
- [ ] Create a hook cover for X/LinkedIn and a 9:16 cover for Instagram.
- [ ] Create a tracked redirect page or short link with UTM parameters.
- [ ] Write the X thread, LinkedIn founder post, Instagram caption and WhatsApp message.
- [ ] Check every caption on a phone at actual size.

**Launch day**

- [ ] 9:00 X native 60 s film; pin; thread replies.
- [ ] 11:00 LinkedIn founder 60 s native; repo link in first comment.
- [ ] 13:00 Instagram 30 s Reel + Stories.
- [ ] 14:00 WhatsApp Status 30 s + 10 personal messages.
- [ ] Reply to every comment for 60–90 minutes.

**Week 1**

- [ ] T+1 quote post with `66,120`; Instagram carousel.
- [ ] T+2 security clip; WhatsApp 15 s Status.
- [ ] T+3 LinkedIn “how we built it”; X speed clip.
- [ ] T+5 start the paid test; retarget viewers.
- [ ] T+7 review 3 s hold, watch time, sends, clicks, stars.

**Week 2**

- [ ] Cut the losing hooks; scale the winner.
- [ ] Test a 60 s vertical Reel and a 2-minute LinkedIn deep-dive if completion is high.
- [ ] Turn the best questions into the next three posts.

---

## 12. Sources

Checked 2026-12-17/18. Platform limits change; verify in the account before a paid campaign.

**Platform specs and guidance**

- X API media best practices: https://raw.githubusercontent.com/xdevplatform/docs/main/x-api/media/quickstart/best-practices.mdx
- X Help Center — How to share and watch videos on X; X Help Center — About longer videos for X Premium subscribers (limits quoted in Clapr's comparison, 2026-09-18): https://clapr.app/blog/x-twitter-video-file-size-limit
- LinkedIn Help — Share videos on LinkedIn: https://www.linkedin.com/help/linkedin/answer/a7486279
- LinkedIn Help — Video sharing troubleshooting: https://www.linkedin.com/help/linkedin/answer/a548372
- LinkedIn Creator Tools — A guide to LinkedIn content formats: https://members.linkedin.com/create-tools
- LinkedIn Marketing Solutions — Video ads specifications: https://business.linkedin.com/advertise/ads/sponsored-content/video-ads/specs
- Instagram Help — Reel size & aspect ratios: https://help.instagram.com/1038071743007909
- Instagram Help — Record a reel: https://help.instagram.com/2720958398006062
- Meta Ads Guide — Instagram Reels video: https://www.facebook.com/business/ads-guide/update/video/instagram-reels
- Meta Business Help — Text overlays and safe zones for Stories and Reels: https://www.facebook.com/business/help/980593475366490
- Instagram Graph API — IG User Media: https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media
- WhatsApp Help Center — About WhatsApp Status updates: https://faq.whatsapp.com/454876960047011

**2026 benchmarks and algorithm analysis**

- Socialinsider — Social media video statistics 2026: https://www.socialinsider.io/social-media-benchmarks/social-media-video-statistics
- Vista Social — What content performs best on social media (1.2M posts, 2026): https://vistasocial.com/insights/what-content-performs-best-on-social-media/
- Buffer — 2026 social media benchmarks: https://buffer.com/resources/social-media-benchmarks/
- Sprout Social — Social media video statistics 2026: https://sproutsocial.com/insights/social-media-video-statistics/
- Zernio — Social media benchmarks 2026: https://zernio.com/social-report
- Postmoderno — How the X algorithm works in 2026: https://postmoderno.io/blog/how-the-x-algorithm-works
- Clyper — How the Instagram Reels algorithm works in 2026: https://www.clyper.io/guides/instagram-reels-algorithm
- Hootsuite — Instagram Reels for business in 2026: https://blog.hootsuite.com/instagram-reels/
- Metricool — Instagram Reels guide 2026: https://metricool.com/instagram-reels-guide/
