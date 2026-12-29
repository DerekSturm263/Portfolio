import { Header } from '@/src/components';
import { PostCard } from './post-card';
import { Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';

const rssUrl = 'https://dereksturm263.hashnode.dev/rss.xml';

type HashnodePost = {
  title: string;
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
    const post = {
      title: readTag(item, 'title'),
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

    articleUrl.pathname = `${articleUrl.pathname.replace(/\/$/, '')}.md`;
    articleUrl.search = '';
    articleUrl.hash = '';

    const articleResponse = await fetch(articleUrl, { next: { revalidate: 3600 } });
    if (!articleResponse.ok) {
      throw new Error(`Failed to load Hashnode article: ${articleResponse.status} ${articleResponse.statusText}`);
    }

    const markdown = await articleResponse.text();
    return {
      ...post,
      series,
      markdown: markdown.replace(/^# [^\r\n]+\r?\n+/, '')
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

          <Stack spacing={3}>
            {posts.length > 0 ? posts.map((post) => {
              const publishedDate = new Date(post.publishedAt);
              const formattedDate = Number.isNaN(publishedDate.getTime())
                ? null
                : new Intl.DateTimeFormat('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    timeZone: 'UTC'
                  }).format(publishedDate);

              return (
                <PostCard
                  key={post.url}
                  title={post.title}
                  series={post.series}
                  url={post.url}
                  publishedDate={formattedDate}
                  markdown={post.markdown}
                />
              );
            }) : (
              <Typography
                variant='body1'
              >
                There are no news posts yet. Stay tuned!
              </Typography>
            )}
          </Stack>
        </Stack>

        <br />
        <br />
      </main>
    </div>
  );
}
