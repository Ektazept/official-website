const symbols: Record<string, string> = {
  skillora: "M3 7h18v13H3z M8 7V4h8v3 M3 11q9 5 18 0 M12 12v3",
  "motogp-prm": "M5 19a10 10 0 1 1 14 0H5Z M12 15l6-7 M5 11l2 1 M9 6l1 2",
  motodb: "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6 M4 12a8 3 0 0 0 16 0",
  "opengov-sl": "M2 8l10-5 10 5H2Z M5 11v6m5-6v6m4-6v6m5-6v6 M2 20h20",
  "postal-codes-sl": "M12 22S4 15 4 10a8 8 0 1 1 16 0c0 5-8 12-8 12Z M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  "cosmic-explorer": "M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0 M5 11C-9 24 32 5 19 7",
};

export default function ProductIcon({ slug }: { slug: string }) {
  return (
    <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round">
      <path d={symbols[slug]} />
    </svg>
  );
}
