import { Header } from '@/src/components';
import { DiscordIcon } from '@/src/icons';
import { Email, Instagram, LinkedIn, X, YouTube } from '@mui/icons-material';
import { Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about this website.'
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
            title='About Me'
            description='Welcome to DerekSturm.dev. This website contains links and information about the various projects that I (Derek) have been working on. Click any of the links below to contact me.'
            icon='/contact/pfp.jpg'
            links={[
              { icon: <Email />, text: 'Email', link: 'mailto:dereksturm263@gmail.com' },
              { icon: <LinkedIn />, text: 'LinkedIn', link: 'https://www.linkedin.com/in/derek-sturm/' },
              { icon: <X />, text: 'X', link: 'https://x.com/sturm263' },
              { icon: <Instagram />, text: 'Instagram', link: 'https://www.instagram.com/dereksturm263/' },
              { icon: <YouTube />, text: 'YouTube', link: 'https://www.youtube.com/@dereksturm263' },
              { icon: <DiscordIcon />, text: 'Discord', link: 'https://discord.com/users/227495406026620938' }
            ]}
          />

          <br />
          <br />

          <Stack
            spacing={4}
          >
            <Typography
              variant='body1'
            >
              My name's Derek and I'm a teacher from Washington State. On the side, I'm a software engineer working on multiple projects, from video games to Discord bots to websites. My goal in life is to reduce the barrier to entry for learning new things and to give people experiences they can't get anywhere else. I've been programming for over 10 years now, and only recently started publishing some of my projects. I have experience with CI/CD pipelines, Agile development, DevOps, and more.
            </Typography>
            
            <Typography
              variant='body1'
            >
              As far as programming goes, I have experience with TypeScript, JavaScript, Java, Python, HTML, CSS, C#, C, C++, and Lua. I have experience with Unity, Android Studio, Visual Studio, Rider, Google Cloud, GitHub Actions, and more. I know how to implement Generative AI text and audio using the Gemini API and have experience automating systems using Google Scripts. To sum it up, if I'm dedicated to figure something out, I will.
            </Typography>
          </Stack>

        </Stack>
      
        <br />
        <br />
      </main>
    </div>
  );
}
