import { CoolGrid } from '@/src/grid';
import { Card, Grid, Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: {
    template: '%s | DerekSturm.dev',
    default: 'DerekSturm.dev',
  },
  description: 'Check out different products created by Derek Sturm.'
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
                Home
              </Typography>

              <Typography
                variant='body1'
                >
                Welcome to DerekSturm.dev. This website contains links and information about the various projects that I (Derek) have been working on.
              </Typography>
            </Stack>
          </Stack>

          <br />
          <br />

          <Stack>
            <Typography
              variant='h3'
            >
              Products
            </Typography>

            <br />

            <CoolGrid
              values={[
                { label: 'Fusion Fighters', image: '/fusion-fighters/images/fusion-fighters-icon.png', link: '/fusion-fighters' },
                { label: 'Snowbot', image: '/snowbot/images/snowbot-icon.png', link: '/snowbot' },
                { label: 'Modular FPS Controller', image: '/modular-fps-controller/images/modular-fps-controller-icon.png', link: '/modular-fps-controller' }
              ]}
            />
          </Stack>
        </Stack>
        
        <br />
        <br />
      </main>
    </div>
  );
}
