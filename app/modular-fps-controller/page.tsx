import { Masonry } from '@mui/lab';
import { List, ListItem, ListItemText, Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';
import Image from 'next/image';
import { Chips } from '../../src/chips';

export const metadata: Metadata = {
  title: 'Modular FPS Controller',
  description: 'Effortlessly add modular first-person characters to your Unity game with support for thousands of unique features.'
}

export default async function Page() {
  const images = await Promise.all([
    import('./images/Screenshot 2026-10-25 235948.png'),
    import('./images/Screenshot 2026-10-25 235955.png'),
    import('./images/Screenshot 2026-10-26 000324.png'),
    import('./images/Screenshot 2026-10-26 000455.png'),
    import('./images/Screenshot 2026-10-26 110550.png'),
    import('./images/Screenshot 2026-10-26 110558.png'),
    import('./images/Screenshot 2026-10-26 140742.png'),
    import('./images/Screenshot 2026-10-26 140806.png'),
    import('./images/Screenshot 2026-10-26 140847.png'),
    import('./images/Screenshot 2026-10-26 140902.png'),
    import('./images/Screenshot 2026-10-26 142300.png'),
    import('./images/Screenshot 2026-10-26 144528.png')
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
                Modular FPS Controller
              </Typography>

              <Typography
                variant='body1'
              >
                Effortlessly add modular first-person characters to your Unity game with support for thousands of unique features.
              </Typography>

              <Chips
                values={[
                  { text: 'View on Asset Store', link: '' }
                ]}
              />
            </Stack>

            <Image
              src="/modular-fps-controller/images/modular-fps-controller-icon.png"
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
              Modular FPS Controller adds 4 new components and 1 new scriptable object to make adding first-person characters to your game as easy as possible. With these, adding custom features (like dashing, ground pounding, etc.) can be done without writing special code and works out-of-the-box with local multiplayer setups using the new Unity Input System.
            </Typography>
            
            <br />
            
            <Typography
              variant='body1'
            >
              Features:
            </Typography>

            <List
              dense={true}
            >
              <ListItem>
                <ListItemText
                  primary='First-Person Character Scriptable Object: Connects to a First-Person Controller component to make a character controllable. Has settings for the different states your character can be in (such as walking, running, and swimming), and actions they can perform (such as dashing, bursting, etc.).'
                />
              </ListItem>
                
              <ListItem>
                <ListItemText
                  primary='First-Person Controller Component: Add to a GameObject to give it the ability to be controlled. This works with local multiplayer and supports any number of local players.'
                />
              </ListItem>
                
              <ListItem>
                <ListItemText
                  primary='Pick-Up Component: Allows a GameObject to be picked up by a GameObject with a First-Person Controller component.'
                />
              </ListItem>
                
              <ListItem>
                <ListItemText
                  primary='Interactable Component: Allows a GameObject to be interacted with by a GameObject with a First-Person Controller component.'
                />
              </ListItem>
                
              <ListItem>
                <ListItemText
                  primary='Audio Material Component: Allows different surfaces to emit different sounds when walked on/landed on by a GameObject with a First-Person Controller component.'
                />
              </ListItem>
            </List>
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
