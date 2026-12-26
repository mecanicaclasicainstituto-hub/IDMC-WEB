import type { Handler } from "@netlify/functions";
import { db } from "../../db/index.js";
import { friendRequests, friendships } from "../../db/schema.js";
import { eq, and } from "drizzle-orm";

export const handler: Handler = async (event) => {
  try {
    if (event.httpMethod !== "POST") {
      return {
        statusCode: 405,
        body: JSON.stringify({ error: "Method not allowed" }),
      };
    }

    const { requestId, action } = JSON.parse(event.body || "{}");

    if (!requestId || !["accept", "reject"].includes(action)) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          success: false,
          error: "requestId and valid action (accept/reject) are required",
        }),
      };
    }

    // Obtener la solicitud
    const [request] = await db
      .select()
      .from(friendRequests)
      .where(eq(friendRequests.id, requestId))
      .limit(1);

    if (!request) {
      return {
        statusCode: 404,
        body: JSON.stringify({
          success: false,
          error: "Friend request not found",
        }),
      };
    }

    if (action === "accept") {
      // Actualizar solicitud a aceptada
      await db
        .update(friendRequests)
        .set({ status: "accepted", updatedAt: new Date() })
        .where(eq(friendRequests.id, requestId));

      // Crear amistad bidireccional
      await db.insert(friendships).values({
        userId1: request.fromUserId,
        userId2: request.toUserId,
      });

      return {
        statusCode: 200,
        body: JSON.stringify({
          success: true,
          message: "Friend request accepted",
        }),
      };
    } else {
      // Rechazar solicitud
      await db
        .update(friendRequests)
        .set({ status: "rejected", updatedAt: new Date() })
        .where(eq(friendRequests.id, requestId));

      return {
        statusCode: 200,
        body: JSON.stringify({
          success: true,
          message: "Friend request rejected",
        }),
      };
    }
  } catch (error) {
    console.error("Error responding to friend request:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: "Failed to respond to friend request",
      }),
    };
  }
};
