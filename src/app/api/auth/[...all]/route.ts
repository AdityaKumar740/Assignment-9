import { toNextJsHandler } from "better-auth/next-js";
import { getAuth } from "@/lib/auth";

function getHandler(method: "GET" | "POST") {
  return (request: Request) => toNextJsHandler(getAuth())[method](request);
}

export const GET = getHandler("GET");
export const POST = getHandler("POST");
