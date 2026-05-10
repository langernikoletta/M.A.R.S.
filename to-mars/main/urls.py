from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path("story/", views.story, name='story'),
    path('map/', views.mars_map, name='mars_map'),
    path('dashboard/', views.dashboard, name='dashboard'),
    path('greenhouse/', views.greenhouse, name='greenhouse'),
    path('lab/', views.lab, name='lab'),
    path('command/', views.command_center, name='command'),
]