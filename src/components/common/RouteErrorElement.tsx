import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { ErrorState } from "@/components/common/ErrorState";

export function RouteErrorElement() {
  const error = useRouteError();

  const message = isRouteErrorResponse(error)
    ? `${error.status} — ${error.statusText}`
    : error instanceof Error
      ? error.message
      : "An unexpected error occurred.";

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <ErrorState message={message} onRetry={() => window.location.reload()} />
    </div>
  );
}
