import { dbConnect } from "../../utils/mongoose";
import Product from "../../models/product";
import { getCurrencyRate, convertFromINR } from "../../utils/currency";
import { calcTotalPriceINR } from "../../utils/pricing";
import { NextResponse } from "next/server";

const API_KEY = process.env.NEXT_PUBLIC_API_KEY;

export async function GET(req) {
  const authKey = req.headers.get("x-api-key");
  if (!authKey || authKey !== API_KEY) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(req.url);
  const page         = parseInt(url.searchParams.get("page"))     || 1;
  const limit        = parseInt(url.searchParams.get("limit"))    || 20;
  const category     = url.searchParams.get("category");
  const purity       = url.searchParams.get("purity");
  const currencyCode = url.searchParams.get("currency") || "INR"; // 👈 NEW
  const skip         = (page - 1) * limit;

  try {
    await dbConnect();

    // Fetch currency rate once for the whole batch
    const { rateInINR, symbol, code } = await getCurrencyRate(currencyCode); // 👈 NEW

    const query = { status: "live" };
    if (category) query.category = category;
    if (purity) {
      const purities = purity.split(",").map(p => p.trim()).filter(Boolean);
      query.purity = purities.length === 1 ? purities[0] : { $in: purities };
    }

    const products = await Product.aggregate([
      { $match: query },
      {
        $addFields: {
          _isUnavailable: {
            $cond: [
              {
                $or: [
                  { $eq: [{ $ifNull: ["$img1", ""] }, ""] },
                  {
                    $regexMatch: {
                      input: { $ifNull: ["$img1", ""] },
                      regex: "res\\.cloudinary\\.com",
                      options: "i",
                    },
                  },
                ],
              },
              1,
              0,
            ],
          },
        },
      },
      { $sort: { _isUnavailable: 1, _id: 1 } },
      { $skip: skip },
      { $limit: limit },
      { $project: { _isUnavailable: 0 } },
    ]);

    const secureProducts = products.map((product) => {
      const priceINR = calcTotalPriceINR(product);
      return {
        ...product,
        totalPrice: convertFromINR(priceINR, rateInINR), // 👈 converted
        currencySymbol: symbol,                           // 👈 NEW
        currencyCode: code,                               // 👈 NEW
      };
    });

    return NextResponse.json(secureProducts);
  } catch (error) {
    console.error("PRODUCT FETCH ERROR:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}