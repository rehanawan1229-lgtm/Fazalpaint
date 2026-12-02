// Turns the product list into product lines with one entry per shade (sizes of the same shade are merged).
export function buildLines(products) {
  const list = Array.isArray(products) ? products : [];
  const parents = new Map(list.filter((p) => !p.parent_product_id).map((p) => [p.id, p]));
  const lines = new Map();
  list.forEach((p) => {
    const hex = p.swatch_hex || '';
    const name = p.color_name || '';
    const code = p.color_code || '';
    if (!hex || !(name || code)) return;
    const parentId = p.parent_product_id || p.id;
    const parent = parents.get(parentId) || p;
    if (!lines.has(parentId)) lines.set(parentId, { id: parentId, title: parent.name, brand: parent.brand || p.brand || '', shades: new Map() });
    const line = lines.get(parentId);
    const key = `${code}|${name}`;
    if (!line.shades.has(key)) line.shades.set(key, { key, name, code, hex, variants: [] });
    line.shades.get(key).variants.push(p);
  });
  return [...lines.values()]
    .map((line) => ({
      ...line,
      shades: [...line.shades.values()].map((shade) => ({ ...shade, inStock: shade.variants.some((v) => Boolean(v.in_stock)) }))
    }))
    .filter((line) => line.shades.length > 0);
}
