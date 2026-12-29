const config = {
  // General
  ENV: process.env.ENV,
  PORT: Number(process.env.PORT) || 4101,
  SERVER_URL: process.env.SERVER_URL as string,
  FRONTEND_URL: process.env.FRONTEND_URL,

  // API docs at /api/docs. They list the staff routes, so they are off unless
  // this is development or API_DOCS=true
  API_DOCS: process.env.API_DOCS
    ? process.env.API_DOCS === "true"
    : process.env.ENV === "development",

  // Database (MongoDB)
  DATABASE_URL: process.env.DATABASE_URL || "mongodb://localhost:27017/test-db",

  // Redis
  REDIS_HOST: (process.env.REDIS_HOST as string) || "127.0.0.1",
  REDIS_PORT: Number(process.env.REDIS_PORT) || 6379,
  REDIS_PASSWORD: process.env.REDIS_PASSWORD || undefined,
  REDIS_DB: Number(process.env.REDIS_DB) || 0,

  // Tokens
  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
  ACCESS_TOKEN_EXPIRY: (process.env.ACCESS_TOKEN_EXPIRY as string) || "1d",
  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
  REFRESH_TOKEN_EXPIRY: process.env.REFRESH_TOKEN_EXPIRY,

  // Gmail Credentials
  USER_EMAIL: process.env.USER_EMAIL,
  APP_PASSWORD: process.env.APP_PASSWORD,

  // Directories
  LOG_DIR: "logs",

  // Website Details
  WEBSITE: {
    name: "FCTRIPS PVT LTD",
    brandName: "FCTRIPS" as const,
    logo: "https://fctrips.com/public/images/fctrips-logo.jpg",
    contact: {
      website: "https://fctrips.com",
      contactPerson: "Abhishek Sharma",
      email: "connect@fctrips.com",
      phone: "98055 36500",
      address:
        "1st Floor, Jaina Tower II 104 District Centre, Janakpuri New Delhi, Delhi 110058",
    },
    slugs: {
      unsubscribe: "https://fctrips.com/unsubscribe",
    },
    social: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
    },
    copyright: {
      name: "FCTRIPS PVT LTD",
      url: "https://fctrips.com",
      year: new Date().getFullYear(),
    },
  },
};

export default config;
