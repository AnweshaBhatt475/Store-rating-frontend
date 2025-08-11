import jwtDecode from "jwt-decode";

export function saveAuth(token) {
  localStorage.setItem("token", token);
  try {
    const payload = jwtDecode(token);
    // store simple user info derived from token
    localStorage.setItem("userRole", payload.role);
    localStorage.setItem("userId", payload.id);
  } catch (e) {
    // ignore
  }
}

export function clearAuth() {
  localStorage.removeItem("token");
  localStorage.removeItem("userRole");
  localStorage.removeItem("userId");
}

export function getAuth() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("userRole");
  return { token, role };
}
