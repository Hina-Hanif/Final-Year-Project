/**
 * API client configuration foundation for future FastAPI integration.
 *
 * Intentionally makes no network requests in the Phase 1 frontend foundation.
 * Concrete HTTP transport calls will be added once backend endpoints exist.
 */

export interface ApiClientConfig {
  baseUrl: string;
}

export function getApiClientConfig(): ApiClientConfig {
  return {
    baseUrl:
      process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || "http://localhost:8000",
  };
}

export class ServiceNotConnectedError extends Error {
  constructor(serviceName: string, operation: string) {
    super(
      `${serviceName}.${operation} is not connected to the backend API in the Phase 1 foundation.`
    );
    this.name = "ServiceNotConnectedError";
  }
}
