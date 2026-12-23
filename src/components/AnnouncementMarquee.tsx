import { PARLOR_INFO } from '../data/parlorData';

const MARQUEE_MESSAGES = [
  '26 Classic Ice Cream Flavors',
  '8 Special Ice Cream Cups',
  '19 Fresh Fruit Juices',
  '16 Creamy Milk Shakes',
  'Separate Family Hall Available',
  'Sugar Free Mango Ice Cream',
  'Family Packs: Half Liter to 10 Liter',
  'Opposite GC University, Kotwali Rd, Faisalabad',
  `Call ${PARLOR_INFO.phoneDisplay}`,
] as const;

export function AnnouncementMarquee() {
  return (
    <div className="relative w-full bg-canvas">
      {/* Top rich dark chocolate continuous scrolling marquee bar */}
      <div
        className="marquee-wrapper relative overflow-hidden bg-gradient-to-b from-[#24150D] via-[#352014] to-[#462B1B] py-2.5 text-canvas"
        aria-label="Parlor highlights"
      >
        <div className="animate-chaghi-marquee items-center">
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              aria-hidden={loopIndex === 1}
              className="flex shrink-0 items-center gap-6 pr-6 text-xs font-semibold tracking-wider text-canvas drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)] sm:text-[13px]"
            >
              {MARQUEE_MESSAGES.map((message, idx) => (
                <span
                  key={`${loopIndex}_${idx}`}
                  className="inline-flex items-center gap-6 whitespace-nowrap"
                >
                  <span>{message}</span>
                  <span
                    aria-hidden="true"
                    className="text-sm leading-none text-gold-400"
                  >
                    &#10038;
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Glossy melted dark chocolate drip layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mt-px w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 82"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-11 w-full sm:h-14 lg:h-16"
        >
          <defs>
            {/* Rich glossy melted chocolate */}
            <linearGradient id="chocolateDripGrad" x1="720" y1="0" x2="720" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#462B1B" />
              <stop offset="55%" stopColor="#5E3A24" />
              <stop offset="100%" stopColor="#2B1910" />
            </linearGradient>

            <filter id="chocolateDripShadow" x="-2%" y="-10%" width="104%" height="145%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#1D1510" floodOpacity="0.28" />
            </filter>
          </defs>

          {/* Melted Chocolate glossy drips */}
          <path
            filter="url(#chocolateDripShadow)"
            d="M0 0H1440V18C1428 18 1420 12 1408 12C1394 12 1390 20 1384 34C1378 46 1380 58 1367 58C1354 58 1356 46 1350 30C1344 16 1338 12 1324 12C1308 12 1302 20 1298 36C1293 53 1297 66 1281 66C1265 66 1269 52 1264 34C1260 18 1252 12 1236 12C1220 12 1214 18 1209 30C1204 41 1206 50 1195 50C1184 50 1186 40 1181 28C1176 16 1168 12 1152 12C1134 12 1128 20 1124 38C1119 56 1125 71 1107 71C1089 71 1095 56 1090 36C1086 18 1078 12 1062 12C1046 12 1040 18 1035 30C1030 40 1032 48 1019 48C1006 48 1009 39 1004 28C999 16 991 12 976 12C960 12 953 20 949 36C944 52 949 66 933 66C917 66 922 52 917 34C913 18 905 12 890 12C874 12 868 18 863 29C858 38 860 46 848 46C836 46 839 38 834 28C829 17 821 12 805 12C788 12 782 20 778 38C773 56 778 73 760 73C742 73 747 56 742 36C738 19 730 12 714 12C698 12 691 18 686 30C681 41 683 49 671 49C659 49 661 40 656 29C651 17 643 12 628 12C611 12 604 20 600 36C595 52 600 65 583 65C566 65 571 52 566 34C562 19 554 12 538 12C522 12 516 18 511 30C506 41 509 51 496 51C483 51 486 41 481 28C476 16 468 12 453 12C436 12 430 20 426 38C421 56 428 71 412 71C396 71 401 56 397 36C393 18 385 12 369 12C353 12 347 18 342 28C337 37 340 45 328 45C316 45 318 37 313 27C308 16 300 12 285 12C268 12 262 20 258 38C253 56 259 70 243 70C227 70 233 56 228 36C224 19 216 12 200 12C184 12 179 18 174 29C169 38 172 46 161 46C150 46 152 38 147 27C142 16 134 12 118 12C102 12 96 20 92 36C87 52 93 62 80 62C67 62 73 52 68 34C64 19 56 12 40 12C22 12 14 26 0 26V0Z"
            fill="url(#chocolateDripGrad)"
          />
        </svg>
      </div>
    </div>
  );
}
