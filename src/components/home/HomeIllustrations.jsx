function Cloud({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#fff" opacity=".9">
      <circle cx="18" cy="18" r="12" />
      <circle cx="34" cy="13" r="16" />
      <circle cx="51" cy="19" r="11" />
      <rect x="14" y="18" width="42" height="13" rx="7" />
    </g>
  );
}

export function HeroIllustration({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 760 310" role="img" aria-label="Students learning English around the world">
      <defs>
        <linearGradient id="heroSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9fbff" />
          <stop offset="1" stopColor="#cceffc" />
        </linearGradient>
        <linearGradient id="heroGrass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b9e5a0" />
          <stop offset="1" stopColor="#79c785" />
        </linearGradient>
      </defs>
      <rect width="760" height="310" rx="30" fill="url(#heroSky)" />
      <Cloud x="25" y="25" scale=".75" />
      <Cloud x="570" y="34" scale=".8" />
      <circle cx="500" cy="115" r="105" fill="#a8e7f1" opacity=".9" />
      <path d="M414 74c30-23 56-22 77-10 15-13 40-13 60-1 22 14 29 36 31 55-23-9-42-5-53 7-15-8-32-7-45 4-18-9-40-8-57 5-10-18-14-40-13-60Z" fill="#d9ef9e" opacity=".88" />
      <path d="M435 151c29 10 52 7 72-7 23 11 48 10 71-2-3 31-22 60-49 71-30 12-68 2-86-24-9-13-10-26-8-38Z" fill="#d7ef9b" opacity=".86" />
      <g stroke="#77b9d2" strokeWidth="3" fill="none" opacity=".8">
        <ellipse cx="500" cy="115" rx="105" ry="42" />
        <ellipse cx="500" cy="115" rx="48" ry="105" />
        <path d="M395 115h210M416 66c51 24 117 24 168 0M416 164c51-24 117-24 168 0" />
      </g>
      <path d="M0 260c95-54 165-42 241-8 64-42 135-45 209-8 95-56 190-47 310 8v58H0v-50Z" fill="url(#heroGrass)" />
      <path d="M0 284c118-29 203-20 287 8 103-36 202-39 300-5 58-18 114-18 173 0v23H0v-26Z" fill="#59ae77" />

      <g transform="translate(405 104)">
        <rect x="0" y="14" width="16" height="112" fill="#d69f61" />
        <rect x="-8" y="36" width="32" height="10" fill="#f5d99c" />
        <rect x="-6" y="60" width="28" height="9" fill="#f5d99c" />
        <path d="M8 0 20 14H-4L8 0Z" fill="#496f72" />
        <circle cx="8" cy="86" r="7" fill="#f7f3dc" stroke="#496f72" strokeWidth="2" />
      </g>
      <g transform="translate(590 127)" stroke="#5486a4" fill="none" strokeWidth="3">
        <circle cx="0" cy="0" r="40" />
        <circle cx="0" cy="0" r="4" fill="#5486a4" />
        {Array.from({ length: 12 }).map((_, index) => {
          const angle = (index * Math.PI) / 6;
          const x = Math.cos(angle) * 40;
          const y = Math.sin(angle) * 40;
          return <line key={index} x1="0" y1="0" x2={x} y2={y} />;
        })}
        <path d="M-30 37h60M-15 37v38M15 37v38" />
      </g>

      <Student x={330} y={152} shirt="#318c68" hair="#37251d" />
      <Student x={425} y={160} shirt="#f29c45" hair="#4b2c24" female />
      <Student x={520} y={150} shirt="#4478a9" hair="#2f2824" glasses />
      <Student x={615} y={164} shirt="#f2ad56" hair="#38271f" female waving />

      <g transform="translate(340 242) rotate(-8)">
        <path d="M0 0c25-10 49-9 72 3v50c-23-12-47-13-72-3V0Z" fill="#4f9d63" />
        <path d="M72 3c25-9 49-7 72 5v50c-23-12-47-14-72-5V3Z" fill="#6bb774" />
        <path d="M72 3v50" stroke="#e7f6d9" strokeWidth="3" />
        <text x="92" y="32" fill="#fff" fontSize="16" fontWeight="800">English</text>
      </g>
      <g fill="#fff5a9">
        <path d="M693 46c7 0 12 5 12 12-7 0-12-5-12-12ZM704 58c7 0 12 5 12 12-7 0-12-5-12-12Z" />
      </g>
    </svg>
  );
}

