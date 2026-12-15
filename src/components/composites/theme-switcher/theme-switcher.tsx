import { Monitor, Moon, Sun } from "lucide-react";
import { Button } from "@/components/primitives/button/button";

type Theme = "light" | "dark" | "system";

declare global {
  interface Window {
    /** Defined by the inline head script in base-layout. */
    setTheme: (theme: Theme) => void;
  }
}

const nextTheme: Record<Theme, Theme> = {
  system: "light",
  light: "dark",
  dark: "system",
};

// Class names are written out in full so Tailwind can find them.
const options = [
  {
    theme: "system",
    Icon: Monitor,
    visible: "hidden in-data-[theme=system]:block",
  },
  {
    theme: "light",
    Icon: Sun,
    visible: "hidden in-data-[theme=light]:block",
  },
  {
    theme: "dark",
    Icon: Moon,
    visible: "hidden in-data-[theme=dark]:block",
  },
] as const;

// The current option is picked with CSS from `data-theme` on <html>, not React
// state, so the server-rendered markup matches the client on first render.
export function ThemeSwitcher() {
  function cycle() {
    const current = document.documentElement.dataset.theme as Theme;
    window.setTheme(nextTheme[current]);
  }

  return (
    <Button type="button" variant="ghost" size="icon" onClick={cycle}>
      {options.map(({ theme, Icon, visible }) => (
        <span key={theme} className={visible}>
          <Icon aria-hidden="true" />
          <span className="sr-only">
            {`Theme: ${theme}. Switch to ${nextTheme[theme]}`}
          </span>
        </span>
      ))}
    </Button>
  );
}
