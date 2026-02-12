
#!/bin/bash

# Exit on error
set -e


# Extract database credentials using Node.js for robust parsing
# We use a temporary node script to print the exports
eval $(node scripts/parse-env.js)

echo "Starting Docker environment..."
echo "Postgres User: $POSTGRES_USER"
echo "Postgres DB: $POSTGRES_DB"
echo "App Port: ${PORT:-3000}"


# Default command is "up --build"
CMD="up --build"

# If arguments are provided, use them instead
if [ "$#" -gt 0 ]; then
  CMD="$@"
fi

# Run docker-compose
docker-compose $CMD
