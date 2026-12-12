// Floating "Ask about Kareem" widget: launcher bubble, expandable card, dock-to-side toggle. Owns only widget
// state (open, docked); the conversation is ChatPanel, rendered unchanged inside the card.
import { useEffect, useRef, useState } from "react";
import { EMAIL, MAILTO } from "../site/contact";
import ChatPanel, { type Ask } from "./ChatPanel";
import styles from "./ChatWidget.module.css";

const DOCKED_KEY = "chat-docked";
// Panel width while docked: 26rem, never more than 40% of the viewport. global.css reads it as body padding.
const DOCK_WIDTH = "min(26rem, 40vw)";

function readDocked(): boolean {
  try {
    return localStorage.getItem(DOCKED_KEY) === "1";
  } catch {
    return false;
  }
}

function writeDocked(docked: boolean) {
  try {
    localStorage.setItem(DOCKED_KEY, docked ? "1" : "0");
  } catch {
    // Storage blocked: the choice just lasts for this page view.
  }
}

function AgentIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <rect x="4" y="7" width="16" height="12" rx="3" />
      <path d="M12 7V4M9 12v1.5M15 12v1.5M2 12v3M22 12v3" />
    </svg>
  );
}

export default function ChatWidget({ workerUrl, siteKey }: { workerUrl: string; siteKey: string }) {
  const [open, setOpen] = useState(false);
  const [ask, setAsk] = useState<Ask | null>(null);
  const [docked, setDocked] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => setDocked(readDocked()), []);

  // The hero button that last toggled the chat; minimizing from it returns focus there instead of the launcher.
  const trigger = useRef<HTMLElement | null>(null);
  const opened = useRef(false);
  useEffect(() => {
    if (open) card.current?.querySelector("textarea")?.focus();
    else if (opened.current) (trigger.current ?? launcher.current)?.focus();
    trigger.current = null;
    opened.current = open;
    if (!open) setAsk(null); // the conversation goes with the card; a spent question must not come back
    if (!open) setDocked(readDocked()); // a hero-opened dock lasts one opening; the saved choice returns
    // Hero buttons show the label that matches this state (CSS keys off aria-expanded).
    document.querySelectorAll("[data-chat-open]").forEach((el) => el.setAttribute("aria-expanded", String(open)));
  }, [open]);

  // Tell the page layout to reserve the docked panel's width; cleared on undock, minimize, close and unmount.
  useEffect(() => {
    const root = document.documentElement;
    if (open && docked) {
      root.dataset.chatDock = "side";
      root.style.setProperty("--chat-dock-width", DOCK_WIDTH);
    }
    return () => {
      delete root.dataset.chatDock;
      root.style.removeProperty("--chat-dock-width");
    };
  }, [open, docked]);

  // Ready-question buttons are server-rendered hidden (no JS, nothing to click); show them once this island is live.
  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-chat-prompt]").forEach((el) => (el.style.display = ""));
  }, []);

  // Static buttons elsewhere on the page (the hero's "Ask about Kareem") toggle the widget with data-chat-open.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      trigger.current = (e.target as Element).closest<HTMLElement>("[data-chat-open]");
      if (!trigger.current) return;
      const text = trigger.current.dataset.chatPrompt;
      // Floating, the card would cover the hero button; wide screens dock it so the button stays in reach.
      if (window.matchMedia("(min-width: 48rem)").matches) setDocked(true);
      if (text) setAsk({ id: Date.now(), text }); // a question button always opens; it never minimizes
      setOpen((o) => !!text || !o);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const minimize = () => setOpen(false);

  const toggleDock = () => {
    writeDocked(!docked);
    setDocked(!docked);
  };

  return (
    <>
      <button
        ref={launcher}
        type="button"
        className={styles.launcher}
        aria-label="Ask about Kareem"
        aria-expanded={open}
        hidden={open}
        data-umami-event="chat-open"
        data-umami-event-from="launcher"
        onClick={() => setOpen(true)}
      >
        <AgentIcon />
      </button>
      {open && (
        <div
          ref={card}
          role="dialog"
          aria-label="Ask about Kareem"
          className={`${styles.card} ${docked ? styles.docked : ""}`}
          onKeyDown={(e) => e.key === "Escape" && minimize()}
        >
          <header className={styles.header}>
            <h2>Ask about Kareem</h2>
            <button type="button" aria-label={docked ? "Undock" : "Dock to side"} onClick={toggleDock}>
              {docked ? "Undock" : "Dock to side"}
            </button>
            <button type="button" aria-label="Minimize" onClick={minimize}>
              Minimize
            </button>
          </header>
          <div className={styles.body}>
            <p className={styles.note}>
              Answers come from the content of this site; for anything else, email <a href={MAILTO}>{EMAIL}</a>.
            </p>
            <ChatPanel workerUrl={workerUrl} siteKey={siteKey} ask={ask} />
          </div>
        </div>
      )}
    </>
  );
}
