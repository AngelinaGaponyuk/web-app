# Use Python 3.9 slim image
FROM python:3.9-slim

# Set working directory
WORKDIR /app

# Install system dependencies (if any) for SQLite and build tools
RUN apt-get update && apt-get install -y \
    gcc \
    sqlite3 \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements and install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend source code
COPY . .

# Create a volume for SQLite database (optional, but we'll mount external volume)
VOLUME /app/SQLite.db

# Expose port 9999
EXPOSE 9999

# Set environment variable for host (optional)
ENV HOST=0.0.0.0
ENV PORT=9999

# Command to run the server
CMD ["uvicorn", "server:app", "--host", "0.0.0.0", "--port", "9999"]