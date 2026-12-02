import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { headers } from "next/headers";
import { z } from "zod";
import { getMongoConnection } from "@/lib/mongodb";

const registrationRoleSchema = z.enum(["customer", "vendor"]);
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

function createAuth() {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("BETTER_AUTH_SECRET must be set to a random value of at least 32 characters.");
  }

  const { client, database } = getMongoConnection();
  const baseURL = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";
  const googleClientId = process.env.GOOGLE_CLIENT_ID;
  const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (Boolean(googleClientId) !== Boolean(googleClientSecret)) {
    throw new Error("Configure both GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to enable Google sign-in.");
  }

  return betterAuth({
    appName: "PizzaHub",
    baseURL,
    secret,
    database: mongodbAdapter(database, {
      client,
      transaction: process.env.MONGODB_TRANSACTIONS === "true",
    }),
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 6,
      maxPasswordLength: 128,
      autoSignIn: false,
    },
    socialProviders: googleClientId && googleClientSecret
      ? {
          google: {
            clientId: googleClientId,
            clientSecret: googleClientSecret,
          },
        }
      : {},
    user: {
      additionalFields: {
        role: {
          type: "string",
          required: false,
          defaultValue: "customer",
          input: true,
          validator: {
            input: registrationRoleSchema,
          },
        },
      },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24,
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            const role = registrationRoleSchema.safeParse(user.role);
            if (user.role !== undefined && !role.success) {
              throw new APIError("FORBIDDEN", {
                message: "Only customer or vendor accounts can be registered.",
              });
            }
            return {
              data: {
                ...user,
                role: role.success ? role.data : "customer",
              },
            };
          },
        },
        update: {
          before: async (user) => {
            if (Object.hasOwn(user, "role")) {
              throw new APIError("FORBIDDEN", {
                message: "Account roles cannot be changed by users.",
              });
            }
          },
        },
      },
    },
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        const body = ctx.body;
        if (ctx.path === "/update-user" && body && Object.hasOwn(body, "role")) {
          throw new APIError("FORBIDDEN", {
            message: "Account roles cannot be changed by users.",
          });
        }

        if (
          (ctx.path === "/sign-up/email" || ctx.path === "/change-password" || ctx.path === "/reset-password") &&
          body
        ) {
          const password = "password" in body ? body.password : body.newPassword;
          if (typeof password === "string" && !passwordPattern.test(password)) {
            throw new APIError("BAD_REQUEST", {
              message: "Password must be at least 6 characters and include an uppercase and a lowercase letter.",
            });
          }
        }
      }),
    },
    plugins: [
      jwt({
        jwt: {
          issuer: process.env.JWT_ISSUER ?? baseURL,
          audience: process.env.JWT_AUDIENCE ?? baseURL,
          expirationTime: "15m",
          getSubject: ({ user }) => user.id,
          definePayload: ({ user }) => ({
            email: user.email,
            role: user.role,
          }),
        },
      }),
      nextCookies(),
    ],
  });
}

type AuthInstance = ReturnType<typeof createAuth>;

let authInstance: AuthInstance | undefined;

export function getAuth(): AuthInstance {
  authInstance ??= createAuth();
  return authInstance;
}

export async function getServerSession() {
  return getAuth().api.getSession({ headers: await headers() });
}
