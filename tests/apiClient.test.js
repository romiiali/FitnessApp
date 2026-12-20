// Mido: the one file that calls fetch() turns every failure into an ApiError with a status.
import { ApiError, get, post, toQuery } from "../frontend/src/services/apiClient";

afterEach(() => {
  delete global.fetch;
});

const reply = (status, body) => Promise.resolve({ ok: status >= 200 && status < 300, status, json: () => Promise.resolve(body) });

test("GET returns the JSON body", async () => {
  global.fetch = jest.fn(() => reply(200, [{ id: 1 }]));
  await expect(get("/meals")).resolves.toEqual([{ id: 1 }]);
  expect(global.fetch).toHaveBeenCalledWith("http://localhost:3001/meals", expect.objectContaining({ method: "GET" }));
});

test("POST sends JSON", async () => {
  global.fetch = jest.fn(() => reply(201, { id: 9 }));
  await post("/meals", { window: "Lunch" });
  const [, options] = global.fetch.mock.calls[0];
  expect(options.method).toBe("POST");
  expect(options.headers["Content-Type"]).toBe("application/json");
  expect(JSON.parse(options.body)).toEqual({ window: "Lunch" });
});

test("404 becomes ApiError with status 404", async () => {
  global.fetch = jest.fn(() => reply(404, {}));
  await expect(get("/meals/99")).rejects.toMatchObject({ name: "ApiError", status: 404 });
});

test("500 becomes ApiError with the status in the message", async () => {
  global.fetch = jest.fn(() => reply(500, {}));
  await expect(get("/meals")).rejects.toThrow("(500)");
});

test("no connection becomes ApiError with status 0", async () => {
  global.fetch = jest.fn(() => Promise.reject(new TypeError("Failed to fetch")));
  const error = await get("/meals").catch((e) => e);
  expect(error).toBeInstanceOf(ApiError);
  expect(error.status).toBe(0);
});

test("an aborted request is passed on as AbortError, not shown as an error", async () => {
  const abort = new Error("aborted");
  abort.name = "AbortError";
  global.fetch = jest.fn(() => Promise.reject(abort));
  await expect(get("/meals")).rejects.toMatchObject({ name: "AbortError" });
});

test("toQuery skips empty values", () => {
  expect(toQuery({ userId: 1, date: "2026-12-20", q: "", x: null })).toBe("?userId=1&date=2026-12-20");
  expect(toQuery({})).toBe("");
});
