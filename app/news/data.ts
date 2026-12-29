const rssUrl = 'https://dereksturm263.hashnode.dev/rss.xml';

type RssPost = {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
};

export type HashnodePost = RssPost & {
  series: string | null;
};

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (entity, code: string) => {
      if (code[0] === '#') {
        const numeric = code[1].toLowerCase() === 'x'
          ? Number.parseInt(code.slice(2), 16)
          : Number.parseInt(code.slice(1), 10);

        return Number.isInteger(numeric) && numeric >= 0 && numeric <= 0x10ffff
          ? String.fromCodePoint(numeric)
          : entity;
      }

      const entities: Record<string, string> = {
        amp: '&',
        lt: '<',
        gt: '>',
        quot: '"',
        apos: "'"
      };

      return entities[code.toLowerCase()] ?? entity;
    });
}

function readTag(xml: string, tag: string) {
  const match = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return match ? decodeXml(match[1]).trim() : '';
}

function parsePosts(xml: string): RssPost[] {
  const channel = xml.match(/<channel(?:\s[^>]*)?>([\s\S]*?)<\/channel>/i);
  if (!channel) {
    throw new Error('Hashnode RSS feed did not contain a channel.');
  }

  return Array.from(channel[1].matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi), ([, item]) => {
    const articleContent = readTag(item, 'content:encoded');
    const description = (articleContent || readTag(item, 'description'))
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const post = {
      title: readTag(item, 'title'),
      description: description.length > 500
        ? `${description.slice(0, 500).trimEnd()}...`
        : description,
      url: readTag(item, 'link'),
      publishedAt: readTag(item, 'pubDate')
    };

    if (!post.title || !post.url) {
      throw new Error('Hashnode RSS feed contained a post without a title or URL.');
    }

    return post;
  });
}

async function getPostsFromRss() {
  const response = await fetch(rssUrl, { next: { revalidate: 3600 } });
  if (!response.ok) {
    throw new Error(`Failed to load Hashnode RSS feed: ${response.status} ${response.statusText}`);
  }

  return parsePosts(await response.text());
}

async function addSeries(post: RssPost): Promise<HashnodePost> {
  const articleUrl = new URL(post.url);
  if (articleUrl.protocol !== 'https:' || articleUrl.hostname !== 'dereksturm263.hashnode.dev') {
    throw new Error(`Unexpected Hashnode article URL: ${post.url}`);
  }

  const response = await fetch(articleUrl, { next: { revalidate: 3600 } });
  if (!response.ok) {
    throw new Error(`Failed to load Hashnode article page: ${response.status} ${response.statusText}`);
  }

  const articleHtml = await response.text();
  const seriesMatch = articleHtml.match(
    /<a\b[^>]*href="(?:https:\/\/[^"]+)?\/series\/[^"]+"[^>]*>[\s\S]*?<span[^>]*>\s*Part of series\s*<\/span>\s*<span[^>]*>([\s\S]*?)<\/span>[\s\S]*?<\/a>/i
  );
  const series = seriesMatch
    ? decodeXml(seriesMatch[1].replace(/<[^>]*>/g, '').trim())
    : null;

  return { ...post, series };
}

export async function getNewsPosts() {
  const posts = await getPostsFromRss();
  return Promise.all(posts.map(addSeries));
}

export async function getLatestNewsPost() {
  const posts = await getPostsFromRss();
  const latestPost = [ ...posts ].sort((first, second) =>
    Date.parse(second.publishedAt) - Date.parse(first.publishedAt)
  )[0];

  return latestPost ? addSeries(latestPost) : null;
}

export function formatPublishedDate(publishedAt: string) {
  const date = new Date(publishedAt);
  return Number.isNaN(date.getTime())
    ? null
    : new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC'
      }).format(date);
}
