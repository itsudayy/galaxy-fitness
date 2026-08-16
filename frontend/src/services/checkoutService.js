import api from "./api";

export async function startCheckout(refType, refId) {
  const { data } = await api.post("/checkout/session", { refType, refId });
  return data; // { url, sessionId }
}

export async function verifyCheckout(sessionId) {
  const { data } = await api.get("/checkout/verify", { params: { session_id: sessionId } });
  return data; // { status, paid, membership? }
}
