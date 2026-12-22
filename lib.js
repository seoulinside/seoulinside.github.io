import fs from 'fs';

const decode = (s = '') => s
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&nbsp;/g, ' ').replace(/&apos;/g, "'").replace(/&quot;/g, '"')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

// <태그>...</태그> 안의 글 (CDATA 포함)
const pick = (xml, tag) => {
  const v = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`))?.[1].trim() ?? '';
  const cdata = v.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  return cdata ? cdata[1] : decode(v);
};

// HTML에서 글자만 남깁니다
const plain = html => decode(html
  .replace(/<(figure|style|script)[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<\/(p|h\d|li|div|blockquote)>|<br\s*\/?>/gi, ' ')
  .replace(/<[^>]+>/g, ''))
  .replace(/\s+/g, ' ').trim();

const category = title =>
  (title.match(/^(Brief|Map|Playlist|History|MyLens|My Lens|Industry|K-Defense|Kitchen|Live|Archive)\s*(\[[\d.]+\]\s*)?:/i)?.[1]
    || (/KOSPI|Korea Markets/.test(title) ? 'KOSPI' : '글')).replace('My Lens', 'MyLens');

function parse(text) {
  const posts = new Map(); // 같은 주소는 한 번만
  const add = p => {
    const link = p.link.split('?')[0];
    const old = posts.get(link);
    if (old?.full) return;
    posts.set(link, { ...p, link, slug: link, category: category(p.title) });
  };
  // 1) 붙여넣은 RSS <item>, 2) 기존의 [제목](주소) 줄
  const re = /<item>[\s\S]*?<\/item>|^[ \t]*(?:[-*][ \t]+)?\[(.*)\]\([ \t]*(https?:\/\/[^\s]+?\/p\/[^\s]+?)[ \t]*\).*$/gm;
  for (const m of text.matchAll(re)) {
    if (m[0].startsWith('<item>')) {
      const x = m[0], link = pick(x, 'link'), date = new Date(pick(x, 'pubDate'));
      if (!link) continue;
      add({
        full: true, link, title: plain(pick(x, 'title')),
        subtitle: plain(pick(x, 'description')),
        excerpt: plain(pick(x, 'content:encoded')).slice(0, 500),
        date: isNaN(date) ? '' : date.toISOString().slice(0, 10)
      });
    } else add({ link: m[2], title: m[1].trim() });
  }
  return [...posts.values()];
}

let cache;
export async function getPosts() {
  return cache ??= parse(fs.readFileSync('README.md', 'utf8'));
}
