from pymongo import MongoClient

client = MongoClient("mongodb+srv://mannamyagneswari:yagna@mitsdsc.c49k5ho.mongodb.net/")

db = client["todo_db"]

collection = db["tasks"]