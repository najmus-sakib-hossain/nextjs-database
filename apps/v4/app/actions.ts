// app/actions.ts
"use server";
import { neon } from "@neondatabase/serverless";

export async function insertData(name: string) {
    if (!process.env.DATABASE_URL) {
        throw new Error("DATABASE_URL environment variable is not set");
    }
    const sql = neon(process.env.DATABASE_URL);
    await sql`INSERT INTO users (name) VALUES (${name})`;
    return { success: true };
}

export async function getData() {
    if (!process.env.DATABASE_URL) {
        throw new Error("DATABASE_URL environment variable is not set");
    }
    const sql = neon(process.env.DATABASE_URL);
    const data = await sql`SELECT * FROM users`;
    return data;
}