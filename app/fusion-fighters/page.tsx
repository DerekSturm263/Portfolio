import { Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';
import { Background, Header, MediaGallery } from '@/src/components';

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
        <Background
          url='/fusion-fighters/images/fusion-fighters-background.png'
        />

        <Toolbar />

        <Stack
          spacing={16}
          px={8}
          marginTop='10vh'
        >
          <Header
            title='Fusion Fighters'
            description='Fight others using custom characters created from various weapons and abilities you collect over time.'
            icon='/fusion-fighters/images/fusion-fighters-icon.png'
            links={[
              { icon: <></>, text: 'Purchase on Steam', link: 'https://store.steampowered.com/app/3027040/Fusion_Fighters/' }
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
              In Fusion Fighters, instead of picking from an existing roster of characters, you unlock new weapons and abilities over time that you can use to customize your own unique characters that you can use to battle other players online or in-person. This also includes cosmetics like headwear, tops, and footwear. You can also customize colors, add decals, and more.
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
