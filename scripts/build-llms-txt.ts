import fs from 'fs';
import path from 'path';
import { getAllItems } from '../src/lib/content';
import { getContentRoute } from '../src/lib/assets';

const ROOT_DIR = process.cwd();
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const OUTPUT_FILE = path.join(PUBLIC_DIR, 'llms.txt');
const SITE_BASE = 'https://freewingbiz.com';

console.log('[LLMs.txt Builder] Generating public/llms.txt for AI search engines...');

const items = getAllItems(false);
const skills = items.filter((i) => i.meta.type === 'skill');
const tutorials = items
  .filter((i) => i.meta.type === 'tutorial')
  .sort((a, b) => b.meta.updated.localeCompare(a.meta.updated));

const lines: string[] = [
  '# FreewingBiz (Charles AI Workspace)',
  '',
  '> FreewingBiz (https://freewingbiz.com) is a Traditional Chinese (Taiwan) AI engineering & creative workflow knowledge base by Charles. It provides practical guides on Vibe Coding, Harness Engineering, Antigravity Orchestrator, Gemini 4 model selection, MCP servers, Enterprise RAG / GraphRAG, Local LLM deployment (vLLM & Ollama), and interactive 3D AI cinematography tools.',
  '',
  '## Interactive Tools & Flagship Skills',
  '',
  `- [AI 電影運鏡工程模擬器：40 款標準鏡頭語言 × 雙視角 3D 即時模擬 × 提示詞生成器](${SITE_BASE}/skills/camera-controls/): 免費免註冊線上 3D 雙視角運鏡工作站，支援 40 款標準鏡頭、5 大短劇分鏡包，並一鍵編譯 Kling、Runway、Luma、Sora、Wan 提示詞。`,
];

for (const skill of skills) {
  if (skill.meta.id === 'camera-controls') continue;
  const route = getContentRoute('skill', skill.meta.id).replace(/\/?$/, '/');
  lines.push(`- [${skill.meta.title}](${SITE_BASE}${route}): ${skill.meta.summary}`);
}

lines.push('', '## Tutorials & Deep Engineering Guides', '');

for (const tut of tutorials) {
  const route = getContentRoute('tutorial', tut.meta.id).replace(/\/?$/, '/');
  lines.push(`- [${tut.meta.title}](${SITE_BASE}${route}): ${tut.meta.summary}`);
}

lines.push(
  '',
  '## Site Metadata',
  '',
  `- [關於我們 (About Us)](${SITE_BASE}/about/)`,
  `- [全部實戰教學目錄 (Tutorials)](${SITE_BASE}/tutorials/)`,
  `- [AI Skills 技能庫 (Skills)](${SITE_BASE}/skills/)`,
  `- [RSS Feed](${SITE_BASE}/rss.xml)`,
  `- [XML Sitemap](${SITE_BASE}/sitemap-index.xml)`,
  ''
);

fs.writeFileSync(OUTPUT_FILE, lines.join('\n'), 'utf-8');
console.log(`\x1b[32m[Success] Built public/llms.txt with ${items.length + 1} entries.\x1b[0m`);
