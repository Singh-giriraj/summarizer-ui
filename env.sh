#!/bin/sh
# Line-by-line:
# 1. Start the env-config.js file
# 2. Loop through all environment variables starting with VITE_
# 3. Write them as a JSON object to window._env_

echo "window._env_ = {" > /usr/share/nginx/html/env-config.js

# Filter for variables starting with VITE_
env | grep '^VITE_' | while read -r line; do
    # Extract key and value
    key=$(echo "$line" | cut -d '=' -f 1)
    value=$(echo "$line" | cut -d '=' -f 2-)
    
    # Write to file
    echo "  $key: \"$value\"," >> /usr/share/nginx/html/env-config.js
done

echo "};" >> /usr/share/nginx/html/env-config.js

# Execute the original command (usually nginx)
exec "$@"
