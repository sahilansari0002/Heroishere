import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getProjects = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("projects").collect();
  },
});

export const addProject = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("projects", args);
  },
});
