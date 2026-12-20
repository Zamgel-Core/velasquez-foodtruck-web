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
