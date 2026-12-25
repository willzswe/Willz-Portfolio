const paths = {
  repo: '<path d="M5 18V5a2 2 0 0 1 2-2h12v14H7a2 2 0 1 0 0 4h12M17 17v4M9 3v8l3-2 3 2V3"/>',
  star: '<path d="m12 2 3.1 6.3 7 1-5 4.9 1.2 7-6.3-3.3-6.3 3.3 1.2-7-5-4.9 7-1Z"/>',
  users: '<circle cx="9" cy="9" r="4"/><path d="M1 20a8 8 0 0 1 16 0M16 5a4 4 0 1 1 0 8 7 7 0 0 1 7 7"/>',
  branch: '<circle cx="6" cy="5" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><path d="M6 7.5v9m12-9q0 5-6 5t-6 4"/>',
  flame: '<path d="M12 22a8 8 0 0 1-7-12l2 3c3-4 0-6 4-11 0 4 8 5 6 11l3-3c2 6-1 12-8 12Z"/>',
  bolt: '<path d="m14 2-10 12h7l-1 8 10-12h-7Z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v5m10-5v5M3 10h18m-12 5 2 2 4-4"/>',
  menu: '<path d="M4 5h16M4 12h16M4 19h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  back: '<path d="M19 12H5m7-7-7 7 7 7"/>',
  expand: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  arrow: '<path d="M5 19 19 5M6 5h13v13"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.7 1.7M18.3 18.3 20 20M4 20l1.7-1.7M18.3 5.7 20 4"/>',
  moon: '<path d="M20.9 13a9 9 0 0 1-10-10A9 9 0 1 0 20.9 13Z"/>',
  linkedin: '<circle fill="currentColor" stroke="none" cx="6" cy="6.5" r="1.6"/><path stroke-width="2.7" stroke-linecap="butt" d="M6 10v9m5-9v9m0-5a3.4 3.4 0 1 1 6.8 0v5"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.7" r=".3"/>',
  x: '<path stroke-width="1.4" d="M3 3h5.5L21 21h-5.5L3 3Zm0 18 7.6-8.6M13.4 11 20.5 3"/>',
  github: '<path stroke="none" fill="currentColor" d="M12 1a11 11 0 0 0-3.5 21.43c.55.1.75-.23.75-.53v-2c-3 .65-3.66-1.3-3.66-1.3-.5-1.27-1.23-1.61-1.23-1.61-1-.69.08-.67.08-.67 1.1.08 1.69 1.14 1.69 1.14 1 1.68 2.59 1.2 3.22.92.1-.71.38-1.2.7-1.47-2.45-.28-5.02-1.22-5.02-5.44 0-1.2.43-2.2 1.14-2.97-.11-.28-.49-1.4.11-2.92 0 0 .93-.3 3.03 1.13a10.54 10.54 0 0 1 5.52 0c2.11-1.43 3.03-1.13 3.03-1.13.6 1.52.22 2.64.1 2.92a4.28 4.28 0 0 1 1.15 2.97c0 4.23-2.58 5.15-5.04 5.43.4.34.75 1.02.75 2.06v2.94c0 .3.2.64.76.53A11 11 0 0 0 12 1Z"/>',
  whatsapp: '<path stroke-width="1.5" d="M4.2 17.2a9.3 9.3 0 1 1 3 3L3 21.5z"/><path fill="currentColor" stroke="none" d="M8 6.5h1.4l1.4 3.2-1.1 1.5a9.2 9.2 0 0 0 3.7 3.5l1.4-1.7 3 1.4c.3 2.4-1.7 3.6-3.8 3C10 16 4.1 9.7 8 6.5Z"/>',
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="3" fill="currentColor" stroke="none"/><path d="m2 9 10 4 10-4" stroke="var(--color-accent)"/>',
};

const sizes = { menu: 30, close: 24, download: 20, back: 28 };

export function icon(name) {
  const size = sizes[name] || 16;
  if (!paths[name]) throw new Error("Unknown icon " + name);
  return `<svg aria-hidden="true" class="icon-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}
