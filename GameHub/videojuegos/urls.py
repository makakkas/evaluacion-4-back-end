from django.urls import path
from . import views

urlpatterns = [
    path('videojuegos/', views.VideojuegoListCreate.as_view()),
    path('videojuegos/<int:pk>/', views.VideojuegoDetail.as_view()),
]