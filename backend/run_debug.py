import uvicorn
import logging

logging.basicConfig(level=logging.DEBUG)

if __name__ == "__main__":
    uvicorn.run("server:app", host="localhost", port=9999, reload=True, log_level="debug")