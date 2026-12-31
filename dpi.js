/**
 * Zero-dependency DPI and print-size calculation helpers.
 * Free companion utility for https://pix.thedefinite.one
 */

export function requiredPixels(widthIn, heightIn, dpi = 300) {
  return {
    widthPx: Math.round(widthIn * dpi),
    heightPx: Math.round(heightIn * dpi),
  };
}

export function computePrintSize(widthPx, heightPx, dpi = 300) {
  return {
    widthIn: Number((widthPx / dpi).toFixed(2)),
    heightIn: Number((heightPx / dpi).toFixed(2)),
  };
}

export function maxSafeDpi(widthPx, heightPx, targetWidthIn, targetHeightIn) {
  return Math.floor(Math.min(widthPx / targetWidthIn, heightPx / targetHeightIn));
}

export function fitContain(srcW, srcH, dstW, dstH) {
  const scale = Math.min(dstW / srcW, dstH / srcH);
  return {
    width: Math.round(srcW * scale),
    height: Math.round(srcH * scale),
    offsetX: Math.round((dstW - srcW * scale) / 2),
    offsetY: Math.round((dstH - srcH * scale) / 2),
  };
}
