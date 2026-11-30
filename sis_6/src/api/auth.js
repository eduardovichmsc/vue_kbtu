const USERS_KEY = "auth_users";
const DELAY = 400;

const defaultUsers = [
  { id: 1, name: "Admin", email: "admin@kbtu.kz", password: "admin123" },
];

function getUsers() {
  try {
    const saved = JSON.parse(localStorage.getItem(USERS_KEY));
    return Array.isArray(saved) && saved.length ? saved : defaultUsers;
  } catch {
    return defaultUsers;
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function wait(ms = DELAY) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function createToken(user) {
  const payload = {
    sub: user.id,
    email: user.email,
    exp: Date.now() + 24 * 60 * 60 * 1000,
  };
  const random = Math.random().toString(36).slice(2);
  return `${btoa(JSON.stringify(payload))}.${random}`;
}

export function decodeToken(token) {
  try {
    return JSON.parse(atob(token.split(".")[0]));
  } catch {
    return null;
  }
}

export function isTokenValid(token) {
  const payload = token && decodeToken(token);
  return !!payload && payload.exp > Date.now();
}

function publicUser(user) {
  const { password, ...rest } = user;
  return rest;
}

export async function loginRequest({ email, password }) {
  await wait();
  const user = getUsers().find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password,
  );
  if (!user) throw new Error("Invalid email or password");
  return { token: createToken(user), user: publicUser(user) };
}

export async function registerRequest({ name, email, password }) {
  await wait();
  const users = getUsers();
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error("User with this email already exists");
  }
  const user = { id: Date.now(), name, email, password };
  saveUsers([...users, user]);
  return { token: createToken(user), user: publicUser(user) };
}
