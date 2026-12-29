import { Box, Stack, Typography } from "@mui/material";
import { Chips } from "./chips";
import Image from "next/image";

export function Header({ title, description, icon, links, badge }: { title: string, description: string, icon: string, links: { icon: React.ReactElement, text: string, link: string }[], badge: string }) {
  return (
    <Stack
      direction='row'
      spacing={6}
      display='flex'
      justifyContent='space-between'
      alignItems='center'
    >
      <Stack
        spacing={2}
      >
        <Typography
          variant='h1'
          sx={{ overflowWrap: 'break-word' }}
        >
          {title}
        </Typography>

        <Typography
          variant='body1'
        >
          {description}
        </Typography>

        <Chips
          values={links}
        />
      </Stack>

      {icon != '' && <Image
        src={icon}
        width={300}
        height={300}
        alt={`${title} Icon`}
        style={{
          borderRadius: '25px',
          boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.1)'
        }}
      />}
    </Stack>
  );
}

export function Section({ title, children }: Readonly<{ title: string, children: React.ReactNode }>) {
  return (
    <Stack
      spacing={2}
    >
      <Typography
        variant='h3'
      >
        {title}
      </Typography>

      {children}
    </Stack>
  );
}

export function MediaGallery({ images }: { images: typeof import('.png')[] }) {
  return (
    <Stack>
      <Typography
        variant='h3'
      >
        Media
      </Typography>

      <br />

      <Stack
        direction='row'
        spacing={2}
        marginLeft={-4}
        marginRight={-4}
        paddingLeft={4}
        paddingRight={4}
        sx={{
          overflowX: 'auto',
          maskImage: 'linear-gradient(to right, transparent 0%, black 40px, black calc(100% - 40px), transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 40px, black calc(100% - 40px), transparent 100%)',
          scrollbarWidth: 'none'
        }}
      >
        {images.map(({ default: image }, index) => {
          const height = 200;
          const ratio = height / image.height;

          return (
            <Image
              src={image}
              width={image.width / ratio}
              height={height}
              alt={`Snowbot screenshot ${index + 1}`}
              key={image.src}
              style={{
                borderRadius: 10,
                boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.35)'
              }}
            />
            );
          }
        )}
      </Stack>
    </Stack>
  );
}

export function Background({ url }: { url: string }) {
  return (
    <Box
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        overflow: 'hidden',
        pointerEvents: 'none'
      }}
    >
      <Image
        src={url}
        alt="Blurred background"
        fill
        priority
        style={{
          objectFit: 'cover',
          filter: 'blur(5px) brightness(50%)',
          transform: 'scale(1.05)',
        }}
      />
    </Box>
  );
}
