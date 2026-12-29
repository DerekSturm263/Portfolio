import { Icon, IconProps } from "@mui/material";

export function DiscordIcon(props: IconProps) {
  return (
    <Icon
      {...props}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...props.sx
    }}>
      <img
        src='/icons/Discord-Symbol-White.png'
        alt="Discord icon"
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </Icon>
  );
}

export function TopGGIcon(props: IconProps) {
  return (
    <Icon
      {...props}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...props.sx
    }}>
      <img
        src='/icons/white.png'
        alt="Top.gg icon"
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </Icon>
  );
}

export function UnityIcon(props: IconProps) {
  return (
    <Icon
      {...props}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...props.sx
    }}>
      <img
        src='/icons/U_Cube_1C_White.png'
        alt="Unity icon"
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </Icon>
  );
}

export function FusionFightersIcon(props: IconProps) {
  return (
    <Icon
      {...props}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...props.sx
    }}>
      <img
        src='/fusion-fighters/images/fusion-fighters-icon.png'
        alt="Unity icon"
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </Icon>
  );
}

export function SnowbotIcon(props: IconProps) {
  return (
    <Icon
      {...props}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...props.sx
    }}>
      <img
        src='/snowbot/images/snowbot-icon.png'
        alt="Unity icon"
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </Icon>
  );
}

export function ModularFPSControllerIcon(props: IconProps) {
  return (
    <Icon
      {...props}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...props.sx
    }}>
      <img
        src='/modular-fps-controller/images/modular-fps-controller-icon.png'
        alt="Unity icon"
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </Icon>
  );
}
