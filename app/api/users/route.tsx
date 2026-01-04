import { NextResponse } from "next/server";
import pool from "@/lib/db";

// SAVE DATA
export async function POST(req: Request) {
  try {
    const { name, email } = await req.json();

    await pool.query(
      "INSERT INTO users (name, email) VALUES (?, ?)",
      [name, email]
    );

    return NextResponse.json({ message: "Data saved successfully" });
  } catch (error) {
    return NextResponse.json(
      { error: "Database error" },
      { status: 500 }
    );
  }
}

// FETCH DATA
export async function GET() {
  try {
    const [rows] = await pool.query("SELECT * FROM users");
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch data" },
      { status: 500 }
    );
  }
}