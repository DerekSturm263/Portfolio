'use client';

import { Card, CardActionArea, CardContent, Stack, Typography } from '@mui/material';

export function PostCard({ title, description, url, publishedDate }: {
  title: string;
  description: string;
  url: string;
  publishedDate: string | null;
}) {
  return (
    <Card
      sx={{
        transition: (theme) => theme.transitions.create('transform'),
        '&:hover': { transform: 'translateY(-4px)' }
      }}
    >
      <CardActionArea
        component='a'
        href={url}
        target='_blank'
        rel='noopener noreferrer'
        sx={{ color: 'inherit', textDecoration: 'none' }}
      >
        <CardContent>
          <Stack
            spacing={1}
          >
            {publishedDate && (
              <Typography
                variant='body2'
                color='text.secondary'
              >
                {publishedDate}
              </Typography>
            )}

            <Typography
              variant='h5'
            >
              {title}
            </Typography>
            
            {description && (
              <Typography
                variant='body1'
                color='text.secondary'
              >
                {description}
              </Typography>
            )}
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
