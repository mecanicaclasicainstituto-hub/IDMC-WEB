import type { Handler } from "@netlify/functions";
import { db } from "../../db/index.js";
import { users } from "../../db/schema.js";
import { eq } from "drizzle-orm";

export const handler: Handler = async (event) => {
  try {
    if (event.httpMethod !== "PUT") {
      return {
        statusCode: 405,
        body: JSON.stringify({ error: "Method not allowed" }),
      };
    }

    const { userId } = event.queryStringParameters || {};
    const { username, fullName, bio, avatar, coverImage, isOnline } = JSON.parse(event.body || "{}");

    if (!userId) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          success: false,
          error: "userId is required",
        }),
      };
    }

    const updateData: any = {
      updatedAt: new Date(),
    };

    if (username) updateData.username = username;
    if (fullName) updateData.fullName = fullName;
    if (bio !== undefined) updateData.bio = bio;
    if (avatar !== undefined) updateData.avatar = avatar;
    if (coverImage !== undefined) updateData.coverImage = coverImage;
    if (isOnline !== undefined) {
      updateData.isOnline = isOnline;
      if (isOnline) {
        updateData.lastSeen = new Date();
      }
    }

    const [updatedUser] = await db
      .update(users)
      .set(updateData)
      .where(eq(users.id, userId))
      .returning();

    if (!updatedUser) {
      return {
        statusCode: 404,
        body: JSON.stringify({
          success: false,
          error: "User not found",
        }),
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        data: updatedUser,
      }),
    };
  } catch (error) {
    console.error("Error updating user profile:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: "Failed to update user profile",
      }),
    };
  }
};
