// Umami custom events from the chat (script tag in Base.astro). Labels only: never the visitor's question text.
interface UmamiApi {
  track: (event: string, data?: Record<string, string>) => void;
}

/** Records one event; a no-op when Umami is blocked, not loaded, or off this domain. */
export function track(event: string, data?: Record<string, string>) {
  (window as Window & { umami?: UmamiApi }).umami?.track(event, data);
}
