// The only file in the app that calls fetch().
// Services call get/post/patch/del; pages call services.

export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3001";

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status; // 0 = server unreachable
  }
}

export async function request(path, options = {}) {
  const { body, headers, ...rest } = options;
  let response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...rest,
      headers: { "Content-Type": "application/json", ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    // Aborted on purpose (the page was closed): let the caller ignore it.
    if (error.name === "AbortError") throw error;
    // fetch only rejects when there is no response at all.
    throw new ApiError("Cannot reach the Fit 99 server. Is the backend running (npm start in /backend)?", 0);
  }

  if (response.status === 404) {
    throw new ApiError("We could not find that record. It may have been deleted.", 404);
  }
  if (!response.ok) {
    throw new ApiError(`The server answered with an error (${response.status}). Please try again.`, response.status);
  }

  // DELETE answers with an empty object; 204 would have no body at all.
  if (response.status === 204) return null;
  return response.json();
}

export const get = (path, options) => request(path, { ...options, method: "GET" });
export const post = (path, body, options) => request(path, { ...options, method: "POST", body });
export const patch = (path, body, options) => request(path, { ...options, method: "PATCH", body });
export const del = (path, options) => request(path, { ...options, method: "DELETE" });

// Builds "?a=1&b=2" and skips empty values.
export function toQuery(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") query.append(key, value);
  });
  const text = query.toString();
  return text ? `?${text}` : "";
}
