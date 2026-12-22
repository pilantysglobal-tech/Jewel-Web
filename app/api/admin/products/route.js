import { adminReply as reply, isAdmin } from "../../../lib/admin-session";
import { diamondTypes, parseProductSizes, puritiesByMetal } from "../../../lib/product-options";
import Product from "../../../models/product";
import { dbConnect } from "../../../utils/mongoose";

const fields = {
  productName: "text",
  description: "text",
  status: ["live", "inactive"],
  metalPrice: "number",
  makingCharges: "number",
  diamondPrice: "number",
  diamondWeight: "number",
  grossWeight: "number",
  netWeight: "number",
  color: "text",
  metal: Object.keys(puritiesByMetal),
  purity: Object.values(puritiesByMetal).flat(),
  diamondType: [null, ...Object.keys(diamondTypes)],
  amountINR: "amount",
  sizes: "sizes",
};
const projection = ["itemNo", "category", "updatedAt", ...Object.keys(fields)].join(" ");

export async function GET(request) {
  if (!isAdmin(request)) return reply({ error: "Sign in with the admin password." }, 401);
  const params = request.nextUrl.searchParams;
  const page = Number(params.get("page") || 1);
  if (!Number.isSafeInteger(page) || page < 1 || page > 1000) {
    return reply({ error: "Invalid page." }, 400);
  }
  const search = (params.get("q") || "").trim().slice(0, 100);
  const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = escaped
    ? { $or: [{ productName: new RegExp(escaped, "i") }, { itemNo: new RegExp(escaped, "i") }] }
    : {};
  const limit = 25;
  try {
    await dbConnect();
    const products = await Product.find(match).select(projection).sort({ _id: 1 })
      .skip((page - 1) * limit).limit(limit + 1).lean();
    return reply({ products: products.slice(0, limit), hasMore: products.length > limit });
  } catch {
    return reply({ error: "Could not load products." }, 500);
  }
}

export async function PATCH(request) {
  if (!isAdmin(request)) return reply({ error: "Sign in with the admin password." }, 401);
  const input = await request.json().catch(() => null);
  const { id, updatedAt, changes } = input || {};
  const version = updatedAt == null ? null : new Date(updatedAt);
  if (typeof id !== "string" || !/^[a-f0-9]{24}$/i.test(id) ||
      (version && (typeof updatedAt !== "string" || !Number.isFinite(version.getTime()))) ||
      !changes || typeof changes !== "object" || Array.isArray(changes)) {
    return reply({ error: "Invalid product update." }, 400);
  }

  const update = {};
  for (const [key, value] of Object.entries(changes)) {
    if (!Object.hasOwn(fields, key)) return reply({ error: "Unsupported product field." }, 400);
    const type = fields[key];
    if (type === "sizes") {
      const sizes = parseProductSizes(value);
      if (sizes === undefined) return reply({ error: "Enter up to 30 valid size labels." }, 400);
      update[key] = sizes;
    } else if (type === "text") {
      const max = key === "color" ? 100 : key === "productName" ? 200 : 5000;
      if (typeof value !== "string" || (key !== "color" && !value.trim()) || value.length > max) {
        return reply({ error: `Enter a value of up to ${max} characters for ${key}.` }, 400);
      }
      update[key] = value.trim();
    } else {
      const valid = Array.isArray(type) ? type.includes(value) :
        (type === "amount" && value === null) || (Number.isFinite(value) && value >= 0);
      if (!valid) return reply({ error: `Invalid value for ${key}.` }, 400);
      update[key] = value;
    }
  }
  if (("metal" in update || "purity" in update) && !puritiesByMetal[update.metal]?.includes(update.purity)) {
    return reply({ error: "Select a purity that matches the metal." }, 400);
  }
  if (!Object.keys(update).length) return reply({ error: "No changes to save." }, 400);

  try {
    await dbConnect();
    const product = await Product.findOneAndUpdate(
      { _id: id, updatedAt: version },
      { $set: update },
      { new: true, runValidators: true },
    ).select(projection).lean();
    if (!product) return reply({ error: "This product changed or was removed. Reload products and try again." }, 409);
    return reply({ product });
  } catch {
    return reply({ error: "Could not save the product." }, 500);
  }
}
