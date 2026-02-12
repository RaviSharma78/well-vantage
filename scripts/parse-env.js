
const fs = require("fs");
const path = require("path");

const envPath = path.resolve(__dirname, "../.env");
if (!fs.existsSync(envPath)) {
    console.error(".env file not found!");
    process.exit(1);
}

const content = fs.readFileSync(envPath, "utf8");

// Simple regex to find DATABASE_URL key
const match = content.match(/^DATABASE_URL=(.*)$/m);

if (match) {
    let urlStr = match[1].trim();
    // Remove quotes if present
    if (urlStr.startsWith("\"") && urlStr.endsWith("\"")) {
        urlStr = urlStr.slice(1, -1);
    } else if (urlStr.startsWith("'") && urlStr.endsWith("'")) {
        urlStr = urlStr.slice(1, -1);
    }

    try {
        const url = new URL(urlStr);
        console.log(`export POSTGRES_USER=${url.username}`);
        console.log(`export POSTGRES_PASSWORD=${url.password}`);
        // Remove leading slash from pathname to get db name
        console.log(`export POSTGRES_DB=${url.pathname.substring(1)}`);

        // Default port if not set
        console.log(`export DOCKER_APP_PORT=${process.env.PORT || 3000}`);
    } catch (e) {
        console.error("Failed to parse DATABASE_URL:", e.message);
        process.exit(1);
    }
} else {
    console.log("# DATABASE_URL not found in .env");
}
