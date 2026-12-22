export const puritiesByMetal = {
  gold: ["9K", "14K", "18K", "20K", "22K", "24K"],
  silver: ["800 Silver", "900 Silver", "925 Silver", "950 Silver", "999 Silver"],
};

export const diamondTypes = {
  none: "None",
  natural: "Natural diamond",
  lab_grown: "Lab-grown diamond",
  moissanite: "Moissanite",
};

export function hasProductStone(product) {
  return product.diamondType ? product.diamondType !== "none" : Number(product.diamondWeight) > 0;
}

export function parseProductSizes(value) {
  if (value === null) return null;
  if (!Array.isArray(value) || value.length < 1 || value.length > 30) return undefined;
  if (value.some(size => typeof size !== "string" || !/^[A-Za-z0-9][A-Za-z0-9 ./'"-]{0,23}$/.test(size.trim()))) return undefined;
  return [...new Set(value.map(size => size.trim()))];
}
