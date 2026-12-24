const icons: Record<string, React.ReactNode> = {
  email: <>
    <rect x="2" y="4" width="20" height="16" rx="3" />
    <path d="m3 6 9 7 9-7" />
  </>,
  whatsapp: <>
    <path d="M3 21l1.4-4.7a9.2 9.2 0 1 1 3.4 3.4Z" />
    <path fill="currentColor" stroke="none" d="M8 7q1-1 1.6.2l1 2q.3.6-.9 1.6 1 2.2 3.6 3.4l1-1.2q.3-.4 1-.1l2 1q.6.3.2 1.3-1 2.6-4.5 1-3.4-1.5-5.4-5Q6.2 8.8 8 7Z" />
  </>,
  linkedin: <>
    <rect x="2" y="2" width="20" height="20" rx="4" />
    <path d="M7 10v7m4-7v7m0-4a3 3 0 0 1 6 0v4" />
    <circle cx="7" cy="7" r=".5" />
  </>,
  x: <path stroke="none" fill="currentColor" fillRule="evenodd" d="M2 3h6.4l5.1 6.8L19.4 3H22l-7.3 8.4L22 21h-6.4l-5.5-7.3L3.8 21H1.2l7.7-8.9L2 3Zm3.3 1.6 11.1 14.8h2.3L7.6 4.6H5.3Z" />,
};

export default function ContactIcon({ name }: { name: string }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {icons[name]}
    </svg>
  );
}
