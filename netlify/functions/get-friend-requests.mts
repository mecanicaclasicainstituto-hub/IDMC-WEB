import type { Handler } from "@netlify/functions";
import { db } from "../../db/index.js";
import { friendRequests } from "../../db/schema.js";
import { eq } from "drizzle-orm";

export const handler: Handler = async (event) => {
  try {
    const { userId } = event.queryStringParameters || {};

    if (!userId) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          success: false,
          error: "userId is required",
        }),
      };
    }

    // Obtener solicitudes pendientes para este usuario
    const requests = await db
      .select()
      .from(friendRequests)
      .where(eq(friendRequests.toUserId, userId))
      .orderBy(friendRequests.createdAt);

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        data: requests,
        count: requests.length,
      }),
    };
  } catch (error) {
    console.error("Error fetching friend requests:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: "Failed to fetch friend requests",
      }),
    };
  }
};
