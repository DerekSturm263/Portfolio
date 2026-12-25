import { Masonry } from '@mui/lab';
import { Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';
import Image from 'next/image';
import { Chips } from '../../src/chips';

export const metadata: Metadata = {
  title: 'Fusion Fighters',
  description: 'Fight others using custom characters created from various weapons and abilities you collect over time.'
}

export default async function Page() {
  const images = await Promise.all([
    import('./images/SV1x8e.png'),
    import('./images/Zta5k8.png'),
    import('./images/gPI2+W.png'),
    import('./images/vy_TlY.png'),
    import('./images/wMh0iz.png')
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
                Fusion Fighters
              </Typography>

              <Typography
                variant='body1'
              >
                Fight others using custom characters created from various weapons and abilities you collect over time.
              </Typography>

              <Chips
                values={[
                  { text: 'Buy on Steam', link: 'https://store.steampowered.com/app/3027040/Fusion_Fighters/' }
                ]}
              />
            </Stack>

            <Image
              src="/fusion-fighters/images/fusion-fighters-icon.png"
              width={300}
              height={300}
              alt='Modular FPS Controller Unity Asset Store icon'
              style={{
                borderRadius: '25px',
                boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.1)'
              }}
            />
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
              In Fusion Fighters, instead of picking from an existing roster of characters, you unlock new weapons and abilities over time that you can use to customize your own unique characters that you can use to battle other players online or in-person. This also includes cosmetics like headwear, tops, and footwear. You can also customize colors, add decals, and more.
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
