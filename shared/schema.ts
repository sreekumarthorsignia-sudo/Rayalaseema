import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const contactInquiries = pgTable("contact_inquiries", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  inquiryType: text("inquiry_type").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertContactInquirySchema = createInsertSchema(contactInquiries).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  inquiryType: z.enum(["student", "tourism", "service", "general"]),
});

export type InsertContactInquiry = z.infer<typeof insertContactInquirySchema>;
export type ContactInquiry = typeof contactInquiries.$inferSelect;

// District data types
export interface Attraction {
  name: string;
  nameTelugu: string;
  /** Short one-line description used in cards */
  description: string;
  /** Optional detailed info shown when user opens the temple dialog */
  longDescription?: string;
  location?: string;
  visitingHours?: string;
  bestTimeToVisit?: string;
  tips?: string;
  category: "temples" | "heritage" | "nature" | "adventure";
}

export interface District {
  id: string;
  name: string;
  nameTelugu: string;
  tagline: string;
  taglineTelugu: string;
  description: string;
  descriptionTelugu: string;
  /**
   * Image URLs intentionally kept as plain strings so you can
   * plug in your own Pinterest image links for each place.
   */
  heroImageUrl?: string;
  cardImageUrl?: string;
  attractions: Attraction[];
}

// Learning resource types
export interface LearningResource {
  id: string;
  title: string;
  titleTelugu: string;
  description: string;
  descriptionTelugu: string;
  category: "coding" | "career" | "digital" | "science";
  externalUrl?: string;
}

// Service types
export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
}
