import type { SeasonalTvTheme } from "./tv-themes";

export function SeasonIcon({ theme, className }: { theme: SeasonalTvTheme; className?: string }) {
  return (
    <svg viewBox="0 0 96 80" className={className} aria-hidden="true" focusable="false">
      {theme === "christmas" && (
        <>
          <path d="M48 47c-19 3-38-4-42-23 10 2 16 0 20-8 5 8 12 10 20 9l5 17M45 45c4-19 21-31 44-25-5 6-8 12-5 20-10-2-17 1-19 9-6-4-13-5-20-4" fill="#347c58" stroke="#a7dcb6" strokeWidth="2.4"/>
          <path d="M15 26 44 40 79 25" fill="none" stroke="#d3e8a7" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="48" cy="48" r="10" fill="#d94d56" stroke="#ffd6b2" strokeWidth="2"/>
          <circle cx="64" cy="53" r="9" fill="#ec6971" stroke="#ffd6b2" strokeWidth="2"/>
          <circle cx="53" cy="64" r="8" fill="#b93343" stroke="#ffd6b2" strokeWidth="2"/>
        </>
      )}
      {theme === "valentine" && (
        <>
          <path d="M47 71 14 44C-6 18 23 3 47 24 67 3 102 17 81 44Z" fill="#b83468" stroke="#ffc1d0" strokeWidth="3.5"/>
          <path d="M47 61 23 41c-13-16 4-22 14-17" fill="none" stroke="#ffb0c4" strokeWidth="3" strokeLinecap="round"/>
          <path d="M67 13v12m-6-6h12M16 59v10m-5-5h10" stroke="#ffe2a9" strokeWidth="2" strokeLinecap="round"/>
        </>
      )}
      {theme === "july4" && (
        <>
          <path d="m49 8 9 20 24 2-18 16 5 23-21-12-21 12 5-23-18-16 24-2Z" fill="#d9eaff" stroke="#fb5f69" strokeWidth="3"/>
          <path d="M4 15 16 23m64 0 13-8M4 58l13-6m63 0 13 6M48 70v9" stroke="#73b6ff" strokeWidth="3.5" strokeLinecap="round"/>
          <path d="m46 23 3 10 10 1-8 6 2 10-8-6-8 6 2-10-8-6 10-1Z" fill="#24518b"/>
        </>
      )}
      {theme === "halloween" && (
        <>
          <path d="M46 22c0-11 6-15 14-15l-1 7c-5 0-7 5-7 9" fill="#8fbd83" stroke="#9dd592" strokeWidth="2"/>
          <path d="M47 25c-17-14-33 0-34 17-3 19 10 32 25 28 4 2 17 2 22 0 15 4 28-9 25-28-1-17-17-31-38-17Z" fill="#e87a34" stroke="#ffd08d" strokeWidth="2.7"/>
          <path d="M38 25c-9 8-14 28-4 41m28-41c9 8 14 28 4 41" fill="none" stroke="#a8452c" strokeWidth="2"/>
          <path d="m31 47 8-10 6 10Zm22 0 7-10 8 10ZM33 54l8 5 4-3 7 4 5-4 7-2c-3 11-27 12-31 0" fill="#342132"/>
        </>
      )}
    </svg>
  );
}

export function SeasonEdge({ theme }: { theme: SeasonalTvTheme }) {
  return (
    <>
      <div className="tv-season-light-string">
        {Array.from({ length: 25 }, (_, i) => <i key={i} style={{ animationDelay: `${i % 5 * -.46}s` }} />)}
      </div>
      <div className="tv-season-footer">
        {Array.from({ length: 15 }, (_, i) => (
          <span key={i} style={{ animationDelay: `${(i % 7) * -.7}s` }}>
            <SeasonIcon theme={theme} />
          </span>
        ))}
      </div>
    </>
  );
}

export function TruckSeasonHat({ theme }: { theme: SeasonalTvTheme }) {
  if (theme === "christmas") {
    return (
      <g data-truck-hat={theme} transform="rotate(-10 510 387)">
        <path d="M461 386c0-46 20-86 53-92 30-6 55 20 70 20l-19 29-30-19c-9 18-8 34-6 61Z" fill="#e04a4e" stroke="#9e2939" strokeWidth="5"/>
        <rect x="448" y="375" width="100" height="29" rx="14" fill="#fff5dc" stroke="#d1b99f" strokeWidth="3"/>
        <circle cx="574" cy="327" r="15" fill="#fff5dc" stroke="#d1b99f" strokeWidth="3"/>
      </g>
    );
  }

  if (theme === "valentine") {
    return (
      <g data-truck-hat={theme} transform="rotate(-7 510 389)" strokeLinejoin="round">
        <path d="M457 379c4-34 19-63 50-66 27-3 48 22 53 59Z" fill="#e25586" stroke="#8e2c54" strokeWidth="5"/>
        <path d="M449 377c22-11 91-13 113-6 19 6 38 13 44 23-11 11-49 13-78 5l-68 1c-20 0-26-14-11-23Z" fill="#9c3562" stroke="#ffe0e9" strokeWidth="4"/>
        <path d="M504 369l-18-15c-12-11-2-25 10-19l8 6 8-6c12-6 22 8 10 19Z" fill="#fff0ea" stroke="#a53560" strokeWidth="3"/>
        <path d="M500 319c-7 4-12 9-15 13" fill="none" stroke="#ffafc5" strokeWidth="5" strokeLinecap="round"/>
      </g>
    );
  }

  if (theme === "july4") {
    return (
      <g data-truck-hat={theme} transform="rotate(8 511 389)" strokeLinejoin="round">
        <path d="M464 379l-13-79c25-11 84-12 115-2l-10 84Z" fill="#fff2dc" stroke="#1f3865" strokeWidth="5"/>
        <path d="m473 295 10 80h17l-5-82Zm48-2-2 82h18l6-81Z" fill="#d94952"/>
        <path d="M460 359c30 7 68 7 101-2l-4 26-94-1Z" fill="#244d8c" stroke="#243a63" strokeWidth="3"/>
        <path d="m510 361 4 8 9 1-6 6 1 8-8-4-8 4 2-8-6-6 8-1Z" fill="#fff4da"/>
        <path d="M438 385c24-8 112-12 140-1 32 12-10 22-66 21-56 0-95-10-74-20Z" fill="#244d8c" stroke="#fff5de" strokeWidth="4"/>
      </g>
    );
  }

  return (
    <g data-truck-hat={theme} transform="rotate(-9 515 387)" strokeLinejoin="round">
      <path d="M469 376c8-20 25-54 41-84 10-12 23-11 33-2l28 24-27 1c0 24 12 48 24 68Z" fill="#4d315e" stroke="#251931" strokeWidth="5"/>
      <path d="M473 368c27 8 62 7 87-4l11 21-111 4Z" fill="#ec8a45"/>
      <rect x="509" y="368" width="25" height="16" rx="2" fill="#ffe1a0"/>
      <rect x="515" y="372" width="13" height="8" rx="1" fill="#4d315e"/>
      <path d="M440 387c19-8 49-8 75-7 43 1 77-8 93 0 12 8-8 19-29 22-37 7-111 5-138 0-13-2-14-10-1-15Z" fill="#4d315e" stroke="#d49cff" strokeWidth="4"/>
    </g>
  );
}