function Student({ x, y, shirt, hair, female = false, glasses = false, waving = false }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-34 112c2-35 17-56 34-56s32 21 34 56" fill={shirt} />
      <rect x="-11" y="45" width="22" height="19" rx="8" fill="#f4b782" />
      <ellipse cx="0" cy="24" rx="27" ry="31" fill="#f6be88" />
      {female ? (
        <path d="M-27 24c-3-24 13-40 29-39 20 1 31 18 26 42-4-13-12-20-24-22-11 6-20 7-31 5v14Z" fill={hair} />
      ) : (
        <path d="M-28 20c0-23 14-37 30-37 15 0 27 10 29 26-8-5-14-7-21-5-10 5-20 5-33 1-2 5-4 10-5 15Z" fill={hair} />
      )}
      <ellipse cx="-10" cy="25" rx="2.5" ry="3.5" fill="#30251f" />
      <ellipse cx="10" cy="25" rx="2.5" ry="3.5" fill="#30251f" />
      <path d="M-7 39c5 4 10 4 15 0" stroke="#bd654f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {glasses && <g fill="none" stroke="#363a3c" strokeWidth="2"><circle cx="-10" cy="25" r="8" /><circle cx="10" cy="25" r="8" /><path d="M-2 25h4" /></g>}
      {waving && <g><path d="M25 73c24-9 27-30 23-50" stroke={shirt} strokeWidth="14" strokeLinecap="round" /><path d="M48 20c-4-11-2-20 2-25M49 20c6-10 8-18 7-25M49 20c12-7 16-13 18-20" stroke="#f6be88" strokeWidth="5" strokeLinecap="round" /></g>}
    </g>
  );
}

