'use client'

import { AppBar, Button, Menu, MenuItem, Stack, Toolbar, Typography } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./theme";
import Link from "next/link";
import React, { useState } from "react";
import { Climate_Crisis, Signika } from 'next/font/google';

const climateCrisis = Climate_Crisis({
  subsets: [ 'latin' ],
  variable: '--font-climate-crisis',
  axes: [ 'YEAR' ]
});

const signika = Signika({
  weight: '700',
  subsets: [ 'latin' ],
  display: 'swap',
  variable: '--font-signika'
});

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${signika.variable} ${climateCrisis.variable}`}
    >
      <body
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.25))`,
          backgroundAttachment: 'fixed'
        }}
      >
        <ThemeProvider
          theme={theme}
        >
          <CssBaseline />
          
          <header>
            <TopBar />
          </header>

          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

function TopBar() {
  const [ anchorEl, setAnchorEl ] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: 'rgba(0, 0, 0, 0.001)',
        boxShadow: 'none',
        backdropFilter: 'blur(12px)'
      }}
    >
      <Toolbar
        sx={{ display: 'flex', justifyContent: 'space-between', marginX: 5 }}
      >
        <Link
          href="/"
          style={{ textDecoration: 'none' }}
        >
          <Typography
            variant="h6"
            sx={{
              transition: (theme) =>
                theme.transitions.create([ 'transform' ], {
                  duration: theme.transitions.duration.short
                }),
              '&:hover': {
                transform: 'translateY(-4px)',
              }
            }}
          >
            DerekSturm.dev
          </Typography>
        </Link>

        <Stack
          direction='row'
          spacing={1}
        >
          <Button
            variant='text'
            href='/about'
            sx={{
              textTransform: 'capitalize',
              transition: (theme) =>
                theme.transitions.create([ 'transform' ], {
                  duration: theme.transitions.duration.short
                }),
              '&:hover': {
                transform: 'translateY(-4px)',
              }
            }}
          >
            <Typography
              variant="subtitle1"
            >
              About
            </Typography>
          </Button>

          <Button
            variant='text'
            onClick={handleClick}
            sx={{
              textTransform: 'capitalize',
              transition: (theme) =>
                theme.transitions.create([ 'transform' ], {
                  duration: theme.transitions.duration.short
                }),
              '&:hover': {
                transform: 'translateY(-4px)',
              }
            }}
          >
            <Typography
              variant="subtitle1"
            >
              Products
            </Typography>
          </Button>

          <Menu
            id='products-menu'
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
          >
            <MenuItem
              component='a'
              href="/fusion-fighters"
            >
              Fusion Fighters
            </MenuItem>
            
            <MenuItem
              component='a'
              href="/modular-fps-controller"
            >
              Modular FPS Controller
            </MenuItem>
            
            <MenuItem
              component='a'
              href="/my-skill-study"
            >
              MySkillStudy.com
            </MenuItem>
            
            <MenuItem
              component='a'
              href="/procedural-map-generator"
            >
              Procedural Map Generator
            </MenuItem>
            
            <MenuItem
              component='a'
              href="/snowbot"
            >
              Snowbot
            </MenuItem>
          </Menu>
          
          <Button
            variant='text'
            href='/contact'
            sx={{
              textTransform: 'capitalize',
              transition: (theme) =>
                theme.transitions.create([ 'transform' ], {
                  duration: theme.transitions.duration.short
                }),
              '&:hover': {
                transform: 'translateY(-4px)',
              }
            }}
          >
            <Typography
              variant="subtitle1"
            >
              Contact
            </Typography>
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  )
}
