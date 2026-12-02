// Home Assistant's spacing tokens (--ha-space-1 … --ha-space-12, defined once in index.html), for the layouts worked out in script
export const haSpace = (n) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ha-space-' + n)) || n * 4;
