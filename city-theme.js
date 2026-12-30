// The theme of this city: its colours and its small logo. NEW FOR EVERY CITY, see "Themes" in MANUAL.md of the Cordoba repository. Nothing else in the app knows them.
// Barcelona: warm sandstone of the old town, the deep blue-green of the sea, and small touches of Gaudí's broken tiles. Logo: own simple drawing of the Sagrada Família.
const CITY_THEME = {
  name: 'Barcelona',                       // both texts are translated in the language files
  note: 'Sandstone, sea and Gaudí’s mosaics',
  dark: false,                             // true if the background is dark
  page: {                                  // the panel, tabs and buttons
    back: '#fdf6e9', soft: '#f3e7d0', line: '#e2d0ad', text: '#23302f', quiet: '#5d6358',
    main: '#0f6266', onMain: '#fffaf0',    // buttons, links, pins
    bar: '#0c4f53', onBar: '#f7ead0',      // the row of tabs and the message box
    seen: '#f29a2e', onSeen: '#2d1a03',    // visited: always a clear orange or yellow
    closed: '#b3261e'
  },
  route: { line: '#0c5458', edge: '#fffaf0', later: '#7fa8a6' },
  map: {                                   // the street map is painted with these
    ground: '#f8efdc', building: '#ead8b8', wall: '#ccb088', street: '#fffdf8', road: '#ffedbf', bigRoad: '#ffd3a1',
    water: '#8fcbd0', grass: '#d2dca6', wood: '#b0c68a', sign: '#a2502c', shop: '#b23a5c', transport: '#1d6f8c', text: '#2b3331'
  },
  // about 64 by 64, own drawing, no text, readable at 48 pixels
  logo: `<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#fbf2e0"/><path fill="#c79a5e" d="M7.5 57C7.5 40.3 10.4 26.7 14 20C17.6 26.7 20.5 40.3 20.5 57ZM43.5 57C43.5 40.3 46.4 26.7 50 20C53.6 26.7 56.5 40.3 56.5 57Z"/><path fill="#a87642" d="M18 57C18 36.3 21.1 19.3 25 11C28.9 19.3 32 36.3 32 57ZM32 57C32 36.3 35.1 19.3 39 11C42.9 19.3 46 36.3 46 57Z"/><path fill="#fbf2e0" d="M12.4 33h3.2v3.4h-3.2zM12.4 39h3.2v3.4h-3.2zM12.4 45h3.2v3.4h-3.2zM48.4 33h3.2v3.4h-3.2zM48.4 39h3.2v3.4h-3.2zM48.4 45h3.2v3.4h-3.2zM23.4 26h3.2v3.4h-3.2zM23.4 32h3.2v3.4h-3.2zM23.4 38h3.2v3.4h-3.2zM23.4 44h3.2v3.4h-3.2zM37.4 26h3.2v3.4h-3.2zM37.4 32h3.2v3.4h-3.2zM37.4 38h3.2v3.4h-3.2zM37.4 44h3.2v3.4h-3.2z"/><circle cx="14" cy="18.5" r="3.6" fill="#e2603f"/><circle cx="25" cy="9.5" r="3.6" fill="#f0b429"/><circle cx="39" cy="9.5" r="3.6" fill="#1aa39a"/><circle cx="50" cy="18.5" r="3.6" fill="#e2603f"/><path fill="#0f5a5e" d="M7 57V51Q19 50 24 44Q32 36 40 44Q45 50 57 51V57Z"/><path fill="#fbf2e0" d="M27.5 57V52a4.5 5.5 0 0 1 9 0V57Z"/><path fill="#1aa39a" d="M5 57h54v3H5z"/></svg>`
};
