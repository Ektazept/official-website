declare module 'vanta/dist/vanta.net.min' {
  function NET(options: Record<string, unknown>): { destroy(): void };
  export default NET;
}
