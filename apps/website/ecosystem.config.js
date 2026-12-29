// The API's settings, passwords included, come from .env.ecosystem beside this
// file. That file is never committed. Copy .env.ecosystem.example to start one.
const { existsSync, readFileSync } = require("node:fs");
const { join } = require("node:path");

const envFile = join(__dirname, ".env.ecosystem");
const apiEnv = {};
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const match = line.match(/^([A-Z_]+)=(.*)$/);
    if (match) apiEnv[match[1]] = match[2].trim();
  }
}

const missing = ["DATABASE_URL", "ACCESS_TOKEN_SECRET", "REFRESH_TOKEN_SECRET"].filter(
  (name) => !apiEnv[name]
);
if (missing.length) {
  console.error(
    `fctrips-api is left out: ${missing.join(", ")} not set in ${envFile}`
  );
}

module.exports = {
  apps: [
    {
      name: "nubraecovillage",
      priority: 1,
      script: "node_modules/next/dist/bin/next",
      args: "start -p 4020",
      cwd: "/home/appuser/apps/manzoor/nubra-eco-village-16",
      exec_mode: "fork",
      instances: 1,
      max_memory_restart: "350M",
      autorestart: true,
      env: {
        PORT: 4020,
        NODE_ENV: "production",
      },
    },
    {
      name: "tyakshiecovillage",
      priority: 5,
      script: "node_modules/next/dist/bin/next",
      args: "start -p 4021",
      cwd: "/home/appuser/apps/manzoor/tyakshi-eco-village-16",
      exec_mode: "fork",
      instances: 1,
      max_memory_restart: "350M",
      autorestart: true,
      env: {
        PORT: 4021,
        NODE_ENV: "production",
      },
    },
    {
      name: "pangongecostay",
      priority: 10,
      script: "node_modules/next/dist/bin/next",
      args: "start -p 4022",
      cwd: "/home/appuser/apps/manzoor/pangong-eco-stay-16",
      exec_mode: "fork",
      instances: 1,
      max_memory_restart: "350M",
      autorestart: true,
      env: {
        PORT: 4022,
        NODE_ENV: "production",
      },
    },
    {
      name: "fctrips-api",
      priority: 20,
      script: "dist/server.js",
      cwd: "/home/appuser/apps/fctrips/fctrips-api-2025",
      exec_mode: "fork",
      instances: 1,
      max_memory_restart: "400M",
      autorestart: true,
      watch: false,
      env: {
        PORT: 4101,
        NODE_ENV: "production",
      },
      env_production: apiEnv,
    },
    // {
    //   name: "fctrips",
    //   priority: 15,
    //   script: "node_modules/next/dist/bin/next",
    //   args: "start -p 4100",
    //   cwd: "/home/appuser/apps/fctrips",
    //   exec_mode: "fork",
    //   instances: 1,
    //   max_memory_restart: "350M",
    //   listen_timeout: 8000,
    //   kill_timeout: 5000,
    //   autorestart: true,
    //   env: {
    //     PORT: 4100,
    //     NODE_ENV: "production"
    //   }
    // },
  ].filter(({ name }) => name !== "fctrips-api" || !missing.length),
};
