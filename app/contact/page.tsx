import { Stack, Toolbar, Typography } from '@mui/material';
import { Metadata } from 'next';
import { Chips } from '../../src/chips';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Learn how to contact me about job opportunities and projects.'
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
                Contact
              </Typography>
        
              <Typography
                variant='body1'
              >
                If you need to contact or support me, you can use any of the links below.
              </Typography>

              <Chips
                values={[
                  { text: 'Email', link: 'mailto:dereksturm263@gmail.com' },
                  { text: 'LinkedIn', link: 'https://www.linkedin.com/in/derek-sturm/' },
                  { text: 'Discord', link: 'https://discord.com/users/227495406026620938' },
                  { text: 'Buy Me a Coffee', link: 'https://buymeacoffee.com/dereksturm263/' }
                ]}
              />
            </Stack>
                        
            <Image
              src="/contact/pfp.jpg"
              width={300}
              height={300}
              alt='Derek'
              style={{
                borderRadius: '25px',
                boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.1)'
              }}
            />
          </Stack>
        </Stack>
      </main>
    </div>
  );
}
