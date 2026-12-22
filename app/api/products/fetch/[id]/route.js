import mongoose from "mongoose";
import { dbConnect } from '../../../../utils/mongoose';
import Product from '../../../../models/product';
import { getCurrencyRate, convertFromINR } from '../../../../utils/currency';
import { calcTotalPriceINR } from '../../../../utils/pricing';
import { NextResponse } from 'next/server';

const API_KEY = process.env.NEXT_PUBLIC_API_KEY;

export async function GET(req, { params }) {
  const { id } = await params;
  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ message: "Product not found" }, { status: 404 });
  }

  const authKey = req.headers.get("x-api-key");
  if (!authKey || authKey !== API_KEY) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(req.url);
  const currencyCode = url.searchParams.get("currency") || "INR"; // 👈 NEW

  try {
    await dbConnect();

    const product = await Product.findById(id);
    if (!product || product.status !== "live") {
      return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }

    const { rateInINR, symbol, code } = await getCurrencyRate(currencyCode); // 👈 NEW
    const priceINR = calcTotalPriceINR(product);

    return NextResponse.json({
      ...product.toObject(),
      totalPrice: convertFromINR(priceINR, rateInINR), // 👈 converted
      currencySymbol: symbol,                           // 👈 NEW
      currencyCode: code,                               // 👈 NEW
    });
  } catch (error) {
    console.error("PRODUCT FETCH ERROR:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}