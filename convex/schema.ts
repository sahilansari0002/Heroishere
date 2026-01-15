import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  contacts: defineTable({
    name: v.string(),
    email: v.string(),
    subject: v.string(),
    message: v.string(),
    timestamp: v.number(),
  }),
  
  projects: defineTable({
    title: v.string(),
    description: v.string(),
    technologies: v.array(v.string()),
    category: v.string(),
    image: v.string(),
    demoUrl: v.string(),
    githubUrl: v.string(),
    featured: v.boolean(),
    status: v.string(),
    impact: v.string(),
  }),
  
  testimonials: defineTable({
    name: v.string(),
    role: v.string(),
    company: v.string(),
    message: v.string(),
    rating: v.number(),
    image: v.optional(v.string()),
  }),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
