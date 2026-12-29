import { List, ListItem, ListItemText, Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';
import { Background, Header, MediaGallery, Section } from '@/src/components';
import { DiscordIcon, TopGGIcon } from '@/src/icons';
import { BugReport, Comment } from '@mui/icons-material';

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
        <Background
          url='/snowbot/images/snowbot-background.png'
        />

        <Toolbar />

        <Stack
          spacing={16}
          px={8}
          marginTop='10vh'
        >
          <Header
            title='Snowbot'
            description='Snowball fight! This bot adds the ability to collect and throw snow at server members!'
            icon='/snowbot/images/snowbot-icon.png'
            links={[
              { icon: <DiscordIcon />, text: 'Add to Server', link: 'https://discord.com/discovery/applications/1051258033931563118' },
              { icon: <DiscordIcon />, text: 'Join Support Server', link: 'https://discord.gg/jrzcKRRxAg' },
              { icon: <TopGGIcon />, text: 'View on Top.gg', link: 'https://top.gg/bot/1051258033931563118' },
              { icon: <Comment />, text: 'Feature Request', link: 'https://sk-studios.atlassian.net/jira/software/form/31509e68-4740-4bf7-bb37-24eda6da691f?atlOrigin=eyJpIjoiZThkNzYxODY1MjIxNDhlYTg1ZTI3OWYxODkxYjVkNGUiLCJwIjoiaiJ9' },
              { icon: <BugReport />, text: 'Bug Report', link: 'https://sk-studios.atlassian.net/jira/software/form/f37526b9-8d4e-454c-9997-d6a58d8e8c8c?atlOrigin=eyJpIjoiN2QwYTY0YmM3ZDBhNGM2NGJiYzM5ZGNhMTNiNzhjMjgiLCJwIjoiaiJ9' }
            ]}
            badge='https://github.com/Storm-King-Studios/Snowbot/actions/workflows/pull-main.yml/badge.svg'
          />

          <Section
            title='About'
          >
            <Typography
              variant='body1'
            >
              Snowbot adds snowball fights to your server to increase engagement. Users can collect and throw snowballs, build snow structures that block incoming hits, raise pets that give bonuses, give gifts to other users, earn achievements, and more! Snowbot is a great way to give your server a festive twist over the Winter season (or to keep some of that Winter magic once it's over).
            </Typography>
          </Section>

          <Section
            title='Commands'
          >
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
          </Section>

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
