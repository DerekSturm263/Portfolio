'use client'

import { AppBar, Button, ListItemIcon, ListItemText, Menu, MenuItem, Stack, Toolbar, Typography } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./theme";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { Climate_Crisis, Signika } from 'next/font/google';
import Script from 'next/script';
import { FusionFightersIcon, ModularFPSControllerIcon, SnowbotIcon } from "@/src/icons";
import { ArrowDropDown } from "@mui/icons-material";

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

        <BuyMeACoffeeWidget />
      </body>
    </html>
  );
}

function BuyMeACoffeeWidget() {
  const [ scriptLoaded, setScriptLoaded ] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    if (!scriptLoaded || initialized.current) {
      return;
    }

    initialized.current = true;

    if (document.readyState !== 'loading') {
      window.dispatchEvent(new Event('DOMContentLoaded'));
    }
  }, [scriptLoaded]);

  return (
    <Script
      data-name="BMC-Widget"
      data-cfasync="false"
      src="https://cdnjs.buymeacoffee.com/1.0.0/widget.prod.min.js"
      data-id="dereksturm263"
      data-description="Support me on Buy me a coffee!"
      data-message="Support me on Buy me a coffee!"
      data-color="#5F7FFF"
      data-position="Right"
      data-x_margin="18"
      data-y_margin="18"
      strategy="afterInteractive"
      onReady={() => setScriptLoaded(true)}
    />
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
        backdropFilter: 'blur(10px)'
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
              About Me
            </Typography>
          </Button>

          <Button
            variant='text'
            href='/news'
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
              News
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

            <ArrowDropDown
              color='info'
            />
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
              <ListItemIcon>
                <FusionFightersIcon />
              </ListItemIcon>
              
              <ListItemText>
                Fusion Fighters
              </ListItemText>
            </MenuItem>
            
            <MenuItem
              component='a'
              href="/modular-fps-controller"
            >
              <ListItemIcon>
                <ModularFPSControllerIcon />
              </ListItemIcon>
              
              <ListItemText>
                Modular FPS Controller
              </ListItemText>
            </MenuItem>
            
            <MenuItem
              component='a'
              href="/my-skill-study"
            >
              My Skill Study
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
              <ListItemIcon>
                <SnowbotIcon />
              </ListItemIcon>
              
              <ListItemText>
                Snowbot
              </ListItemText>
            </MenuItem>
          </Menu>
        </Stack>
      </Toolbar>
    </AppBar>
  )
}
