import { Header } from '@/src/components';
import { CoolGrid } from '@/src/grid';
import { Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    template: '%s | Derek Sturm',
    default: 'Derek Sturm',
  },
  description: 'Check out different products and websites created by Derek Sturm.'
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
          <Header
            title='Home'
            description='Welcome to DerekSturm.dev. This website contains links and information about the various projects that I (Derek) have been working on.'
            icon='/favicon.ico'
            links={[]}
          />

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
