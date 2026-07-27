import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

async function assertAdmin(context: { supabase: any; userId: string }) {
  const { data, error } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin",
  });
  if (error) throw new Error("Authorization check failed");
  if (!data) throw new Error("Forbidden: admin role required");
}

const GATEWAY_URL = "https://ai.gateway.lovable.dev/v1/chat/completions";
const MODEL = "google/gemini-3-flash-preview";

async function callAI(system: string, user: string): Promise<string> {
  const key = process.env.LOVABLE_API_KEY;
  if (!key) throw new Error("LOVABLE_API_KEY is not configured");

  const res = await fetch(GATEWAY_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Lovable-API-Key": key,
      "X-Lovable-AIG-SDK": "vercel-ai-sdk",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    if (res.status === 429) throw new Error("AI rate limit reached. Please wait and retry.");
    if (res.status === 402) throw new Error("AI credits exhausted. Add credits in workspace settings.");
    throw new Error(`AI gateway error (${res.status}): ${text.slice(0, 200)}`);
  }

  const json = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
  return json.choices?.[0]?.message?.content ?? "";
}

const TopicInput = z.object({ topic: z.string().trim().min(2).max(200) });

export const generateAnchorTexts = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => TopicInput.parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const content = await callAI(
      "You are an expert SEO link-builder. You produce natural, varied anchor text that avoids over-optimization and reads like a real human reference. Output ONLY a numbered list, no commentary.",
      `Generate 5 natural anchor text variations for backlinks pointing to https://www.snaptok.org. The site is a free TikTok video downloader (no watermark, MP4 + MP3). Topic context: "${data.topic}".

Rules:
- Mix branded ("Snaptok"), partial-match, generic, long-tail, and naked-URL styles.
- Each anchor must read naturally inside a sentence.
- 2-8 words each.
- No quotes around the anchor itself.

Format strictly:
1. <anchor> - <type>
2. ...`,
    );
    return { text: content };
  });

const ArticleInput = z.object({
  topic: z.string().trim().min(3).max(200),
  platform: z.enum(["medium", "linkedin", "devto"]),
  keyword: z.string().trim().max(120).optional().default(""),
});

export const generateArticleDraft = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => ArticleInput.parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const styleMap: Record<string, string> = {
      medium: "Medium long-form essay style: strong hook, personal voice, short paragraphs, conversational but authoritative.",
      linkedin: "LinkedIn thought-leadership style: professional, first-person insights, scannable bullets, clear takeaway, soft CTA.",
      devto: "Dev.to technical tutorial style: code-friendly tone, step-by-step structure, H2 sections, inline code where useful, practical examples.",
    };

    const content = await callAI(
      "You are a senior content writer who creates genuinely useful, E-E-A-T-friendly articles that happen to include a single contextual backlink. Never spam. Avoid 'in conclusion' or 'in today's digital world'. Return clean GitHub-flavored Markdown only.",
      `Write an 800-word article in Markdown for ${data.platform.toUpperCase()}.

Style: ${styleMap[data.platform]}

Topic: "${data.topic}"
${data.keyword ? `Primary keyword to weave in naturally 2-3 times: "${data.keyword}"` : ""}

Requirements:
- Compelling H1 title.
- 4-6 H2 sections.
- Mention https://www.snaptok.org exactly ONCE as a natural in-context recommendation - embed as a markdown link with descriptive anchor text (not "click here"). Place it in the middle of the article, not the intro or conclusion.
- Include one real-world example or mini case study.
- End with a short, value-driven takeaway (no hard sell).
- ~800 words total. Do NOT include word count or meta commentary.
- No frontmatter. Start directly with the # title.`,
    );
    return { markdown: content };
  });

const QAInput = z.object({
  question: z.string().trim().min(10).max(2000),
  platform: z.enum(["quora", "reddit", "forum"]),
});

export const generateForumReply = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => QAInput.parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const toneMap: Record<string, string> = {
      quora: "Quora voice: confident, slightly formal, first-person experience, well-structured short paragraphs.",
      reddit: "Reddit voice: casual, helpful, lowercase-ish, no marketing fluff, sounds like a real user. Avoid em-dashes.",
      forum: "Forum voice: practical, helpful, community-member tone, focused on solving the problem.",
    };

    const content = await callAI(
      "You are an expert community responder. You write genuinely helpful answers that earn upvotes. You NEVER sound like marketing. You mention tools only when truly relevant and always provide value first.",
      `Platform: ${data.platform.toUpperCase()}
Tone: ${toneMap[data.platform]}

The question is:
---
${data.question}
---

Write a high-value reply (180-280 words) that:
1. Directly answers the question first with real, useful information.
2. Gives 2-3 concrete tips, steps, or considerations.
3. ONLY if downloading TikTok videos is genuinely relevant, casually mention Snaptok (https://www.snaptok.org) as one option you've used - as a sidenote, not the main point. If it's not relevant, do not mention it at all and say so at the top.
4. No disclaimers like "I work for..." or "As an AI...".
5. No headings, no bullets unless natural. Plain text reply ready to paste.`,
    );
    return { reply: content };
  });

/** Route gate: resolves only for admins; throws otherwise. */
export const assertSeoToolsAccess = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context);
    return { ok: true as const };
  });
