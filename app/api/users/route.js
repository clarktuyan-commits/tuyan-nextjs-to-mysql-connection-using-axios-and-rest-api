import { NextResponse } from 'next/server';
import { query } from "../../lib/db";

export async function GET() {
  try {
    const users = await query("SELECT id, name, email FROM users");
    
    return NextResponse.json(users);
  } catch (err) {
    console.error("GET Users Error:", err);
    return NextResponse.json(
      { error: "Failed to fetch users" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  let name, email;

  try {
    const body = await request.json();
    name = body.name;
    email = body.email;
  } catch (e) {
    return NextResponse.json(
      { error: "Invalid JSON body provided" },
      { status: 400 }
    );
  }

  if (!name || !email) {
    return NextResponse.json(
      { error: "Name and email are required fields." },
      { status: 400 }
    );
  }

  try {
    const result = await query("INSERT INTO users (name, email) VALUES (?, ?)", [
      name,
      email,
    ]);

    const newUser = { id: result.insertId, name, email };
    return NextResponse.json(newUser, { status: 201 });
    
  } catch (err) {
    console.error("POST User Error:", err);

    if (err.code === 'ER_DUP_ENTRY') {
      return NextResponse.json(
        { error: "The email address already exists." },
        { status: 409 }
      );
    }
    
    return NextResponse.json(
      { error: "Failed to create user due to a server error." },
      { status: 500 }
    );
  }
}