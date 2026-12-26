import type { Handler } from "@netlify/functions";
import { db } from "../../db/index.js";
import { friendships, users } from "../../db/schema.js";
import { eq, or, and } from "drizzle-orm";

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

    // Obtener amigos del usuario
    const friendList = await db
      .select({
        friendship: friendships,
        friend: users,
      })
      .from(friendships)
      .leftJoin(
        users,
        or(
          and(eq(friendships.userId1, userId), eq(friendships.userId2, users.id)),
          and(eq(friendships.userId2, userId), eq(friendships.userId1, users.id))
        )
      )
      .where(or(eq(friendships.userId1, userId), eq(friendships.userId2, userId)))
      .orderBy(friendships.createdAt);

    // Mapear para obtener solo el perfil del amigo
    const friends = friendList.map((item) => item.friend);

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        data: friends,
        count: friends.length,
      }),
    };
  } catch (error) {
    console.error("Error fetching friends:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: "Failed to fetch friends",
      }),
    };
  }
};