export function UnitIllustration({ unitId, className = "" }) {
  const common = { className, viewBox: "0 0 250 135", role: "img" };

  if (unitId === "unit1") {
    return (
      <svg {...common} aria-label="Leisure activities illustration">
        <rect width="250" height="135" rx="18" fill="#f0f8dd" />
        <circle cx="198" cy="28" r="18" fill="#fff2a7" opacity=".75" />
        <path d="M0 112c45-28 77-18 112-1 49-26 88-26 138 1v23H0v-23Z" fill="#b8dc82" />
        <path d="M18 122c12-18 16-37 11-57M29 102c-9-5-15-4-20 1M28 89c8-5 15-5 21 0" stroke="#4e9a65" strokeWidth="4" fill="none" strokeLinecap="round" />
        <g transform="translate(118 28)">
          <circle cx="0" cy="25" r="18" fill="#f4b783" />
          <path d="M-17 22c0-17 10-26 21-26 13 0 20 9 20 22-6-4-10-5-15-3-8 4-15 4-25 0l-1 7Z" fill="#3a291f" />
          <path d="M-21 78c2-25 11-39 24-39s23 14 26 39" fill="#ef9e4a" />
          <path d="M20 57 70 87" stroke="#76491f" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="9" cy="75" rx="25" ry="20" fill="#d88a37" transform="rotate(-15 9 75)" />
          <ellipse cx="9" cy="75" rx="12" ry="9" fill="#f6c56c" transform="rotate(-15 9 75)" />
          <circle cx="9" cy="75" r="3" fill="#70421b" />
          <path d="M27 64 67 88" stroke="#f3cc7a" strokeWidth="2" />
        </g>
      </svg>
    );
  }

  if (unitId === "unit2") {
    return (
      <svg {...common} aria-label="Countryside illustration">
        <rect width="250" height="135" rx="18" fill="#dff3ff" />
        <circle cx="205" cy="29" r="17" fill="#fff0a2" />
        <path d="M0 82 62 40l48 44 42-30 98 50v31H0V82Z" fill="#91cdb7" />
        <path d="M0 96 67 59l43 35 42-25 98 45v21H0V96Z" fill="#74b68f" />
        <rect x="142" y="70" width="56" height="44" fill="#fff1d5" />
        <path d="m134 75 37-30 37 30" fill="#e97e62" />
        <rect x="164" y="88" width="16" height="26" fill="#9b684e" />
        <rect x="148" y="82" width="11" height="12" fill="#8cc8dc" />
        <path d="M10 115h230" stroke="#d9bc6a" strokeWidth="4" />
        <path d="M18 107v20M42 107v20M66 107v20M90 107v20M114 107v20M218 107v20" stroke="#b58448" strokeWidth="3" />
      </svg>
    );
  }

  if (unitId === "unit3") {
    return (
      <svg {...common} aria-label="Teenagers illustration">
        <rect width="250" height="135" rx="18" fill="#fff0f1" />
        <g transform="translate(70 24)"><TeenFigure shirt="#e96f88" flip /><path d="M22 25c18-20 24-10 32-4" stroke="#f4b783" strokeWidth="7" strokeLinecap="round" /></g>
        <g transform="translate(170 24)"><TeenFigure shirt="#58a6d8" /><path d="M-22 25c-18-20-24-10-32-4" stroke="#f4b783" strokeWidth="7" strokeLinecap="round" /></g>
        <g fill="#f08c9b"><path d="M125 27c8-13 23-1 12 10l-12 11-12-11c-11-11 4-23 12-10Z" /><path d="M43 34c5-8 14-1 8 6l-8 7-8-7c-6-7 3-14 8-6ZM207 44c5-8 14-1 8 6l-8 7-8-7c-6-7 3-14 8-6Z" /></g>
      </svg>
    );
  }

  if (unitId === "unit4") {
    return (
      <svg {...common} aria-label="Ethnic groups of Viet Nam illustration">
        <rect width="250" height="135" rx="18" fill="#fff7df" />
        <path d="M0 92 55 52l39 33 44-52 112 68v34H0V92Z" fill="#9bc9ad" />
        <path d="M0 105 60 71l38 28 42-40 110 58v18H0v-30Z" fill="#69ab83" />
        <path d="M85 70h68v42H85z" fill="#a86b45" />
        <path d="m75 73 44-35 44 35" fill="#d2574b" />
        <path d="M94 111v17M144 111v17M85 128h68" stroke="#74482f" strokeWidth="4" />
        <g transform="translate(187 45)"><circle cx="0" cy="17" r="12" fill="#f4b783" /><path d="M-12 15c2-17 22-18 25 0-8-3-16-3-25 0Z" fill="#292522" /><path d="M-20 66c2-27 10-39 20-39s18 12 20 39" fill="#304f88" /><path d="M-17 38h34l-17 13-17-13Z" fill="#df4b4b" /></g>
      </svg>
    );
  }

  if (unitId === "unit5") {
    return (
      <svg {...common} aria-label="Customs and traditions illustration">
        <rect width="250" height="135" rx="18" fill="#fff4df" />
        <path d="M0 113c61-24 117-19 165 3 35-15 62-14 85-3v22H0v-22Z" fill="#f0d9a8" />
        <g transform="translate(66 67)">
          <rect x="0" y="17" width="52" height="38" rx="6" fill="#43a55e" /><path d="M0 36h52M26 17v38" stroke="#f5dd7f" strokeWidth="3" />
          <rect x="42" y="8" width="48" height="45" rx="6" fill="#56b86a" /><path d="M42 31h48M66 8v45" stroke="#f5dd7f" strokeWidth="3" />
          <circle cx="109" cy="42" r="22" fill="#fff4d1" /><path d="M91 42h36M109 24v36" stroke="#d98d54" strokeWidth="3" /><circle cx="109" cy="42" r="6" fill="#e8c56d" />
        </g>
        <g transform="translate(165 15)"><path d="M0 0c21 5 31 19 31 38 0 20-12 35-31 40-19-5-31-20-31-40C-31 19-21 5 0 0Z" fill="#ef6c55" /><path d="M-17 14h34M-24 33h48M-20 52h40M0 1v75" stroke="#f9cb6e" strokeWidth="2" /><path d="M-14 78h28" stroke="#8f493c" strokeWidth="4" /></g>
      </svg>
    );
  }

  return (
    <svg {...common} aria-label="Lifestyles illustration">
      <rect width="250" height="135" rx="18" fill="#eef7e7" />
      <circle cx="205" cy="27" r="17" fill="#fff1a6" />
      <path d="M0 102c48-32 83-33 126-6 45-28 83-24 124 7v32H0v-33Z" fill="#94cf95" />
      <path d="M0 116c63-20 122-17 177 2 29-9 53-8 73 0v17H0v-19Z" fill="#5eae7b" />
      <g transform="translate(112 29)"><circle cx="0" cy="17" r="14" fill="#f4b783" /><path d="M-15 16c0-15 10-23 20-22 11 1 17 8 17 20-7-4-13-5-20-2-6 3-11 4-17 4Z" fill="#3a2c24" /><path d="M-17 72c2-28 8-42 18-42 11 0 18 14 20 42" fill="#55a989" /><path d="M-9 46-43 65M12 47l40 9M-4 70l-22 38M11 70l29 35" stroke="#f4b783" strokeWidth="7" strokeLinecap="round" /></g>
      <g transform="translate(38 89)" stroke="#3e7d67" strokeWidth="4" fill="none"><circle cx="0" cy="25" r="20" /><circle cx="56" cy="25" r="20" /><path d="M0 25 22 0l18 25H0Zm22 0h34L40-12H25" /></g>
      <path d="M203 96c0-22 10-35 23-35" stroke="#39765e" strokeWidth="5" fill="none" /><path d="M225 62c-13 0-20-8-21-18 13 0 20 7 21 18ZM226 75c14 0 21-8 22-19-14 0-21 8-22 19Z" fill="#6bbb70" />
    </svg>
  );
}

