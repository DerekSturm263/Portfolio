import { Header, Section } from '@/src/components';
import { DiscordIcon } from '@/src/icons';
import { Email, GitHub, Instagram, LinkedIn, X, YouTube } from '@mui/icons-material';
import { Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Me',
  description: 'Learn more about this website.'
}

export default async function Page() {
  return (
    <div>
      <main>
        <Toolbar />

        <Stack
          spacing={16}
          px={8}
          marginTop='10vh'
        >
          <Header
            title='About Me'
            description='Welcome to DerekSturm.dev. This website acts as a living resume/portfolio and contains links to all projects I have worked on. Click any of the links below to contact or follow me. My inbox is always open to requests and feedback.'
            icon='/favicon.ico'
            links={[
              { icon: <Email />, text: 'Email', link: 'mailto:dereksturm263@gmail.com' },
              { icon: <LinkedIn />, text: 'LinkedIn', link: 'https://www.linkedin.com/in/derek-sturm/' },
              { icon: <X />, text: 'X', link: 'https://x.com/sturm263' },
              { icon: <Instagram />, text: 'Instagram', link: 'https://www.instagram.com/dereksturm263/' },
              { icon: <YouTube />, text: 'YouTube', link: 'https://www.youtube.com/@dereksturm263' },
              { icon: <GitHub />, text: 'GitHub', link: 'https://github.com/DerekSturm263' },
              { icon: <DiscordIcon />, text: 'Discord', link: 'https://discord.com/users/227495406026620938' }
            ]}
          />

          <Section
            title='Summary'
          >
            <Typography
              variant='body1'
            >
              Hi! My name's Derek, I'm a teacher from Washington state who runs a Video Game Production class at Sno-Isle TECH Skills Center. When I'm not teaching, I'm working on projects of my own. I enjoy making websites, video games, and Discord bots especially (although I have also tinkered with Minecraft mods and Android apps). I love what I do and hope to be able to be a full-time self-employed software engineer one day.
            </Typography>
          </Section>

          <Section
            title='Work History'
          >
            <Typography
              variant='body1'
            >
              From 2023 - 2027, I worked at Sno-Isle TECH Skills Center. They are one of the many CTE Skills Centers in the state that offers a "Video Game" program, and I feel like ours is very unique. Since working there, I have implemented a full project-based curriculum and taught students incredible Unity, GitHub, and Project Management skills. When students graduate from my class (11th and 12th grade), they have skills that some computer science college students don't have. I am incredibly proud of the work they've done and am always happy to see them excel in the workforce.
            </Typography>
            
            <Typography
              variant='body1'
            >
              Before Sno-Isle, I worked a code tutoring job at Code Ninjas. This was a lot of fun and led to my lifetime love of teaching people how to code.
            </Typography>
          </Section>

          <Section
            title='Volunteer History'
          >
            <Typography
              variant='body1'
            >
              Since 2024, I've been involved with Seattle Indies, a local game development community focused around helping indepedent game developers share their games and get jobs in the industry. I've helped run regular events for them, including a monthly board game meetup. The biggest event I run for them is their annual Halloween party, which grows in size every year. I am beyond excited to continue organizing events for them and help aspiring game developers find community.
            </Typography>

            <Typography
              variant='body1'
            >
              Since 2025, I've been involved with the Millenial Social Club, a Bellevue-based group focused on helping build community through board games and other social events. I co-host their weekly Sunday board game meetup and have previously hosted their weekly trivia meetup. I thoroughly enjoy meeting new people through these events and helping others make new friends.
            </Typography>

            <Typography
              variant='body1'
            >
              Since 2026, I've been involved with GeekFest West, an organization which puts together an annual convention related to all things "geeky". Their convention includes cosplayers, an arcade room, an artist alley, and more. I'm in charge of getting high school Video Game programs involved to help students showcase their games to the general public. I also attend board meetings to help decide the overall direction of the convention.
            </Typography>
          </Section>
        </Stack>
      
        <br />
        <br />
      </main>
    </div>
  );
}
