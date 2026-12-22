import { memo } from "react";

// "Artem Trubin", drawn on the grid: 21 x 11 small squares. Exported from the design.
// Memoised because the sheet re-renders on every animation frame.

/** The lettering as it sits on the card. */
export const SolidLettering = memo(function SolidLettering() {
  return (
    <svg
      aria-hidden="true"
      width="504"
      height="264"
      viewBox="500 3300 2100 1100"
      className="block overflow-visible"
      fill="currentColor"
    >
      <path d="M650 3300C567.157 3300 500 3367.16 500 3450V3800H600V3591.46C615.639 3596.99 632.468 3600 650 3600C667.532 3600 684.361 3596.99 700 3591.46V3800H800V3450C800 3367.16 732.843 3300 650 3300ZM650 3400C677.614 3400 700 3422.39 700 3450C700 3477.61 677.614 3500 650 3500C622.386 3500 600 3477.61 600 3450C600 3422.39 622.386 3400 650 3400Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M1000 3650C1000 3622.39 1022.39 3600 1050 3600C1077.61 3600 1100 3622.39 1100 3650V3800H1200V3650C1200 3611.58 1185.56 3576.54 1161.81 3550C1185.56 3523.46 1200 3488.42 1200 3450C1200 3367.16 1132.84 3300 1050 3300C1032.47 3300 1015.64 3303.01 1000 3308.54V3300H900V3800H1000V3650ZM1050 3400C1077.61 3400 1100 3422.39 1100 3450C1100 3477.61 1077.61 3500 1050 3500C1022.39 3500 1000 3477.61 1000 3450C1000 3422.39 1022.39 3400 1050 3400Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M1400 3400V3300H1300V3600C1300 3710.46 1389.54 3800 1500 3800H1600V3700H1500C1444.77 3700 1400 3655.23 1400 3600V3500H1600V3400H1400Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M1850 3800H2000V3700H1850C1822.39 3700 1800 3677.61 1800 3650V3600H1850C1932.84 3600 2000 3532.84 2000 3450C2000 3367.16 1932.84 3300 1850 3300C1767.16 3300 1700 3367.16 1700 3450V3650C1700 3732.84 1767.16 3800 1850 3800ZM1800 3450C1800 3422.39 1822.39 3400 1850 3400C1877.61 3400 1900 3422.39 1900 3450C1900 3477.61 1877.61 3500 1850 3500C1822.39 3500 1800 3477.61 1800 3450Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M2400 3450C2400 3422.39 2422.39 3400 2450 3400C2477.61 3400 2500 3422.39 2500 3450V3800H2600V3450C2600 3367.16 2532.84 3300 2450 3300C2411.58 3300 2376.54 3314.44 2350 3338.19C2323.46 3314.44 2288.42 3300 2250 3300C2167.16 3300 2100 3367.16 2100 3450V3800H2200V3450C2200 3422.39 2222.39 3400 2250 3400C2277.61 3400 2300 3422.39 2300 3450V3800H2400V3450Z" fillRule="evenodd" clipRule="evenodd" />
      <circle cx="2150" cy="3950" r="50" />
      <rect x="2100" y="4100" width="100" height="300" />
      <path d="M1000 4250C1000 4222.39 1022.39 4200 1050 4200C1077.61 4200 1100 4222.39 1100 4250V4400H1200V4250C1200 4211.58 1185.56 4176.54 1161.81 4150C1185.56 4123.46 1200 4088.42 1200 4050C1200 3967.16 1132.84 3900 1050 3900C1032.47 3900 1015.64 3903.01 1000 3908.54V3900H900V4400H1000V4250ZM1050 4000C1077.61 4000 1100 4022.39 1100 4050C1100 4077.61 1077.61 4100 1050 4100C1022.39 4100 1000 4077.61 1000 4050C1000 4022.39 1022.39 4000 1050 4000Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M500 3900V4000H600V4400H700V4000H800V3900H500Z" />
      <path d="M1300 3900H1400V4250C1400 4277.61 1422.39 4300 1450 4300C1477.61 4300 1500 4277.61 1500 4250V3900H1600V4250C1600 4332.84 1532.84 4400 1450 4400C1367.16 4400 1300 4332.84 1300 4250V3900Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M1700 4050V4400H1800V4391.46C1815.64 4396.99 1832.47 4400 1850 4400C1932.84 4400 2000 4332.84 2000 4250C2000 4211.58 1985.56 4176.54 1961.81 4150C1985.56 4123.46 2000 4088.42 2000 4050C2000 3967.16 1932.84 3900 1850 3900C1767.16 3900 1700 3967.16 1700 4050ZM1804 4250C1804 4277.61 1826.39 4300 1854 4300C1881.61 4300 1904 4277.61 1904 4250C1904 4222.39 1881.61 4200 1854 4200C1826.39 4200 1804 4222.39 1804 4250ZM1800 4050C1800 4022.39 1822.39 4000 1850 4000C1877.61 4000 1900 4022.39 1900 4050C1900 4077.61 1877.61 4100 1850 4100C1822.39 4100 1800 4077.61 1800 4050Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M2500 4050V4400H2600V4050C2600 3967.16 2532.84 3900 2450 3900C2432.47 3900 2415.64 3903.01 2400 3908.54V3900H2300V4400H2400V4050C2400 4022.39 2422.39 4000 2450 4000C2477.61 4000 2500 4022.39 2500 4050Z" />
    </svg>
  );
});

