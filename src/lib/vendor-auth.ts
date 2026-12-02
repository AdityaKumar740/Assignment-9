import { getServerSession } from "@/lib/auth";

type VendorSession = NonNullable<Awaited<ReturnType<typeof getServerSession>>>;

type VendorAuthResult =
  | { ok: true; session: VendorSession; vendorId: string }
  | { ok: false; response: Response };

function errorResponse(status: number, error: string, message: string) {
  return Response.json({ error, message }, { status });
}

export async function requireVendor(): Promise<VendorAuthResult> {
  const session = await getServerSession();

  if (!session) {
    return {
      ok: false,
      response: errorResponse(
        401,
        "unauthenticated",
        "Sign in with a vendor account to manage menu items.",
      ),
    };
  }

  const role = (session.user as { role?: string }).role;

  if (role !== "vendor") {
    return {
      ok: false,
      response: errorResponse(
        403,
        "forbidden",
        "Only vendor accounts can manage menu items.",
      ),
    };
  }

  return {
    ok: true,
    session,
    vendorId: session.user.id,
  };
}
