import { Masonry } from '@mui/lab';
import { Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';
import Image from 'next/image';
import { Chips } from '../../src/chips';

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
                Procedural Map Generator
              </Typography>

              <Typography
                variant='body1'
              >
                Effortlessly create top-down 2D procedurally-generated maps for your game with support for custom tiles and entities.
              </Typography>

              <Chips
                values={[
                  { text: 'View on Asset Store', link: '' }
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
              Procedural Map Generator adds a component and 2 scriptable objects for generating top-down procedural maps. These maps can output to any function, meaning they can be used with Unity's tilemap system or any custom tile system you may be using. Rooms are created in a unique way that allow them to be specially designed while still having lots of procedural variation.
            </Typography>
          </Stack>

          <Stack>
            <Typography
              variant='h3'
            >
              Media
            </Typography>

            <br />

            <Masonry
              columns={4}
              spacing={3}
            >
              {images.map(({ default: image }, index) =>
                <Image
                  src={image}
                  width={image.width}
                  height={image.height}
                  alt={`Snowbot screenshot ${index + 1}`}
                  key={image.src}
                  style={{
                    height: 'auto',
                    borderRadius: 10,
                    boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.35)'
                  }}
                />
              )}
            </Masonry>
          </Stack>
        </Stack>
      </main>
    </div>
  );
}
