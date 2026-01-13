/**
 * Bun Learning Guide 🚀
 * ======================
 * Comprehensive examples covering:
 * • File I/O & Directory Operations
 * • Environment Variables
 * • Password Hashing (bcrypt & argon2id)
 * • Utilities (UUID, Sleep, Deep Equality)
 * • HTTP Server with CRUD Routes
 * • Shell Commands & Color Utilities
 *
 * Usage:
 *   bun run index.ts
 */

import { mkdirSync, readdirSync } from "node:fs";
import { $ } from "bun";

/* ------------------------------------------------------------------ */
/*  ENVIRONMENT VARIABLES                                             */
/* ------------------------------------------------------------------ */

// Three ways to access environment variables:
// 1. process.env.PORT
// 2. Bun.env.PORT
// 3. import.meta.env.PORT

const PORT = Number(Bun.env.PORT) || 3000;

/* ------------------------------------------------------------------ */
/*  FILE I/O OPERATIONS                                               */
/* ------------------------------------------------------------------ */

// Write to file
await Bun.write("info1.txt", "Hello world - Learning Bun 👋");

// Read file
const fileContent = Bun.file("info1.txt");
console.log("File type:", fileContent.type);

// Copy file
const sourceFile = Bun.file("info1.txt");
const destFile = Bun.file("info2.txt");
await Bun.write(destFile, sourceFile);

/* ------------------------------------------------------------------ */
/*  DIRECTORY OPERATIONS                                              */
/* ------------------------------------------------------------------ */

// Create directory
mkdirSync("documentation", { recursive: true });

// List directory contents
const files = readdirSync("documentation");
console.log("Files in documentation/:", files);

// Get current directory path
console.log("Directory:", import.meta.dir);
// Alternative: import.meta.dirname

/* ------------------------------------------------------------------ */
/*  PASSWORD HASHING                                                  */
/* ------------------------------------------------------------------ */

const password = "super-secret-password";

// Option 1: bcrypt
const bcryptHash = await Bun.password.hash(password, {
  algorithm: "bcrypt",
  cost: 10,
});

// Option 2: argon2id (recommended)
const argon2Hash = await Bun.password.hash(password, {
  algorithm: "argon2id",
});

// Verify password
const isValid = await Bun.password.verify(password, argon2Hash);
console.log("Password valid:", isValid);

/* ------------------------------------------------------------------ */
/*  UTILITIES                                                         */
/* ------------------------------------------------------------------ */

// Sleep (delay execution)
console.log("Waiting...");
await Bun.sleep(1000); // 1 second in milliseconds
console.log("Done!");

// Generate UUID v7
const uuid = Bun.randomUUIDv7();
console.log("Generated UUID:", uuid);

// Deep equality check
const user1 = { name: "DK" };
const user2 = { name: "DK", age: 12 };
const areEqual = Bun.deepEquals(user1, user2);
console.log("Objects equal?", areEqual); // false

/* ------------------------------------------------------------------ */
/*  COLOR UTILITIES                                                   */
/* ------------------------------------------------------------------ */

const whiteHex = Bun.color("white", "hex");
console.log("White in hex:", whiteHex);

/* ------------------------------------------------------------------ */
/*  SHELL COMMANDS                                                    */
/* ------------------------------------------------------------------ */

// Execute shell commands using Bun's $ operator
await $`echo "Shell command executed! 🐚"`;

/* ------------------------------------------------------------------ */
/*  HTTP SERVER - CRUD API                                            */
/* ------------------------------------------------------------------ */

type TPost = {
  id: string;
  title: string;
};

const posts: TPost[] = [];

const server = Bun.serve({
  port: PORT,

  routes: {
    // Health check endpoint
    "/api/health": new Response("OK ✅"),

    // Dynamic route example
    "/api/user/:id": (req) => {
      return new Response(`User ID: ${req.params.id}`);
    },

    // Posts collection endpoint
    "/api/posts": {
      GET: async (req, server) => {
        // Set request timeout
        server.timeout(req, 10);

        // Get client IP
        console.log("Request from:", server.requestIP(req));

        // Parse query parameters
        const url = new URL(req.url);
        const queryParams = Object.fromEntries(url.searchParams.entries());
        console.log("Query params:", queryParams);

        return Response.json(posts);
      },

      POST: async (req) => {
        const body = (await req.json()) as Omit<TPost, "id">;
        posts.push({
          id: Bun.randomUUIDv7(),
          title: body.title,
        });
        return new Response("Post created successfully ✨", { status: 201 });
      },
    },

    // Single post endpoint
    "/api/posts/:id": {
      PUT: async (req) => {
        const { id } = req.params;
        const body = (await req.json()) as Omit<TPost, "id">;
        const postIndex = posts.findIndex((post) => post.id === id);

        if (postIndex === -1) {
          return new Response("Post not found", { status: 404 });
        }

        posts[postIndex]!.title = body.title;
        return new Response("Updated successfully ✏️");
      },

      DELETE: (req) => {
        const { id } = req.params;
        const postIndex = posts.findIndex((post) => post.id === id);

        if (postIndex === -1) {
          return new Response("Post not found", { status: 404 });
        }

        posts.splice(postIndex, 1);
        return new Response("Deleted successfully 🗑️");
      },
    },

    // Redirect example
    "/go-to-google": Response.redirect("https://google.com"),

    // Error handling example
    "/error": () => {
      throw new Error("Intentional error for testing");
    },

    // Catch-all 404
    "*": new Response("Route not found 🚫", { status: 404 }),
  },

  // Global error handler
  error(error) {
    console.error("Server error:", error);
    return new Response("Internal Server Error 🔥", { status: 500 });
  },
});

console.info(`🌎 Server running on http://localhost:${server.port}`);
console.info(`
📚 Available endpoints:
  GET    /api/health
  GET    /api/user/:id
  GET    /api/posts
  POST   /api/posts
  PUT    /api/posts/:id
  DELETE /api/posts/:id
`);
