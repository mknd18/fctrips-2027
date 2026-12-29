// PM2 file for the live server. It names only the two FCTRIPS apps, so it never
// touches the other sites there. It runs the release folder it lies in.
//
//   FCTRIPS_NODE="$(which node)" pm2 start ecosystem.fctrips.config.js
//
// Passwords are not here: each app reads the .env file in its own folder.
// Keep one API process: each one starts its own email worker.
const { existsSync } = require("node:fs");
const { join } = require("node:path");

const interpreter = process.env.FCTRIPS_NODE || "node";

const app = (name, folder, script, port, memory) => {
  const cwd = join(__dirname, "apps", folder);
  for (const file of [".env", script.split(" ")[0]]) {
    if (!existsSync(join(cwd, file))) throw new Error(`Missing ${join(cwd, file)}`);
  }
  const [file, ...args] = script.split(" ");
  return {
    name,
    cwd,
    script: file,
    args,
    interpreter,
    exec_mode: "fork",
    instances: 1,
    autorestart: true,
    max_memory_restart: memory,
    kill_timeout: 10000,
    env: { NODE_ENV: "production", ENV: "production", PORT: port },
  };
};

module.exports = {
  apps: [
    app("fctrips-api-2027", "api", "dist/server.js", 4101, "400M"),
    app(
      "fctrips-web-2027",
      "website",
      "node_modules/next/dist/bin/next start -p 4100",
      4100,
      "500M",
    ),
  ],
};
