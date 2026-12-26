import type { Handler } from "@netlify/functions";
import { db } from "../../db/index.js";
import { users } from "../../db/schema.js";
import { ne, sql, like } from "drizzle-orm";

export const handler: Handler = async (event) => {
  try {
    const { searchTerm = "", excludeUserId = "", limit = 20, offset = 0 } = event.queryStringParameters || {};

    let query = db.select().from(users);

    if (excludeUserId) {
      query = query.where(ne(users.id, excludeUserId));
    }

    if (searchTerm) {
      const searchPattern = `%${searchTerm}%`;
      query = query.where(
        sql`${users.username} ILIKE ${searchPattern} OR ${users.fullName} ILIKE ${searchPattern}`
      );
    }

    const userList = await query
      .orderBy(users.updatedAt)
      .limit(Number(limit))
      .offset(Number(offset));

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        data: userList,
        count: userList.length,
      }),
    };
  } catch (error) {
    console.error("Error fetching users:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: "Failed to fetch users",
      }),
    };
  }
};
