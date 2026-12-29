import { Header } from '@/src/components';
import { NewsFeed } from './news-feed';
import { Stack, Toolbar } from '@mui/material';
import { Metadata } from 'next';

const rssUrl = 'https://dereksturm263.hashnode.dev/rss.xml';

type HashnodePost = {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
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

function parsePosts(xml: string): HashnodePost[] {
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

async function getPosts() {
  const response = await fetch(rssUrl, { next: { revalidate: 3600 } });
  if (!response.ok) {
    throw new Error(`Failed to load Hashnode RSS feed: ${response.status} ${response.statusText}`);
  }

  const posts = parsePosts(await response.text());
  return Promise.all(posts.map(async (post) => {
    const articleUrl = new URL(post.url);
    if (articleUrl.protocol !== 'https:' || articleUrl.hostname !== 'dereksturm263.hashnode.dev') {
      throw new Error(`Unexpected Hashnode article URL: ${post.url}`);
    }

    const pageResponse = await fetch(articleUrl, { next: { revalidate: 3600 } });
    if (!pageResponse.ok) {
      throw new Error(`Failed to load Hashnode article page: ${pageResponse.status} ${pageResponse.statusText}`);
    }

    const articleHtml = await pageResponse.text();
    const seriesMatch = articleHtml.match(
      /<a\b[^>]*href="(?:https:\/\/[^"]+)?\/series\/[^"]+"[^>]*>[\s\S]*?<span[^>]*>\s*Part of series\s*<\/span>\s*<span[^>]*>([\s\S]*?)<\/span>[\s\S]*?<\/a>/i
    );
    const series = seriesMatch
      ? decodeXml(seriesMatch[1].replace(/<[^>]*>/g, '').trim())
      : null;

    return {
      ...post,
      series
    };
  }));
}

export const metadata: Metadata = {
  title: 'News',
  description: 'Read recent updates and announcements from Derek Sturm.'
}

export default async function Page() {
  const posts = await getPosts();

  return (
    <div>
      <main>
        <Toolbar />
      
        <Stack
          spacing={8}
          px={8}
          marginTop='10vh'
        >
          <Header
            title='News'
            description='Check out the latest news on any of the products on this website.'
            icon=''
            links={[]}
          />

          <NewsFeed
            posts={posts.map((post) => {
              const publishedDate = new Date(post.publishedAt);
              const formattedDate = Number.isNaN(publishedDate.getTime())
                ? null
                : new Intl.DateTimeFormat('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    timeZone: 'UTC'
                  }).format(publishedDate);

              return { ...post, publishedDate: formattedDate };
            })}
          />
        </Stack>

        <br />
        <br />
      </main>
    </div>
  );
}
