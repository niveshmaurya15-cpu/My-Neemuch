export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export function isTokenExpired(jwt: string): boolean {
  const payload = JSON.parse(atob(jwt.split('.')[1]));
  const now = Math.floor(Date.now() / 1000);
  return payload.exp <= now;
}
