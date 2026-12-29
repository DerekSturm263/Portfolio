'use client'

import { Card, Container, Grid, Typography } from "@mui/material";
import Image from "next/image";

export function CoolGrid({ values }: { values: { label: string, image: string, link: string }[] }) {
  return (
    <Grid
      container
      spacing={4}
    >
      {values.map((value, index) => (
        <Card
          component='a'
          href={value.link}
          sx={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: '25px',
            boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.1)',
            transition: (theme) =>
              theme.transitions.create([ 'transform' ], {
                duration: theme.transitions.duration.short
              }),
            '&:hover': {
              transform: 'translateY(-4px)',
            }
          }}
          key={index}
        >
          {value.image != '' ?
            <Image
              src={value.image}
              width={250}
              height={250}
              alt='Icon'
              style={{ display: 'block' }}
            />
          :
            <Container
              sx={{
                width: '250px',
                height: '250px'
              }}
              style={{ display: 'block' }}
            />
          }

          <Typography
            variant='body1'
            sx={{
              textAlign: 'center',
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'common.white',
              backgroundColor: 'rgba(0, 0, 0, 0.75)',
              fontWeight: 700,
              height: 50
            }}
          >
            {value.label}
          </Typography>
        </Card>
      ))}
    </Grid>
  );
}