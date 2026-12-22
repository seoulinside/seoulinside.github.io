import fs from 'fs';
const decode = (s = '') => s
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

async function fromLink({ link, title, rest }) {
  const [category, date, image] = rest.split('|').map(s => s.trim());
  let html = '';
  try {
    const res = await fetch(link, { signal: AbortSignal.timeout(10000) });
    if (res.ok) html = await res.text();
    else console.warn('가져오기 실패', res.status, link);
  } catch {
    console.warn('가져오기 실패', link);
  }
  const og = key => {
    const tag = html.match(new RegExp(`<meta[^>]+property="og:${key}"[^>]*>`, 'i'))?.[0];
    return decode(tag?.match(/content="([^"]*)"/i)?.[1]);
  };
  const auto = title.match(/^(Brief|Map|Playlist|History|MyLens|My Lens|Industry|K-Defense|Kitchen|Live|Archive)\s*(\[[\d.]+\]\s*)?:/i)?.[1]
    || (/KOSPI|Korea Markets/.test(title) ? 'KOSPI' : '글');
  const name = link.split('?')[0].replace(/\/$/, '').split('/').pop();
  return {
    slug: link, link, category: category || auto.replace('My Lens', 'MyLens'),
    date: date || html.match(/"datePublished":"(\d{4}-\d{2}-\d{2})/)?.[1] || '',
    title: title || og('title') || name.replace(/-/g, ' '),
    image: image || og('image'), summary: og('description'), html: ''
  };
}

// (제목)[주소] 와 [제목](주소) 를 모두 인식합니다
function parse(line) {
  const a = line.match(/^\s*(?:[-*]\s+)?\((.*)\)\s*\[\s*(https?:\/\/[^\]\s]+)\s*\]\s*\|?(.*)$/);
  const b = line.match(/^\s*(?:[-*]\s+)?\[(.*)\]\(\s*(https?:\/\/[^\s]+?)\s*\)\s*\|?(.*)$/);
  const m = a || b;
  return m && { title: m[1].trim(), link: m[2], rest: m[3] };
}

let cache;
export function getPosts() {
  return cache ??= (async () => {
    const lines = fs.readFileSync('README.md', 'utf8').split(/\r?\n/).map(parse).filter(p => p?.link.includes('/p/'));
    const posts = [];
    for (let i = 0; i < lines.length; i += 4) {
      posts.push(...await Promise.all(lines.slice(i, i + 4).map(fromLink)));
      await new Promise(r => setTimeout(r, 1000));
    }
    return posts;
  })();
}
