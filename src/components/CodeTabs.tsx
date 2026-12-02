"use client";

import { useState } from "react";
import { site } from "~/lib/site";

const API = site.apiBase;

const snippets = {
  TypeScript: `const API = "${API}";
const headers = {
  Authorization: \`Bearer \${process.env.AFFECTLENS_KEY}\`,
  "Content-Type": "application/json",
};

// 1. Ask for a signed upload URL
const { url, key } = await fetch(\`\${API}/api/upload-url\`, {
  method: "POST",
  headers,
  body: JSON.stringify({ fileType: ".mp4" }),
}).then((r) => r.json());

// 2. Upload the video straight to storage
await fetch(url, {
  method: "PUT",
  headers: { "Content-Type": "video/mp4" },
  body: file,
});

// 3. Analyze it
const { analysis } = await fetch(\`\${API}/api/sentiment-inference\`, {
  method: "POST",
  headers,
  body: JSON.stringify({ key }),
}).then((r) => r.json());

for (const line of analysis.utterances) {
  console.log(line.start_time, line.text, line.emotions[0].label);
}`,
  Python: `import os, requests

API = "${API}"
headers = {"Authorization": f"Bearer {os.environ['AFFECTLENS_KEY']}"}

# 1. Ask for a signed upload URL
up = requests.post(f"{API}/api/upload-url",
                   json={"fileType": ".mp4"}, headers=headers).json()

# 2. Upload the video straight to storage
with open("interview.mp4", "rb") as f:
    requests.put(up["url"], data=f,
                 headers={"Content-Type": "video/mp4"})

# 3. Analyze it
res = requests.post(f"{API}/api/sentiment-inference",
                    json={"key": up["key"]}, headers=headers).json()

for line in res["analysis"]["utterances"]:
    print(line["start_time"], line["text"], line["emotions"][0]["label"])`,
  cURL: `# 1. Ask for a signed upload URL
curl -X POST ${API}/api/upload-url \\
  -H "Authorization: Bearer $AFFECTLENS_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"fileType": ".mp4"}'
# → { "url": "...", "key": "inference/<id>.mp4", ... }

# 2. Upload the video straight to storage
curl -X PUT "$UPLOAD_URL" \\
  -H "Content-Type: video/mp4" \\
  --data-binary @interview.mp4

# 3. Analyze it
curl -X POST ${API}/api/sentiment-inference \\
  -H "Authorization: Bearer $AFFECTLENS_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"key": "inference/<id>.mp4"}'`,
};

type Lang = keyof typeof snippets;

function highlight(code: string) {
  const re = /(?<com>\/\/[^\n]*|#[^\n]*)|(?<str>"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)/g;
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of code.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) out.push(code.slice(last, i));
    out.push(
      <span key={i} className={m.groups?.com ? "text-dim" : "text-positive"}>
        {m[0]}
      </span>,
    );
    last = i + m[0].length;
  }
  out.push(code.slice(last));
  return out;
}

export function CodeTabs() {
  const [lang, setLang] = useState<Lang>("TypeScript");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippets[lang]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface">
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <div className="flex gap-1" role="tablist">
          {(Object.keys(snippets) as Lang[]).map((l) => (
            <button
              key={l}
              role="tab"
              aria-selected={lang === l}
              onClick={() => setLang(l)}
              className={`rounded-md px-3 py-1 text-xs transition ${lang === l ? "bg-white/10 text-ink" : "text-muted hover:text-ink"}`}
            >
              {l}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={copy}
          className="rounded-md px-2.5 py-1 text-xs text-muted transition hover:bg-white/5 hover:text-ink"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="max-h-[520px] overflow-auto p-5 font-mono text-[12px] leading-relaxed text-ink/85">
        <code>{highlight(snippets[lang])}</code>
      </pre>
    </div>
  );
}
