from pymongo import MongoClient
from pymongo.errors import PyMongoError

from app.config.settings import MONGODB_URI, DATABASE_NAME

# Initialize MongoDB client
client = MongoClient(
    MONGODB_URI,
    serverSelectionTimeoutMS=10000
)

# Select database
db = client[DATABASE_NAME]


# Test database connection
def check_database_connection():
    try:
        client.admin.command("ping")
        return True

    except PyMongoError:
        return False


# Database collections
users_collection = db["users"]
applications_collection = db["applications"]
notifications_collection = db["notifications"]
documents_collection = db["documents"]
ocr_results_collection = db["ocr_results"]
verification_results_collection = db["verification_results"]
reports_collection = db["reports"]
alerts_collection = db["alerts"]