/** Construction outlines over grey fills, shown while the card is hovered. */
export const BlueprintLettering = memo(function BlueprintLettering() {
  return (
    <svg
      aria-hidden="true"
      width="504"
      height="264"
      viewBox="500 1900 2100 1100"
      className="block overflow-visible"
    >
      <g fill="var(--lettering-fill)">
        <path d="M650 1900C567.157 1900 500 1967.16 500 2050V2400H600V2191.46C615.639 2196.99 632.468 2200 650 2200C667.532 2200 684.361 2196.99 700 2191.46V2400H800V2050C800 1967.16 732.843 1900 650 1900ZM650 2000C677.614 2000 700 2022.39 700 2050C700 2077.61 677.614 2100 650 2100C622.386 2100 600 2077.61 600 2050C600 2022.39 622.386 2000 650 2000Z" fillRule="evenodd" clipRule="evenodd" fill="var(--lettering-fill)" />
        <path d="M1000 2250C1000 2222.39 1022.39 2200 1050 2200C1077.61 2200 1100 2222.39 1100 2250V2400H1200V2250C1200 2211.58 1185.56 2176.54 1161.81 2150C1185.56 2123.46 1200 2088.42 1200 2050C1200 1967.16 1132.84 1900 1050 1900C1032.47 1900 1015.64 1903.01 1000 1908.54V1900H900V2400H1000V2250ZM1050 2000C1077.61 2000 1100 2022.39 1100 2050C1100 2077.61 1077.61 2100 1050 2100C1022.39 2100 1000 2077.61 1000 2050C1000 2022.39 1022.39 2000 1050 2000Z" fillRule="evenodd" clipRule="evenodd" fill="var(--lettering-fill)" />
        <path d="M1000 2850C1000 2822.39 1022.39 2800 1050 2800C1077.61 2800 1100 2822.39 1100 2850V3000H1200V2850C1200 2811.58 1185.56 2776.54 1161.81 2750C1185.56 2723.46 1200 2688.42 1200 2650C1200 2567.16 1132.84 2500 1050 2500C1032.47 2500 1015.64 2503.01 1000 2508.54V2500H900V3000H1000V2850ZM1050 2600C1077.61 2600 1100 2622.39 1100 2650C1100 2677.61 1077.61 2700 1050 2700C1022.39 2700 1000 2677.61 1000 2650C1000 2622.39 1022.39 2600 1050 2600Z" fillRule="evenodd" clipRule="evenodd" fill="var(--lettering-fill)" />
        <path d="M1400 2000V1900H1300V2200C1300 2310.46 1389.54 2400 1500 2400H1600V2300H1500C1444.77 2300 1400 2255.23 1400 2200V2100H1600V2000H1400Z" fillRule="evenodd" clipRule="evenodd" fill="var(--lettering-fill)" />
        <path d="M1850 2400H2000V2300H1850C1822.39 2300 1800 2277.61 1800 2250V2200H1850C1932.84 2200 2000 2132.84 2000 2050C2000 1967.16 1932.84 1900 1850 1900C1767.16 1900 1700 1967.16 1700 2050V2250C1700 2332.84 1767.16 2400 1850 2400ZM1800 2050C1800 2022.39 1822.39 2000 1850 2000C1877.61 2000 1900 2022.39 1900 2050C1900 2077.61 1877.61 2100 1850 2100C1822.39 2100 1800 2077.61 1800 2050Z" fillRule="evenodd" clipRule="evenodd" fill="var(--lettering-fill)" />
        <path d="M2400 2050C2400 2022.39 2422.39 2000 2450 2000C2477.61 2000 2500 2022.39 2500 2050V2400H2600V2050C2600 1967.16 2532.84 1900 2450 1900C2411.58 1900 2376.54 1914.44 2350 1938.19C2323.46 1914.44 2288.42 1900 2250 1900C2167.16 1900 2100 1967.16 2100 2050V2400H2200V2050C2200 2022.39 2222.39 2000 2250 2000C2277.61 2000 2300 2022.39 2300 2050V2400H2400V2050Z" fillRule="evenodd" clipRule="evenodd" fill="var(--lettering-fill)" />
        <circle cx="2150" cy="2550" r="50" fill="var(--lettering-fill)" />
        <rect x="2100" y="2700" width="100" height="300" fill="var(--lettering-fill)" />
        <path d="M500 2500V2600H600V3000H700V2600H800V2500H500Z" fill="var(--lettering-fill)" />
        <path d="M1300 2500H1400V2850C1400 2877.61 1422.39 2900 1450 2900C1477.61 2900 1500 2877.61 1500 2850V2500H1600V2850C1600 2932.84 1532.84 3000 1450 3000C1367.16 3000 1300 2932.84 1300 2850V2500Z" fillRule="evenodd" clipRule="evenodd" fill="var(--lettering-fill)" />
        <path d="M1700 2650V3000H1800V2991.46C1815.64 2996.99 1832.47 3000 1850 3000C1932.84 3000 2000 2932.84 2000 2850C2000 2811.58 1985.56 2776.54 1961.81 2750C1985.56 2723.46 2000 2688.42 2000 2650C2000 2567.16 1932.84 2500 1850 2500C1767.16 2500 1700 2567.16 1700 2650ZM1804 2850C1804 2877.61 1826.39 2900 1854 2900C1881.61 2900 1904 2877.61 1904 2850C1904 2822.39 1881.61 2800 1854 2800C1826.39 2800 1804 2822.39 1804 2850ZM1800 2650C1800 2622.39 1822.39 2600 1850 2600C1877.61 2600 1900 2622.39 1900 2650C1900 2677.61 1877.61 2700 1850 2700C1822.39 2700 1800 2677.61 1800 2650Z" fillRule="evenodd" clipRule="evenodd" fill="var(--lettering-fill)" />
        <path d="M2500 2650V3000H2600V2650C2600 2567.16 2532.84 2500 2450 2500C2432.47 2500 2415.64 2503.01 2400 2508.54V2500H2300V3000H2400V2650C2400 2622.39 2422.39 2600 2450 2600C2477.61 2600 2500 2622.39 2500 2650Z" fill="var(--lettering-fill)" />
      </g>
      <g fill="none" stroke="var(--lettering-line)" strokeWidth="1" vectorEffect="non-scaling-stroke">
        <rect x="2100" y="2700" width="100" height="300" vectorEffect="non-scaling-stroke" />
        <circle cx="2150" cy="2550" r="50" vectorEffect="non-scaling-stroke" />
        <rect x="1300" y="2500" width="100" height="400" vectorEffect="non-scaling-stroke" />
        <rect x="1500" y="2500" width="100" height="400" vectorEffect="non-scaling-stroke" />
        <circle cx="1450" cy="2850" r="150" vectorEffect="non-scaling-stroke" />
        <circle cx="1450" cy="2850" r="50" vectorEffect="non-scaling-stroke" />
        <circle cx="2450" cy="2650" r="150" vectorEffect="non-scaling-stroke" />
        <circle cx="2450" cy="2650" r="50" vectorEffect="non-scaling-stroke" />
        <rect x="2300" y="2500" width="100" height="500" vectorEffect="non-scaling-stroke" />
        <rect x="2400" y="2500" width="100" height="100" vectorEffect="non-scaling-stroke" />
        <rect x="2500" y="2600" width="100" height="400" vectorEffect="non-scaling-stroke" />
        <rect x="500" y="2500" width="300" height="100" vectorEffect="non-scaling-stroke" />
        <rect x="600" y="2500" width="100" height="500" vectorEffect="non-scaling-stroke" />
        <rect x="1700" y="2600" width="100" height="400" vectorEffect="non-scaling-stroke" />
        <rect x="1700" y="2600" width="100" height="400" vectorEffect="non-scaling-stroke" />
        <circle cx="1850" cy="2650" r="150" vectorEffect="non-scaling-stroke" />
        <circle cx="1850" cy="2850" r="150" vectorEffect="non-scaling-stroke" />
        <circle cx="1850" cy="2650" r="50" vectorEffect="non-scaling-stroke" />
        <circle cx="1854" cy="2850" r="50" vectorEffect="non-scaling-stroke" />
        <rect x="1700" y="2900" width="200" height="100" vectorEffect="non-scaling-stroke" />
        <rect x="500" y="1900" width="100" height="500" vectorEffect="non-scaling-stroke" />
        <rect x="700" y="1900" width="100" height="500" vectorEffect="non-scaling-stroke" />
        <circle cx="650" cy="2050" r="150" vectorEffect="non-scaling-stroke" />
        <circle cx="650" cy="2050" r="50" vectorEffect="non-scaling-stroke" />
        <rect x="1300" y="2000" width="300" height="100" vectorEffect="non-scaling-stroke" />
        <rect x="1300" y="1900" width="100" height="500" vectorEffect="non-scaling-stroke" />
        <circle cx="1500" cy="2200" r="200" vectorEffect="non-scaling-stroke" />
        <rect x="1500" y="2300" width="100" height="100" vectorEffect="non-scaling-stroke" />
        <circle cx="1500" cy="2200" r="100" vectorEffect="non-scaling-stroke" />
        <circle cx="2250" cy="2050" r="150" vectorEffect="non-scaling-stroke" />
        <circle cx="2450" cy="2050" r="150" vectorEffect="non-scaling-stroke" />
        <circle cx="2250" cy="2050" r="50" vectorEffect="non-scaling-stroke" />
        <circle cx="2450" cy="2050" r="50" vectorEffect="non-scaling-stroke" />
        <rect x="2100" y="2000" width="100" height="400" vectorEffect="non-scaling-stroke" />
        <rect x="2500" y="2000" width="100" height="400" vectorEffect="non-scaling-stroke" />
        <rect x="2300" y="2000" width="100" height="400" vectorEffect="non-scaling-stroke" />
        <path d="M2004 2050C2004 2132.84 1936.84 2200 1854 2200C1771.16 2200 1704 2132.84 1704 2050C1704 1967.16 1771.16 1900 1854 1900C1936.84 1900 2004 1967.16 2004 2050Z" vectorEffect="non-scaling-stroke" />
        <path d="M2004 2250C2004 2332.84 1936.84 2400 1854 2400C1771.16 2400 1704 2332.84 1704 2250C1704 2167.16 1771.16 2100 1854 2100C1936.84 2100 2004 2167.16 2004 2250Z" vectorEffect="non-scaling-stroke" />
        <path d="M1904 2050C1904 2077.61 1881.61 2100 1854 2100C1826.39 2100 1804 2077.61 1804 2050C1804 2022.39 1826.39 2000 1854 2000C1881.61 2000 1904 2022.39 1904 2050Z" vectorEffect="non-scaling-stroke" />
        <path d="M1904 2250C1904 2277.61 1881.61 2300 1854 2300C1826.39 2300 1804 2277.61 1804 2250C1804 2222.39 1826.39 2200 1854 2200C1881.61 2200 1904 2222.39 1904 2250Z" vectorEffect="non-scaling-stroke" />
        <path d="M1704 2000H1804V2300H1704V2000Z" vectorEffect="non-scaling-stroke" />
        <path d="M1804 2100H1904V2200H1804V2100Z" vectorEffect="non-scaling-stroke" />
        <path d="M1804 2300H2004V2400H1804V2300Z" vectorEffect="non-scaling-stroke" />
        <path d="M900 1900H1000V2400H900V1900Z" vectorEffect="non-scaling-stroke" />
        <path d="M1200 2050C1200 2132.84 1132.84 2200 1050 2200C967.157 2200 900 2132.84 900 2050C900 1967.16 967.157 1900 1050 1900C1132.84 1900 1200 1967.16 1200 2050Z" vectorEffect="non-scaling-stroke" />
        <path d="M1100 2200H1200V2400H1100V2200Z" vectorEffect="non-scaling-stroke" />
        <path d="M900 2100H1200V2200H900V2100Z" vectorEffect="non-scaling-stroke" />
        <path d="M900 2200H1100V2300H900V2200Z" vectorEffect="non-scaling-stroke" />
        <path d="M1200 2250C1200 2332.84 1132.84 2400 1050 2400C967.157 2400 900 2332.84 900 2250C900 2167.16 967.157 2100 1050 2100C1132.84 2100 1200 2167.16 1200 2250Z" vectorEffect="non-scaling-stroke" />
        <circle cx="1050" cy="2250" r="50" vectorEffect="non-scaling-stroke" />
        <path d="M1100 2050C1100 2077.61 1077.61 2100 1050 2100C1022.39 2100 1000 2077.61 1000 2050C1000 2022.39 1022.39 2000 1050 2000C1077.61 2000 1100 2022.39 1100 2050Z" vectorEffect="non-scaling-stroke" />
        <path d="M1000 2000H1100V2200H1000V2000Z" vectorEffect="non-scaling-stroke" />
        <path d="M900 2500H1000V3000H900V2500Z" vectorEffect="non-scaling-stroke" />
        <path d="M1200 2650C1200 2732.84 1132.84 2800 1050 2800C967.157 2800 900 2732.84 900 2650C900 2567.16 967.157 2500 1050 2500C1132.84 2500 1200 2567.16 1200 2650Z" vectorEffect="non-scaling-stroke" />
        <path d="M1100 2800H1200V3000H1100V2800Z" vectorEffect="non-scaling-stroke" />
        <path d="M900 2700H1200V2800H900V2700Z" vectorEffect="non-scaling-stroke" />
        <path d="M900 2800H1100V2900H900V2800Z" vectorEffect="non-scaling-stroke" />
        <path d="M1200 2850C1200 2932.84 1132.84 3000 1050 3000C967.157 3000 900 2932.84 900 2850C900 2767.16 967.157 2700 1050 2700C1132.84 2700 1200 2767.16 1200 2850Z" vectorEffect="non-scaling-stroke" />
        <circle cx="1050" cy="2850" r="50" vectorEffect="non-scaling-stroke" />
        <path d="M1100 2650C1100 2677.61 1077.61 2700 1050 2700C1022.39 2700 1000 2677.61 1000 2650C1000 2622.39 1022.39 2600 1050 2600C1077.61 2600 1100 2622.39 1100 2650Z" vectorEffect="non-scaling-stroke" />
        <path d="M1000 2600H1100V2800H1000V2600Z" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
});

/** Construction outlines only, shown on the opened page. */
export const OutlineLettering = memo(function OutlineLettering() {
  return (
    <svg
      aria-hidden="true"
      width="504"
      height="264"
      viewBox="500 500 2100 1100"
      className="block overflow-visible"
    >
      <g fill="none" stroke="var(--lettering-line)" strokeWidth="1" vectorEffect="non-scaling-stroke">
        <rect x="2100" y="1300" width="100" height="300" vectorEffect="non-scaling-stroke"/>
        <circle cx="2150" cy="1150" r="50" vectorEffect="non-scaling-stroke"/>
        <rect x="1300" y="1100" width="100" height="400" vectorEffect="non-scaling-stroke"/>
        <rect x="1500" y="1100" width="100" height="400" vectorEffect="non-scaling-stroke"/>
        <circle cx="1450" cy="1450" r="150" vectorEffect="non-scaling-stroke"/>
        <circle cx="1450" cy="1450" r="50" vectorEffect="non-scaling-stroke"/>
        <circle cx="2450" cy="1250" r="150" vectorEffect="non-scaling-stroke"/>
        <circle cx="2450" cy="1250" r="50" vectorEffect="non-scaling-stroke"/>
        <rect x="2300" y="1100" width="100" height="500" vectorEffect="non-scaling-stroke"/>
        <rect x="2400" y="1100" width="100" height="100" vectorEffect="non-scaling-stroke"/>
        <rect x="2500" y="1200" width="100" height="400" vectorEffect="non-scaling-stroke"/>
        <rect x="500" y="1100" width="300" height="100" vectorEffect="non-scaling-stroke"/>
        <rect x="600" y="1100" width="100" height="500" vectorEffect="non-scaling-stroke"/>
        <rect x="1700" y="1200" width="100" height="400" vectorEffect="non-scaling-stroke"/>
        <rect x="1700" y="1200" width="100" height="400" vectorEffect="non-scaling-stroke"/>
        <circle cx="1850" cy="1250" r="150" vectorEffect="non-scaling-stroke"/>
        <circle cx="1850" cy="1450" r="150" vectorEffect="non-scaling-stroke"/>
        <circle cx="1850" cy="1250" r="50" vectorEffect="non-scaling-stroke"/>
        <circle cx="1854" cy="1450" r="50" vectorEffect="non-scaling-stroke"/>
        <rect x="1700" y="1500" width="200" height="100" vectorEffect="non-scaling-stroke"/>
        <rect x="500" y="500" width="100" height="500" vectorEffect="non-scaling-stroke"/>
        <rect x="700" y="500" width="100" height="500" vectorEffect="non-scaling-stroke"/>
        <circle cx="650" cy="650" r="150" vectorEffect="non-scaling-stroke"/>
        <circle cx="650" cy="650" r="50" vectorEffect="non-scaling-stroke"/>
        <rect x="1300" y="600" width="300" height="100" vectorEffect="non-scaling-stroke"/>
        <rect x="1300" y="500" width="100" height="500" vectorEffect="non-scaling-stroke"/>
        <circle cx="1500" cy="800" r="200" vectorEffect="non-scaling-stroke"/>
        <rect x="1500" y="900" width="100" height="100" vectorEffect="non-scaling-stroke"/>
        <circle cx="1500" cy="800" r="100" vectorEffect="non-scaling-stroke"/>
        <circle cx="2250" cy="650" r="150" vectorEffect="non-scaling-stroke"/>
        <circle cx="2450" cy="650" r="150" vectorEffect="non-scaling-stroke"/>
        <circle cx="2250" cy="650" r="50" vectorEffect="non-scaling-stroke"/>
        <circle cx="2450" cy="650" r="50" vectorEffect="non-scaling-stroke"/>
        <rect x="2100" y="600" width="100" height="400" vectorEffect="non-scaling-stroke"/>
        <rect x="2500" y="600" width="100" height="400" vectorEffect="non-scaling-stroke"/>
        <rect x="2300" y="600" width="100" height="400" vectorEffect="non-scaling-stroke"/>
        <path d="M2004 650C2004 732.843 1936.84 800 1854 800C1771.16 800 1704 732.843 1704 650C1704 567.157 1771.16 500 1854 500C1936.84 500 2004 567.157 2004 650Z" vectorEffect="non-scaling-stroke"/>
        <path d="M2004 850C2004 932.843 1936.84 1000 1854 1000C1771.16 1000 1704 932.843 1704 850C1704 767.157 1771.16 700 1854 700C1936.84 700 2004 767.157 2004 850Z" vectorEffect="non-scaling-stroke"/>
        <path d="M1904 650C1904 677.614 1881.61 700 1854 700C1826.39 700 1804 677.614 1804 650C1804 622.386 1826.39 600 1854 600C1881.61 600 1904 622.386 1904 650Z" vectorEffect="non-scaling-stroke"/>
        <path d="M1904 850C1904 877.614 1881.61 900 1854 900C1826.39 900 1804 877.614 1804 850C1804 822.386 1826.39 800 1854 800C1881.61 800 1904 822.386 1904 850Z" vectorEffect="non-scaling-stroke"/>
        <path d="M1704 600H1804V900H1704V600Z" vectorEffect="non-scaling-stroke"/>
        <path d="M1804 700H1904V800H1804V700Z" vectorEffect="non-scaling-stroke"/>
        <path d="M1804 900H2004V1000H1804V900Z" vectorEffect="non-scaling-stroke"/>
        <path d="M900 500H1000V1000H900V500Z" vectorEffect="non-scaling-stroke"/>
        <path d="M1200 650C1200 732.843 1132.84 800 1050 800C967.157 800 900 732.843 900 650C900 567.157 967.157 500 1050 500C1132.84 500 1200 567.157 1200 650Z" vectorEffect="non-scaling-stroke"/>
        <path d="M1100 800H1200V1000H1100V800Z" vectorEffect="non-scaling-stroke"/>
        <path d="M900 700H1200V800H900V700Z" vectorEffect="non-scaling-stroke"/>
        <path d="M900 800H1100V900H900V800Z" vectorEffect="non-scaling-stroke"/>
        <path d="M1200 850C1200 932.843 1132.84 1000 1050 1000C967.157 1000 900 932.843 900 850C900 767.157 967.157 700 1050 700C1132.84 700 1200 767.157 1200 850Z" vectorEffect="non-scaling-stroke"/>
        <circle cx="1050" cy="850" r="50" vectorEffect="non-scaling-stroke"/>
        <path d="M1100 650C1100 677.614 1077.61 700 1050 700C1022.39 700 1000 677.614 1000 650C1000 622.386 1022.39 600 1050 600C1077.61 600 1100 622.386 1100 650Z" vectorEffect="non-scaling-stroke"/>
        <path d="M1000 600H1100V800H1000V600Z" vectorEffect="non-scaling-stroke"/>
        <path d="M900 1100H1000V1600H900V1100Z" vectorEffect="non-scaling-stroke"/>
        <path d="M1200 1250C1200 1332.84 1132.84 1400 1050 1400C967.157 1400 900 1332.84 900 1250C900 1167.16 967.157 1100 1050 1100C1132.84 1100 1200 1167.16 1200 1250Z" vectorEffect="non-scaling-stroke"/>
        <path d="M1100 1400H1200V1600H1100V1400Z" vectorEffect="non-scaling-stroke"/>
        <path d="M900 1300H1200V1400H900V1300Z" vectorEffect="non-scaling-stroke"/>
        <path d="M900 1400H1100V1500H900V1400Z" vectorEffect="non-scaling-stroke"/>
        <path d="M1200 1450C1200 1532.84 1132.84 1600 1050 1600C967.157 1600 900 1532.84 900 1450C900 1367.16 967.157 1300 1050 1300C1132.84 1300 1200 1367.16 1200 1450Z" vectorEffect="non-scaling-stroke"/>
        <circle cx="1050" cy="1450" r="50" vectorEffect="non-scaling-stroke"/>
        <path d="M1100 1250C1100 1277.61 1077.61 1300 1050 1300C1022.39 1300 1000 1277.61 1000 1250C1000 1222.39 1022.39 1200 1050 1200C1077.61 1200 1100 1222.39 1100 1250Z" vectorEffect="non-scaling-stroke"/>
        <path d="M1000 1200H1100V1400H1000V1200Z" vectorEffect="non-scaling-stroke"/>
      </g>
    </svg>
  );
});
