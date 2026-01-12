export default {
  live_url: "https://tasks-manager-io.netlify.app",
  dev_url: "http://localhost:5173",
  from_email: "pandianpraksh317@gmail.com", // fix @
  jwt_secret: process.env.JWT_SECRET || "fallback_secret", // 👈 updated
  access_token_expire_duration: "30m",
  refresh_token_expire_duration: "1d"
};
