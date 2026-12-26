// Funciones auxiliares para el sistema de amigos
class FriendSystemManager {
  constructor() {
    this.currentUserId = null;
    this.cache = {
      users: [],
      friends: [],
      friendRequests: [],
    };
  }

  async init(userId) {
    this.currentUserId = userId;
    if (!userId) {
      console.error("User ID is required");
      return false;
    }
    return true;
  }

  async searchUsers(searchTerm = "", limit = 20, offset = 0) {
    try {
      const params = new URLSearchParams({
        searchTerm,
        excludeUserId: this.currentUserId,
        limit: limit.toString(),
        offset: offset.toString(),
      });

      const response = await fetch(`/.netlify/functions/get-users?${params}`);
      if (!response.ok) throw new Error("Failed to search users");

      const result = await response.json();
      this.cache.users = result.data;
      return result.data;
    } catch (error) {
      console.error("Error searching users:", error);
      return [];
    }
  }

  async getUserProfile(userId) {
    try {
      const response = await fetch(
        `/.netlify/functions/get-user-profile?userId=${userId}`
      );
      if (!response.ok) throw new Error("Failed to fetch user profile");

      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error("Error fetching user profile:", error);
      return null;
    }
  }

  async sendFriendRequest(toUserId, message = "") {
    try {
      const response = await fetch(
        "/.netlify/functions/send-friend-request",
        {
          method: "POST",
          body: JSON.stringify({
            fromUserId: this.currentUserId,
            toUserId,
            message,
          }),
        }
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to send friend request");
      }

      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error("Error sending friend request:", error);
      throw error;
    }
  }

  async respondToFriendRequest(requestId, action) {
    try {
      const response = await fetch(
        "/.netlify/functions/respond-friend-request",
        {
          method: "POST",
          body: JSON.stringify({ requestId, action }),
        }
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to respond to friend request");
      }

      return await response.json();
    } catch (error) {
      console.error("Error responding to friend request:", error);
      throw error;
    }
  }

  async getFriendRequests() {
    try {
      const response = await fetch(
        `/.netlify/functions/get-friend-requests?userId=${this.currentUserId}`
      );
      if (!response.ok) throw new Error("Failed to fetch friend requests");

      const result = await response.json();
      this.cache.friendRequests = result.data;
      return result.data;
    } catch (error) {
      console.error("Error fetching friend requests:", error);
      return [];
    }
  }

  async getFriends() {
    try {
      const response = await fetch(
        `/.netlify/functions/get-friends?userId=${this.currentUserId}`
      );
      if (!response.ok) throw new Error("Failed to fetch friends");

      const result = await response.json();
      this.cache.friends = result.data;
      return result.data;
    } catch (error) {
      console.error("Error fetching friends:", error);
      return [];
    }
  }

  async updateUserProfile(profileData) {
    try {
      const response = await fetch(
        `/.netlify/functions/update-user-profile?userId=${this.currentUserId}`,
        {
          method: "PUT",
          body: JSON.stringify(profileData),
        }
      );

      if (!response.ok) throw new Error("Failed to update profile");

      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error("Error updating profile:", error);
      throw error;
    }
  }

  async setUserOnlineStatus(isOnline) {
    try {
      await this.updateUserProfile({ isOnline });
    } catch (error) {
      console.error("Error updating online status:", error);
    }
  }
}

// Crear instancia global
window.friendSystemManager = new FriendSystemManager();
