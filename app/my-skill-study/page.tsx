import { Header, MediaGallery } from '@/src/components';
import { Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Skill Study',
  description: 'Learn and practice any skill using a hand-curated self-paced online curriculum.'
}

export default async function Page() {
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
            title='My Skill Study'
            description='Learn and practice any skill using a hand-curated self-paced online curriculum.'
            icon=''
            links={[
              { icon: <></>, text: 'Go to Website', link: 'https://myskillstudy.com/' }
            ]}
          />

          <Stack
            spacing={2}
          >
            <Typography
              variant='h3'
            >
              About
            </Typography>

            <Typography
              variant='body1'
            >
              MySkillStudy.com is a website that lets users easily take and create online courses in a completely interactive and self-paced environment. Instead of following along with videos, users interact directly with the website with a number of components. Includes components like "Fill-in-the-Blanks", "Sort", "Categorize", "Calculator", "IDE", "Draw", and more.
            </Typography>
          </Stack>

          <MediaGallery
            images={[]}
          />

          <br />
          <br />
        </Stack>
      </main>
    </div>
  );
}
