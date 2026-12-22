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

  const { searchParams } = new URL(req.url);
  const keyword = (searchParams.get("q") || "").trim();
  const currencyCode = searchParams.get("currency") || "INR";

  try {
    await dbConnect();
    const { rateInINR, symbol, code } = await getCurrencyRate(currencyCode);

    const query = { status: "live" };
    if (keyword) {
      const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      query.$or = [
        { productName: regex },
        { description: regex },
        { category: regex },
        { itemNo: regex },
      ];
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
      { $project: { _isUnavailable: 0 } },
    ]);

    const priced = products.map((product) => {
      const priceINR = calcTotalPriceINR(product);
      return {
        ...product,
        totalPrice: convertFromINR(priceINR, rateInINR),
        currencySymbol: symbol,
        currencyCode: code,
      };
    });

    return NextResponse.json(priced);
  } catch (err) {
    console.error("Search error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
