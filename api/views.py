from django.http import JsonResponse
from rest_framework.response import Response
from rest_framework.decorators import api_view

# Create your views here.
@api_view(['GET'])
def hello_world(request):
    return Response({"message": "Hello from Django!"})
@api_view(['GET'])
def hello_world(request):
    return Response({"message": "Hello from Django!"})