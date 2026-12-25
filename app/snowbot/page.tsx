import { Masonry } from '@mui/lab';
import { List, ListItem, ListItemText, Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';
import Image from 'next/image';
import { Chips } from '../../src/chips';

export const metadata: Metadata = {
  title: 'Snowbot',
  description: 'Snowball fight! This bot adds the ability to collect and throw snow at server members!'
}

export default async function Page() {
  const images = await Promise.all([
    import('./images/Screenshot 2026-12-24 215512.png'),
    import('./images/Screenshot 2026-12-24 215534.png'),
    import('./images/Screenshot 2026-12-24 215607.png'),
    import('./images/Screenshot 2026-12-24 215617.png'),
    import('./images/Screenshot 2026-12-24 215633.png'),
    import('./images/Screenshot 2026-12-24 215653.png'),
    import('./images/Screenshot 2026-12-24 215712.png'),
    import('./images/Screenshot 2026-12-24 215723.png'),
    import('./images/Screenshot 2026-12-24 215734.png'),
    import('./images/Screenshot 2026-12-24 215805.png'),
    import('./images/Screenshot 2026-12-24 215820.png'),
    import('./images/Screenshot 2026-12-24 215843.png'),
    import('./images/Screenshot 2026-12-24 215947.png')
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
                Snowbot
              </Typography>

              <Typography
                variant='body1'
              >
                Snowball fight! This bot adds the ability to collect and throw snow at server members!
              </Typography>

              <Chips
                values={[
                  { text: 'Add to Server', link: 'https://discord.com/discovery/applications/1051258033931563118' },
                  { text: 'Join Support Server', link: 'https://discord.gg/jrzcKRRxAg' },
                  { text: 'View on Top.gg', link: 'https://top.gg/bot/1051258033931563118' }
                ]}
              />
            </Stack>

            <Image
              src="/snowbot/images/snowbot-icon.png"
              width={300}
              height={300}
              alt='Snowbot Discord icon'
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
              Snowbot adds snowball fights to your server to increase engagement. Users can collect and throw snowballs, build snow structures that block incoming hits, raise pets that give bonuses, give gifts to other users, earn achievements, and more! Snowbot is a great way to give your server a festive twist over the Winter season (or to keep some of that Winter magic once it's over).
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
                  primary='Collect snow with /collect'
                />
              </ListItem>
                
              <ListItem>
                <ListItemText
                  primary='Throw snowballs with /throw'
                />
              </ListItem>
                
              <ListItem>
                <ListItemText
                  primary='Create snow buildings with /build'
                />
              </ListItem>
                
              <ListItem>
                <ListItemText
                  primary='Raise pets with /pets'
                />
              </ListItem>
                
              <ListItem>
                <ListItemText
                  primary='Give gifts with /gift'
                />
              </ListItem>
                
              <ListItem>
                <ListItemText
                  primary='Manage items with /inventory'
                />
              </ListItem>
                
              <ListItem>
                <ListItemText
                  primary='Check the weather with /forecast'
                />
              </ListItem>
                
              <ListItem>
                <ListItemText
                  primary='Check the leaderboard with /leaderboard'
                />
              </ListItem>
                
              <ListItem>
                <ListItemText
                  primary='Check achievements with /achievements'
                />
              </ListItem>
                
              <ListItem>
                <ListItemText
                  primary='Work together towards hitting server goals'
                />
              </ListItem>
                
              <ListItem>
                <ListItemText
                  primary='And much more!'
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
