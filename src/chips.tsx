'use client'

import { Chip, Stack, Typography } from "@mui/material";

export function Chips({ values }: { values: { icon: React.ReactElement, text: string, link: string }[] }) {
  return (
    <Stack
      direction='row'
      spacing={2}
      useFlexGap
      sx={{ flexWrap: 'wrap' }}
    >
      {values.map((value, index) => (
        <Chip
          component='a'
          href={value.link}
          target="_blank" 
          rel="noopener noreferrer"
          clickable
          color='secondary'
          icon={value.icon}
          sx={{
            padding: 2,
            transition: (theme) =>
              theme.transitions.create([ 'transform' ], {
                duration: theme.transitions.duration.short
              }),
            '&:hover': {
              transform: 'translateY(-4px)',
            }
          }}
          label={
            <Typography
              variant='body2'
            >
              {value.text}
            </Typography>
          }
          key={index}
        />
      ))}
    </Stack>
  )
}