export const getPurityMultiplier = (metal, purity) => {
  const goldMap = { "24K": 1, "22K": 0.916, "20K": 0.833, "18K": 0.78, "14K": 0.615, "9K": 0.415 };
  const silverMap = { "999 Silver": 1, "950 Silver": 0.95, "925 Silver": 0.925, "900 Silver": 0.9, "800 Silver": 0.8 };
  if (metal === "gold") return goldMap[purity] || 1;
  if (metal === "silver") return silverMap[purity] || 1;
  return 1;
};

export const calcTotalPriceINR = (product) => {
  if (Number.isFinite(product.amountINR) && product.amountINR >= 0) return product.amountINR;
  if (product.metal === "silver") return Number(product.metalPrice) || 0;
  const netWeight = Number(product.netWeight) || 0;
  const metalPrice = Number(product.metalPrice) || 0;
  const makingCharges = Number(product.makingCharges) || 0;
  const diamondPrice = Number(product.diamondPrice) || 0;
  const purityMultiplier = getPurityMultiplier(product.metal, product.purity);
  return Math.ceil(netWeight * metalPrice * purityMultiplier + makingCharges + diamondPrice);
};
