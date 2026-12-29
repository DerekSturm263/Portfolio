import { Header } from '@/src/components';
import { PostCard } from './post-card';
import { Stack, Toolbar, Typography } from '@mui/material';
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
    const description = readTag(item, 'description')
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
      
    const post = {
      title: readTag(item, 'title'),
      description,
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

  return parsePosts(await response.text());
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
                  description={post.description}
                  url={post.url}
                  publishedDate={formattedDate}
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
