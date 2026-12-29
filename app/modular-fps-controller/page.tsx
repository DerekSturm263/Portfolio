import { List, ListItem, ListItemText, Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';
import { Background, Header, MediaGallery } from '@/src/components';
import { UnityIcon } from '@/src/icons';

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
        <Background
          url='/modular-fps-controller/images/modular-fps-controller-background.png'
        />

        <Toolbar />

        <Stack
          spacing={16}
          px={8}
          marginTop='10vh'
        >
          <Header
            title='Modular FPS Controller'
            description='Effortlessly add modular first-person characters to your Unity game with support for thousands of unique features.'
            icon='/modular-fps-controller/images/modular-fps-controller-icon.png'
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
