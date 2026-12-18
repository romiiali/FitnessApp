import { ApiError, get, patch, post, toQuery } from "./apiClient";

// Simulated login: json-server stores passcodes as plain text, so only demo
// accounts belong here. The passcode is compared in code and never sent in a URL.

function withoutPasscode(user) {
  const { passcode, ...safe } = user;
  return safe;
}

export async function login(phone, passcode, options) {
  const matches = await get(`/users${toQuery({ phone })}`, options);
  const found = matches[0];
  if (!found || found.passcode !== passcode) {
    throw new ApiError("Wrong phone number or passcode.", 401);
  }
  return withoutPasscode(found);
}

export async function register(data, options) {
  const existing = await get(`/users${toQuery({ phone: data.phone })}`, options);
  if (existing.length > 0) {
    throw new ApiError("This number is already registered. Sign in instead.", 409);
  }
  // No id here: json-server creates it (sending our own id can clash and give 500).
  const created = await post("/users", data, options);
  return withoutPasscode(created);
}

export async function getUser(id, options) {
  return withoutPasscode(await get(`/users/${id}`, options));
}

export async function updateUser(id, changes, options) {
  return withoutPasscode(await patch(`/users/${id}`, changes, options));
}
