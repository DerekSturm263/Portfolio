import { Header } from '@/src/components';
import { Section } from '@/src/components';
import { CoolGrid } from '@/src/grid';
import { Link, Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';
import { getLatestNewsPost, formatPublishedDate } from './news/data';
import { PostCard } from './news/post-card';

export const metadata: Metadata = {
  title: {
    template: '%s | Derek Sturm',
    default: 'Derek Sturm',
  },
  description: 'Check out different products and websites created by Derek Sturm.'
}

export default async function Page() {
  const latestPost = await getLatestNewsPost();

  return (
    <div>
      <main>
        <Toolbar />

        <Stack
          spacing={16}
          px={8}
          marginTop='10vh'
        >
          <Header
            title='Home'
            description='Welcome to DerekSturm.dev. This website contains links and information about the various projects that I (Derek) have been working on.'
            icon='/favicon.ico'
            links={[]}
          />

          <Section
            title='Latest News'
          >
            {latestPost ? (
              <PostCard
                title={latestPost.title}
                description={latestPost.description}
                series={latestPost.series}
                url={latestPost.url}
                publishedDate={formatPublishedDate(latestPost.publishedAt)}
              />
            ) : (
              <Typography
                variant='body1'
              >
                There are no news posts yet.
              </Typography>
            )}

            <Link
              href='/news'
              color='primary.light'
            >
              See all news
            </Link>
          </Section>

          <Section
            title='Products'
          >
            <CoolGrid
              values={[
                { label: 'Fusion Fighters', image: '/fusion-fighters/images/fusion-fighters-icon.png', link: '/fusion-fighters' },
                { label: 'Modular FPS Controller', image: '/modular-fps-controller/images/modular-fps-controller-icon.png', link: '/modular-fps-controller' },
                { label: 'My Skill Study', image: '', link: '/my-skill-study' },
                { label: 'Procedural Map Generator', image: '', link: '/procedural-map-generator' },
                { label: 'Snowbot', image: '/snowbot/images/snowbot-icon.png', link: '/snowbot' }
              ]}
            />
          </Section>
        </Stack>
        
        <br />
        <br />
      </main>
    </div>
  );
}
