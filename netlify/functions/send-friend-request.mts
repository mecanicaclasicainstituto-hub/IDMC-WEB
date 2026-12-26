import type { Handler } from "@netlify/functions";
import { db } from "../../db/index.js";
import { friendRequests, blockedUsers } from "../../db/schema.js";
import { eq, and, or } from "drizzle-orm";

export const handler: Handler = async (event) => {
  try {
    if (event.httpMethod !== "POST") {
      return {
        statusCode: 405,
        body: JSON.stringify({ error: "Method not allowed" }),
      };
    }

    const { fromUserId, toUserId, message } = JSON.parse(event.body || "{}");

    if (!fromUserId || !toUserId) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          success: false,
          error: "fromUserId and toUserId are required",
        }),
      };
    }

    if (fromUserId === toUserId) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          success: false,
          error: "Cannot send friend request to yourself",
        }),
      };
    }

    // Verificar si está bloqueado
    const isBlocked = await db
      .select()
      .from(blockedUsers)
      .where(
        or(
          and(eq(blockedUsers.blockerId, fromUserId), eq(blockedUsers.blockedId, toUserId)),
          and(eq(blockedUsers.blockerId, toUserId), eq(blockedUsers.blockedId, fromUserId))
        )
      )
      .limit(1);

    if (isBlocked.length > 0) {
      return {
        statusCode: 403,
        body: JSON.stringify({
          success: false,
          error: "Cannot send friend request due to block",
        }),
      };
    }

    // Verificar si ya existe una solicitud pendiente
    const existingRequest = await db
      .select()
      .from(friendRequests)
      .where(
        and(
          eq(friendRequests.fromUserId, fromUserId),
          eq(friendRequests.toUserId, toUserId),
          eq(friendRequests.status, "pending")
        )
      )
      .limit(1);

    if (existingRequest.length > 0) {
      return {
        statusCode: 409,
        body: JSON.stringify({
          success: false,
          error: "Friend request already exists",
        }),
      };
    }

    // Crear la solicitud de amistad
    const [request] = await db
      .insert(friendRequests)
      .values({
        fromUserId,
        toUserId,
        status: "pending",
        message: message || null,
      })
      .returning();

    return {
      statusCode: 201,
      body: JSON.stringify({
        success: true,
        data: request,
      }),
    };
  } catch (error) {
    console.error("Error sending friend request:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: "Failed to send friend request",
      }),
    };
  }
};
