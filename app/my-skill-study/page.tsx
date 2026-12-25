import { Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';
import { Chips } from '../../src/chips';

export const metadata: Metadata = {
  title: 'MySkillStudy.com',
  description: 'Learn and practice any skill using a hand-curated self-paced online curriculum.'
}

export default async function Page() {
  return (
    <div>
      <main>
        <Toolbar />

        <Stack
          spacing={12}
          px={8}
          marginTop='10vh'
        >
          <Stack
            direction='row'
            sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <Stack
              spacing={2}
            >
              <Typography
                variant='h1'
              >
                MySkillStudy.com
              </Typography>

              <Typography
                variant='body1'
              >
                Learn and practice any skill using a hand-curated self-paced online curriculum.
              </Typography>

              <Chips
                values={[
                  { text: 'Go to Website', link: 'https://myskillstudy.com/' }
                ]}
              />
            </Stack>
          </Stack>

          <br />
          <br />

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

          <br />
          <br />
        </Stack>
      </main>
    </div>
  );
}
