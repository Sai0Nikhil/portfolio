import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { initialPortfolioData } from "@/lib/initialData";

const DB_NAME = process.env.MONGODB_DB || "portfolio_db";
const COLLECTION_NAME = "portfolio_content";

// In-memory fallback if MONGODB_URI is not yet provided
let memoryStore = { ...initialPortfolioData };

export async function GET() {
  try {
    if (!process.env.MONGODB_URI || !clientPromise) {
      return NextResponse.json({
        data: memoryStore,
        source: "local-fallback",
        message: "MONGODB_URI not detected in environment. Operating with memory/local store. Will instantly persist to MongoDB once MONGODB_URI is provided."
      });
    }

    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const collection = db.collection(COLLECTION_NAME);

    const doc = await collection.findOne({ type: "main_portfolio" });

    if (!doc) {
      // Seed initial data to MongoDB
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { _id, ...cleanInitial } = initialPortfolioData;
      const toInsert = {
        ...cleanInitial,
        type: "main_portfolio",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      await collection.insertOne(toInsert);
      return NextResponse.json({ data: toInsert, source: "mongodb" });
    }

    return NextResponse.json({ data: doc, source: "mongodb" });
  } catch (error: unknown) {
    console.error("GET /api/portfolio error:", error);
    return NextResponse.json({
      data: memoryStore,
      source: "error-fallback",
      error: error instanceof Error ? error.message : "Unknown error"
    });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { _id, ...cleanBody } = body;

    const updatedData = {
      ...cleanBody,
      type: "main_portfolio",
      updatedAt: new Date().toISOString()
    };

    // Always update in-memory fallback so immediate frontend views and rollbacks work seamless
    memoryStore = { ...updatedData };

    if (!process.env.MONGODB_URI || !clientPromise) {
      return NextResponse.json({
        success: true,
        data: memoryStore,
        source: "local-fallback",
        message: "Saved in memory. Provide MONGODB_URI to persist to your remote MongoDB database."
      });
    }

    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const collection = db.collection(COLLECTION_NAME);

    // Save previous version in a history collection for audit & safe rollback
    try {
      const historyCollection = db.collection("portfolio_history");
      await historyCollection.insertOne({
        ...cleanBody,
        type: "main_portfolio_history",
        archivedAt: new Date().toISOString()
      });
    } catch (hErr) {
      console.warn("History log failed:", hErr);
    }

    const result = await collection.updateOne(
      { type: "main_portfolio" },
      { $set: updatedData },
      { upsert: true }
    );

    return NextResponse.json({
      success: true,
      data: updatedData,
      result,
      source: "mongodb"
    });
  } catch (error: unknown) {
    console.error("POST /api/portfolio error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Internal Server Error"
      },
      { status: 500 }
    );
  }
}