function TeenFigure({ shirt, flip = false }) {
  return (
    <g transform={flip ? "scale(-1 1)" : undefined}>
      <circle cx="0" cy="20" r="16" fill="#f4b783" />
      <path d="M-16 18c0-16 11-25 22-24 12 1 18 9 18 22-8-4-15-5-23-1-6 3-11 4-17 3Z" fill="#3b2a23" />
      <path d="M-22 82c2-31 10-48 23-48s21 17 23 48" fill={shirt} />
      <path d="M-18 52-46 72M17 52l32 16" stroke={shirt} strokeWidth="12" strokeLinecap="round" />
    </g>
  );
}

export function ReviewIllustration({ type, className = "" }) {
  if (type === "review1") {
    return (
      <svg className={className} viewBox="0 0 190 120" role="img" aria-label="Review checklist">
        <path d="M55 16h88a11 11 0 0 1 11 11v82H44V27a11 11 0 0 1 11-11Z" fill="#f6f0d7" stroke="#70a57d" strokeWidth="3" />
        <rect x="73" y="4" width="52" height="24" rx="8" fill="#477d5d" />
        <circle cx="99" cy="4" r="9" fill="#dceec5" stroke="#477d5d" strokeWidth="3" />
        {[43, 66, 89].map((y) => <g key={y}><path d={`m61 ${y} 6 6 10-13`} fill="none" stroke="#68af65" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><path d={`M85 ${y + 2}h48`} stroke="#8ba394" strokeWidth="4" strokeLinecap="round" /></g>)}
        <path d="M142 79c11 8 17 18 18 31" stroke="#a46b3e" strokeWidth="6" strokeLinecap="round" /><path d="M157 103 171 91l5 20-16 8-3-16Z" fill="#efb75a" />
        <path d="M35 98c-15-16-20-31-15-47 16 8 23 22 15 47ZM42 104c-2-22 6-37 22-46 6 18-1 33-22 46Z" fill="#7bb985" />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 190 120" role="img" aria-label="Review target">
      <circle cx="89" cy="65" r="50" fill="#fff" stroke="#ee805e" strokeWidth="9" />
      <circle cx="89" cy="65" r="33" fill="#fff" stroke="#ee805e" strokeWidth="9" />
      <circle cx="89" cy="65" r="13" fill="#ee805e" />
      <path d="M99 52 145 15" stroke="#4a6d52" strokeWidth="7" strokeLinecap="round" />
      <path d="m141 18 18-2-6 16-12-14ZM145 15l-1-14-12 8 13 6Z" fill="#76a85b" />
      <path d="M30 103c-9-17-8-31 2-44 12 12 11 27-2 44ZM41 107c2-20 12-32 28-36 2 17-8 29-28 36Z" fill="#76b47e" />
    </svg>
  );
}

export function TeacherIllustration({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 260 140" role="img" aria-label="Teacher resources illustration">
      <rect x="50" y="102" width="108" height="13" rx="6" fill="#f6d5a3" />
      <rect x="62" y="88" width="92" height="13" rx="6" fill="#72a7bb" />
      <rect x="72" y="76" width="73" height="12" rx="6" fill="#fff4d8" stroke="#dbbf89" strokeWidth="2" />
      <path d="M197 104c-17-27-16-52-3-78 17 27 18 53 3 78Z" fill="#91c276" />
      <path d="M195 69c-22-16-38-34-39-55 23 12 37 30 39 55ZM201 79c20-17 37-34 40-54-22 10-37 28-40 54Z" fill="#a9d18b" />
      <path d="M197 37v71" stroke="#5f8d55" strokeWidth="4" />
      <path d="M174 101h48l-5 31h-38l-5-31Z" fill="#ef8d52" />
      <path d="M169 99h58" stroke="#c96b3e" strokeWidth="5" strokeLinecap="round" />
      <g transform="translate(18 16)"><rect width="44" height="54" rx="9" fill="#f4c982" /><circle cx="22" cy="19" r="10" fill="#f3b888" /><path d="M10 46c2-14 6-20 12-20s10 6 12 20" fill="#4f9772" /><path d="M13 17c1-12 18-13 20 0-7-3-13-3-20 0Z" fill="#422d25" /></g>
      <circle cx="237" cy="29" r="4" fill="#f1bf55" /><circle cx="232" cy="45" r="3" fill="#f1bf55" />
    </svg>
  );
}
