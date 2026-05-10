from django.shortcuts import render

def index(request):
    return render(request, 'index.html')

def story(request):
    return render(request, 'story.html')

def mars_map(request):
    return render(request, 'map.html')

def dashboard(request):
    return render(request, 'dashboard.html')

def greenhouse(request):
    context = {
        'oxygen': 95,
        'temperature': 22,
        'energy': 80,
    }
    return render(request, 'greenhouse.html', context)

def lab(request):
    return render(request, 'lab.html')

def command_center(request):
    return render(request, 'command.html')