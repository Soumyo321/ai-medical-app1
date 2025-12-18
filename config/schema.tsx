import { integer,json, pgTable, text, varchar } from "drizzle-orm/pg-core";
import { Conversations } from "openai/resources/index.mjs";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
//   age: integer().notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  credits: integer().default(10),
});


export const SessionChatTable = pgTable("SessionChatTable", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  sessionId: varchar("sessionId", { length: 255 }).notNull(),
  createdBy:varchar().references(()=>usersTable.email),
  createOn:varchar(),
  selectedDoctor: json(),
  notes: text("notes"),
  Conversation:json(),
  report:json(),
  conversation: json("conversation"),
  
});

