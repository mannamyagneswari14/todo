from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from bson.objectid import ObjectId
import json

from .db import collection


# ---------------- GET ----------------
def get_tasks(request):
    if request.method == "GET":
        tasks = []

        for task in collection.find():
            task["_id"] = str(task["_id"])
            tasks.append(task)

        return JsonResponse(tasks, safe=False)


# ---------------- POST ----------------
@csrf_exempt
def add_task(request):
    if request.method == "POST":
        data = json.loads(request.body)

        task = {
            "title": data["title"],
            "description": data["description"],
            "priority": data["priority"],
            "status": data["status"]
        }

        result = collection.insert_one(task)

        return JsonResponse({
            "message": "Task Added Successfully",
            "id": str(result.inserted_id)
        })

# ---------------- PUT ----------------
@csrf_exempt
def update_task(request, id):
    if request.method == "PUT":
        data = json.loads(request.body)

        collection.update_one(
            {"_id": ObjectId(id)},
            {
                "$set": {
                    "title": data["title"],
                    "description": data["description"],
                    "priority": data["priority"],
                    "status": data["status"]
                }
            }
        )

        return JsonResponse({"message": "Task Updated Successfully"})


# ---------------- DELETE ----------------
@csrf_exempt
def delete_task(request, id):
    if request.method == "DELETE":

        collection.delete_one({"_id": ObjectId(id)})

        return JsonResponse({"message": "Task Deleted Successfully"})