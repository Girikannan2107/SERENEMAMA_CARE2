import logging
import sys

def setup_logging():
    logger = logging.getLogger("serenemama")
    logger.setLevel(logging.INFO)
    
    # Console Handler
    stream_handler = logging.StreamHandler(sys.stdout)
    formatter = logging.Formatter('%(asctime)s - %(name)s - %(levelname)s - %(message)s')
    stream_handler.setFormatter(formatter)
    
    logger.addHandler(stream_handler)
    return logger

logger = setup_logging()
