interface ServiceIconProps {
  name: string;
  size?: number;
}

export default function ServiceIcon({ name, size = 48 }: ServiceIconProps) {
  const svgProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none' as const,
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (name) {
    case 'cpu':
      return (
        <svg {...svgProps}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <line x1="12" y1="2" x2="12" y2="4" />
          <line x1="12" y1="20" x2="12" y2="22" />
          <line x1="2" y1="12" x2="4" y2="12" />
          <line x1="20" y1="12" x2="22" y2="12" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="19.78" y1="4.22" x2="18.36" y2="5.64" />
          <line x1="5.64" y1="18.36" x2="4.22" y2="19.78" />
        </svg>
      );

    case 'shield':
      return (
        <svg {...svgProps}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M8 12l3 3 5-6" />
        </svg>
      );

    case 'cloud':
      return (
        <svg {...svgProps}>
          <path d="M6 19a5 5 0 0 1-1-9.9A7 7 0 0 1 18.6 10 4.5 4.5 0 0 1 18 19Z" />
        </svg>
      );

    case 'code':
      return (
        <svg {...svgProps}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );

    case 'settings':
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m5.08 5.08l4.24 4.24M1 12h6m6 0h6M4.22 19.78l4.24-4.24m5.08-5.08l4.24-4.24M19.78 19.78l-4.24-4.24m5.08-5.08l4.24-4.24" />
        </svg>
      );

    case 'rocket':
      return (
        <svg {...svgProps}>
          <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
          <circle cx="11" cy="11" r="1" />
        </svg>
      );

    default:
      return null;
  }
}
