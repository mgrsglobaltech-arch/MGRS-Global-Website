export const PALETTE_EVENT = "mgrs:command-palette";
export const openCommandPalette = () => window.dispatchEvent(new Event(PALETTE_EVENT));
