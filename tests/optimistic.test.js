// Bonus track 3: optimistic updates roll back when saving fails.
import { isTempId, optimistic, tempId } from "../frontend/src/utils/optimistic";

test("shows the new data at once and keeps it when saving works", async () => {
  const setData = jest.fn();
  const onSuccess = jest.fn();
  const saved = await optimistic({ previous: [1, 2], next: [1], setData, request: () => Promise.resolve("ok"), onSuccess });
  expect(saved).toBe(true);
  expect(setData.mock.calls).toEqual([[[1]]]);
  expect(onSuccess).toHaveBeenCalledWith("ok");
});

test("puts the old data back and reports the error when saving fails", async () => {
  const setData = jest.fn();
  const onError = jest.fn();
  const error = new Error("Cannot reach the Fit 99 server.");
  const saved = await optimistic({ previous: [1, 2], next: [1], setData, request: () => Promise.reject(error), onError });
  expect(saved).toBe(false);
  expect(setData.mock.calls).toEqual([[[1]], [[1, 2]]]);
  expect(onError).toHaveBeenCalledWith(error);
});

test("temporary ids are unique and recognisable", () => {
  const a = tempId();
  expect(isTempId(a)).toBe(true);
  expect(a).not.toBe(tempId());
  expect(isTempId(12)).toBe(false);
});
