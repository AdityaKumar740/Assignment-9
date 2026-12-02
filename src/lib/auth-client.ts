"use client";

import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields({
      user: {
        role: {
          type: "string",
        },
      },
    }),
    jwtClient(),
  ],
});

export async function getBackendToken(): Promise<string> {
  const { data, error } = await authClient.token();

  if (error) {
    throw new Error(error.message);
  }
  if (!data?.token) {
    throw new Error("No authentication token was returned. Sign in and try again.");
  }

  return data.token;
}
