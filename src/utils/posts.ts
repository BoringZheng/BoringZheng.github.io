import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export async function getAllPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getPostsBySection(section: 'research' | 'life' | 'archive'): Promise<PostEntry[]> {
  const posts = await getAllPosts();
  return posts.filter((post) => post.data.section === section);
}

export function getPostSlug(post: PostEntry): string {
  return post.id.replace(/\.md$/, '');
}

export function getPostUrl(post: PostEntry): string {
  return `/posts/${encodeURIComponent(getPostSlug(post))}/`;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Asia/Shanghai',
  })
    .format(date)
    .replace(/\//g, '-');
}

export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Shanghai',
  })
    .format(date)
    .replace(/\//g, '-');
}

export function estimateReadingStats(body: string | undefined): { words: number; minutes: number } {
  if (!body) return { words: 0, minutes: 1 };
  const cleaned = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/[#>*_~\-|]/g, ' ');
  const cjk = (cleaned.match(/[\u4e00-\u9fff]/g) || []).length;
  const latin = (cleaned.replace(/[\u4e00-\u9fff]/g, ' ').match(/[a-zA-Z0-9]+/g) || []).length;
  const words = cjk + latin;
  const minutes = Math.max(1, Math.ceil(cjk / 350 + latin / 200));
  return { words, minutes };
}

export function getSectionLabel(section: 'research' | 'life' | 'archive'): string {
  if (section === 'research') return '研究';
  if (section === 'life') return '生活';
  return '归档';
}

export function isGroupMeetingPost(post: PostEntry): boolean {
  return post.data.section === 'research' && /组会/.test(post.data.title);
}

export function formatShortDate(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Asia/Shanghai',
  })
    .format(date)
    .replace(/\//g, '-');
}

export function formatMeetingSeriesTitle(title: string): string {
  const stripped = title.replace(/^\d{4}[-.]\d{1,2}[-.]\d{1,2}\s*组会(?:汇报)?\s*[-：:·]?\s*/, '').trim();
  return stripped || title;
}

export type CardPattern = 'waveform' | 'orbit' | 'lattice' | 'contour' | 'spectrum' | 'prism';
export type CardTone = 'ice' | 'cyan' | 'indigo' | 'teal' | 'slate';

const RESEARCH_PATTERNS: CardPattern[] = ['waveform', 'lattice', 'spectrum', 'prism', 'orbit', 'contour'];
const LIFE_PATTERNS: CardPattern[] = ['orbit', 'contour', 'prism', 'waveform', 'lattice', 'spectrum'];
const CARD_TONES: CardTone[] = ['ice', 'cyan', 'indigo', 'teal', 'slate'];

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function getCardVisualSeed(post: PostEntry): {
  pattern: CardPattern;
  tone: CardTone;
  seed: number;
} {
  const slug = getPostSlug(post);
  const hash = hashString(slug);
  const title = post.data.title;

  let pattern: CardPattern;
  if (post.data.section === 'research') {
    if (/编码|信号|方波|Buffer|Slot|速率|水印/i.test(title)) {
      pattern = 'waveform';
    } else if (/Tor|TCP|网络|Relay|流控|协议/i.test(title)) {
      pattern = 'lattice';
    } else if (/Framework|框架|分析|指标|体系/i.test(title)) {
      pattern = 'spectrum';
    } else {
      pattern = RESEARCH_PATTERNS[hash % RESEARCH_PATTERNS.length];
    }
  } else {
    if (/游|山|福建|常州|hk|故地|Stars/i.test(title)) {
      pattern = 'contour';
    } else if (/总结|回忆/i.test(title)) {
      pattern = 'orbit';
    } else {
      pattern = LIFE_PATTERNS[hash % LIFE_PATTERNS.length];
    }
  }

  const tone = CARD_TONES[hash % CARD_TONES.length];
  return { pattern, tone, seed: hash % 100 };
}

export function extractCoverImage(post: PostEntry): string | null {
  if (post.data.isPrivate || !post.body) return null;
  const regex = /!\[[^\]]*\]\(([^)\s]+)\)/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(post.body)) !== null) {
    const rawUrl = match[1].trim();
    const cleanPath = rawUrl.split('?')[0].toLowerCase();
    const isRasterPhoto =
      cleanPath.endsWith('.jpg') ||
      cleanPath.endsWith('.jpeg') ||
      cleanPath.endsWith('.webp') ||
      (post.data.section === 'life' && cleanPath.endsWith('.png'));
    if (isRasterPhoto && (rawUrl.startsWith('https://') || rawUrl.startsWith('/'))) {
      return rawUrl;
    }
  }
  return null;
}

export function cleanPostDescription(post: PostEntry): string {
  const raw = (post.data.description || '').trim();
  if (!raw) return '';
  const title = post.data.title.trim();
  const normalizedTitle = title.replace(/[\s\-:：·]+/g, '');
  const strippedDatePrefix = raw.replace(
    /^\d{4}[-.]\d{1,2}[-.]\d{1,2}\s*[-：:·]?\s*组会(?:汇报)?\s*[-：:·]?\s*/,
    '',
  );
  const topic = formatMeetingSeriesTitle(title);
  if (topic && strippedDatePrefix.startsWith(topic)) {
    const rest = strippedDatePrefix.slice(topic.length).replace(/^[\s\-:：·,，。]+/, '').trim();
    if (rest.length >= 16) return rest;
  }
  if (raw.startsWith(title)) {
    const rest = raw.slice(title.length).replace(/^[\s\-:：·,，。]+/, '').trim();
    if (rest.length >= 16) return rest;
  }
  const head = raw.slice(0, title.length + 6).replace(/[\s\-:：·]+/g, '');
  if (normalizedTitle.length > 6 && head.startsWith(normalizedTitle)) {
    const cutIdx = raw.indexOf(' ', Math.max(0, title.length - 4));
    if (cutIdx > 0 && raw.length - cutIdx >= 16) {
      return raw.slice(cutIdx).trim();
    }
  }
  return raw;
}
