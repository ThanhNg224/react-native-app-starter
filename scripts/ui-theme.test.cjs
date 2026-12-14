const { readFileSync } = require('node:fs');
const path = require('node:path');

const css = readFileSync(path.join(__dirname, '..', 'global.css'), 'utf8');
const themes = Object.fromEntries(
  Array.from(css.matchAll(/@variant (light|dark)\s*\{([^}]+)\}/g), ([, theme, body]) => [
    theme,
    Object.fromEntries(
      Array.from(body.matchAll(/--color-([\w-]+):\s*(#[\da-f]{6})\s*;/gi), ([, token, color]) => [
        token,
        color,
      ])
    ),
  ])
);

function rgb(hex) {
  return [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
}

function luminance(channels) {
  const [r, g, b] = channels.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(foreground, background) {
  const [f, b] = [foreground, background].map(luminance);
  return (Math.max(f, b) + 0.05) / (Math.min(f, b) + 0.05);
}

describe.each(['light', 'dark'])('%s UI contrast', (theme) => {
  test.each([
    ['foreground', 'background'],
    ['card-foreground', 'card'],
    ['popover-foreground', 'popover'],
    ['muted-foreground', 'background'],
    ['muted-foreground', 'card'],
    ['primary-foreground', 'primary'],
    ['secondary-foreground', 'secondary'],
    ['accent-foreground', 'accent'],
    ['destructive-foreground', 'destructive'],
    ['destructive', 'background'],
    ['success-foreground', 'success'],
    ['warning-foreground', 'warning'],
    ['info-foreground', 'info'],
  ])('%s on %s meets 4.5:1 for normal text', (foreground, background) => {
    const tokens = themes[theme];
    expect(contrast(rgb(tokens[foreground]), rgb(tokens[background]))).toBeGreaterThanOrEqual(4.5);
  });

  test.each([
    ['control-border', 'background'],
    ['control-border', 'card'],
    ['control-border', 'popover'],
    ['ring', 'background'],
    ['ring', 'card'],
  ])('%s on %s meets 3:1 for non-text UI', (foreground, background) => {
    const tokens = themes[theme];
    expect(contrast(rgb(tokens[foreground]), rgb(tokens[background]))).toBeGreaterThanOrEqual(3);
  });

  test('input still has a visible border with the actual dark translucent fill', () => {
    const tokens = themes[theme];
    const background = rgb(tokens.background);
    const alpha = theme === 'dark' ? 0.3 : 0;
    const fill = rgb(tokens.input).map((channel, index) => {
      return channel * alpha + background[index] * (1 - alpha);
    });
    expect(contrast(rgb(tokens['control-border']), fill)).toBeGreaterThanOrEqual(3);
  });
});
