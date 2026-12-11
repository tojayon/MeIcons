export function iconName(file) {
  const name = file.slice(0, -4);
  if (!/^[a-z][a-z0-9]*(?:-[a-z][a-z0-9]*)*$/.test(name)) {
    throw new Error(`Invalid icon filename: ${file}`);
  }
  return name;
}

export function renderIconGrid(icons) {
  const columns = 5;
  const cellWidth = 144;
  const cellHeight = 100;
  const width = columns * cellWidth;
  const height = Math.max(1, Math.ceil(icons.length / columns)) * cellHeight;
  const cells = icons.map(({ name, svg }, index) => {
    const x = (index % columns) * cellWidth;
    const y = Math.floor(index / columns) * cellHeight;
    const center = cellWidth / 2;
    const label = name.length > 18 ? `${name.slice(0, 17)}…` : name;
    const image = Buffer.from(svg.replaceAll("\r\n", "\n")).toString("base64");
    return `  <g transform="translate(${x} ${y})">
    <title>${name}</title>
    <image href="data:image/svg+xml;base64,${image}" x="${center - 18}" y="19" width="36" height="36"/>
    <text x="${center}" y="76">${label}</text>
  </g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="MeIcons">
  <rect width="100%" height="100%" rx="6" fill="#f6f8fa"/>
  <g fill="#25292e" font-family="system-ui, sans-serif" font-size="15" text-anchor="middle">
${cells.join("\n")}
  </g>
</svg>\n`;
}
