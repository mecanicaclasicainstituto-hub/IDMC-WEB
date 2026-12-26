import { boolean, integer, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const orders = pgTable("orders", {
  id: uuid().defaultRandom().primaryKey(),
  checkoutToken: uuid("checkout_token").defaultRandom().notNull().unique(),
  productId: text("product_id").notNull(),
  productName: text("product_name").notNull(),
  amountCents: integer("amount_cents").notNull(),
  currency: text().notNull().default("MXN"),
  buyerName: text("buyer_name").notNull(),
  buyerEmail: text("buyer_email"),
  status: text().notNull().default("pending"),
  provider: text().notNull().default("mercado_pago"),
  providerPreferenceId: text("provider_preference_id"),
  providerPaymentId: text("provider_payment_id"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  paidAt: timestamp("paid_at", { withTimezone: true }),
});

// Tabla de usuarios extendida con información de perfil
export const users = pgTable("users", {
  id: uuid().defaultRandom().primaryKey(),
  firebaseUid: varchar("firebase_uid", { length: 128 }).unique().notNull(),
  username: varchar("username", { length: 100 }).unique().notNull(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  fullName: varchar("full_name", { length: 255 }),
  bio: text("bio"),
  avatar: varchar("avatar", { length: 500 }),
  coverImage: varchar("cover_image", { length: 500 }),
  coursesCompleted: integer("courses_completed").default(0),
  coursesInProgress: integer("courses_in_progress").default(0),
  isOnline: boolean("is_online").default(false),
  lastSeen: timestamp("last_seen", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

// Tabla de solicitudes de amistad
export const friendRequests = pgTable("friend_requests", {
  id: uuid().defaultRandom().primaryKey(),
  fromUserId: varchar("from_user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  toUserId: varchar("to_user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  status: varchar("status", { length: 50 }).default("pending"), // pending, accepted, rejected, blocked
  message: text("message"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

// Tabla de amigos confirmados
export const friendships = pgTable("friendships", {
  id: uuid().defaultRandom().primaryKey(),
  userId1: varchar("user_id_1").references(() => users.id, { onDelete: "cascade" }).notNull(),
  userId2: varchar("user_id_2").references(() => users.id, { onDelete: "cascade" }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// Tabla de bloqueos
export const blockedUsers = pgTable("blocked_users", {
  id: uuid().defaultRandom().primaryKey(),
  blockerId: varchar("blocker_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  blockedId: varchar("blocked_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
