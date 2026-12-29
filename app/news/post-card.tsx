'use client';

import { Card, CardActionArea, CardContent, Chip, Stack, Typography } from '@mui/material';

export function PostCard({ title, description, series, url, publishedDate }: {
  title: string;
  description: string;
  series: string | null;
  url: string;
  publishedDate: string | null;
}) {
  return (
    <Card
      sx={{
        transition: (theme) => theme.transitions.create('transform'),
        '&:hover': { transform: 'translateY(-4px)' },
        borderRadius: '5px',
        boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.1)'
      }}
    >
      <CardActionArea
        component='a'
        href={url}
        target='_blank'
        rel='noopener noreferrer'
        aria-label={`Read ${title} on Hashnode`}
        sx={{ color: 'inherit', textAlign: 'left' }}
      >
        <CardContent>
          <Stack spacing={1.5}>
            <Stack direction='row' alignItems='center' spacing={2}>
              {publishedDate && (
                <Typography variant='body2' color='text.secondary'>
                  {publishedDate}
                </Typography>
              )}

              {series && (
                <Chip
                  label={
                    <Typography variant='body2'>
                      {series}
                    </Typography>
                  }
                  size='small'
                  sx={{ ml: 'auto' }}
                />
              )}
            </Stack>

            <Typography variant='h5'>
              {title}
            </Typography>

            {description && (
              <Typography
                variant='body1'
                color='text.secondary'
                sx={{
                  display: '-webkit-box',
                  WebkitBoxOrient: 'vertical',
                  WebkitLineClamp: 3,
                  lineClamp: 3,
                  lineHeight: 1.5,
                  maxHeight: '4.5em',
                  overflow: 'hidden'
                }}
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
