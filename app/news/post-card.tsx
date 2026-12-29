'use client';

import ExpandMore from '@mui/icons-material/ExpandMore';
import { Card, CardActionArea, CardContent, Chip, Stack, Typography } from '@mui/material';
import { Box, Link } from '@mui/material';
import ReactMarkdown from 'react-markdown';
import { useId, useState } from 'react';

export function PostCard({ title, series, url, publishedDate, markdown }: {
  title: string;
  series: string | null;
  url: string;
  publishedDate: string | null;
  markdown: string;
}) {
  const [ expanded, setExpanded ] = useState(false);
  const contentId = useId();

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
        component='button'
        type='button'
        onClick={() => setExpanded((isExpanded) => !isExpanded)}
        aria-expanded={expanded}
        aria-controls={contentId}
        sx={{ color: 'inherit', textAlign: 'left' }}
      >
        <CardContent>
          <Stack direction='row' justifyContent='space-between' alignItems='flex-start' spacing={2}>
            <Stack spacing={1} sx={{ flexGrow: 1 }}>
              {(publishedDate || series) && (
                <Stack direction='row' alignItems='center' spacing={2}>
                  {publishedDate && (
                    <Typography
                      variant='body2'
                      color='text.secondary'
                    >
                      {publishedDate}
                    </Typography>
                  )}

                  {series && (
                    <Chip
                      label={
                        <Typography
                          variant='body2'
                        >
                          {series}
                        </Typography>
                      }
                      size='small'
                      sx={{ ml: 'auto' }}
                    />
                  )}
                </Stack>
              )}

              <Typography
                variant='h5'
              >
                {title}
              </Typography>
            </Stack>

            <ExpandMore
              aria-hidden='true'
              sx={{
                flexShrink: 0,
                transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 150ms ease'
              }}
            />
          </Stack>
        </CardContent>
      </CardActionArea>

      <CardContent
        sx={{ borderTop: 1, borderColor: 'divider' }}
      >
        <Box
          id={contentId}
          sx={{
            display: expanded ? 'block' : '-webkit-box',
            WebkitBoxOrient: 'vertical',
            WebkitLineClamp: expanded ? 'unset' : 2,
            overflow: expanded ? 'visible' : 'hidden',
            '& > :first-of-type': { mt: 0 },
            '& h1, & h2, & h3': { mt: 3, mb: 1 },
            '& p': { my: 1.5 },
            '& img': { maxWidth: '100%', height: 'auto' },
            '& pre': { overflowX: 'auto' }
          }}
        >
          <ReactMarkdown>{markdown}</ReactMarkdown>
        </Box>
      </CardContent>

      <CardContent
        sx={{ pt: 0 }}
      >
        <Link
          href={url}
          target='_blank'
          rel='noopener noreferrer'
          color='primary.light'
        >
          Join the Discussion on Hashnode
        </Link>
      </CardContent>
    </Card>
  );
}
