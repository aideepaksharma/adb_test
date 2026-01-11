from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
import json, logging, os
from pymongo import MongoClient

mongo_uri = 'mongodb://' + os.environ["MONGO_HOST"] + ':' + os.environ["MONGO_PORT"]
db = MongoClient(mongo_uri)['test_db']

class TodoListView(APIView):

    def get(self, request):
        """
        Return all todo items from the mongodb collection.
        """
        # Fetch all documents from the 'todos' collection
        todos_cursor = db.todos.find()
        todos_list = []
        
        for todo in todos_cursor:
            # Convert ObjectId to string for JSON serialization
            todo['_id'] = str(todo['_id'])
            todos_list.append(todo)
            
        return Response(todos_list, status=status.HTTP_200_OK)
        
    def post(self, request):
        """
        Accept a todo item and persist it to mongodb.
        """
        data = request.data
        description = data.get('description')
        
        if not description:
            return Response(
                {"error": "Description is required"}, 
                status=status.HTTP_400_BAD_REQUEST
            )
            
        # Create the todo object
        new_todo = {
            "description": description
        }
        
        # Insert into 'todos' collection
        result = db.todos.insert_one(new_todo)
        
        # Return success response with the new ID
        return Response(
            {"message": "Todo created", "id": str(result.inserted_id)}, 
            status=status.HTTP_201_CREATED
        )