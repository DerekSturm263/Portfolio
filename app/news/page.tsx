import { Header } from '@/src/components';
import { NewsFeed } from './news-feed';
import { Stack, Toolbar } from '@mui/material';
import { Metadata } from 'next';
import { formatPublishedDate, getNewsPosts } from './data';

export const metadata: Metadata = {
  title: 'News',
  description: 'Read recent updates and announcements from Derek Sturm.'
}

export default async function Page() {
  const posts = await getNewsPosts();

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
              return { ...post, publishedDate: formatPublishedDate(post.publishedAt) };
            })}
          />
        </Stack>

        <br />
        <br />
      </main>
    </div>
  );
}
