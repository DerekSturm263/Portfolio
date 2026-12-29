import { Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';
import { Background, Header, MediaGallery } from '@/src/components';
import { UnityIcon } from '@/src/icons';

export const metadata: Metadata = {
  title: 'Procedural Map Generator',
  description: 'Effortlessly create top-down 2D procedurally-generated maps for your game with support for custom tiles and entities.'
}

export default async function Page() {
  const images = await Promise.all([
    import('./images/Screenshot 2026-11-10 133209.png'),
    import('./images/Screenshot 2026-11-10 180052.png'),
    import('./images/Screenshot 2026-11-11 132529.png'),
  ]);

  return (
    <div>
      <main>
        <Background
          url='/procedural-map-generator/images/procedural-map-generator-background.png'
        />

        <Toolbar />

        <Stack
          spacing={16}
          px={8}
          marginTop='10vh'
        >
          <Header
            title='Procedural Map Generator'
            description='Effortlessly create top-down 2D procedurally-generated maps for your game with support for custom tiles and entities.'
            icon=''
            links={[
              { icon: <UnityIcon />, text: 'Purchase on Unity Asset Store', link: '' }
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
              Procedural Map Generator adds a component and 2 scriptable objects for generating top-down procedural maps. These maps can output to any function, meaning they can be used with Unity's tilemap system or any custom tile system you may be using. Rooms are created in a unique way that allow them to be specially designed while still having lots of procedural variation.
            </Typography>
          </Stack>

          <MediaGallery
            images={images}
          />

          <br />
          <br />
        </Stack>
      </main>
    </div>
  );
}
