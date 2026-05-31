export function captureException(error: unknown, context?: Record<string, unknown>) {
  const dsn = process.env.SENTRY_DSN ?? process.env.NEXT_PUBLIC_SENTRY_DSN;
  console.error("[VOCI monitoring]", error, context ?? "");
  if (!dsn) return;

  const message = error instanceof Error ? error.message : String(error);
  const stack = error instanceof Error ? error.stack : undefined;
  void fetch(dsn, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message,
      stack,
      context,
      environment: process.env.NODE_ENV,
    }),
  }).catch(() => undefined);
}
