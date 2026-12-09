from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Videojuego
from .serializers import VideojuegoSerializer
from rest_framework import generics, mixins

@api_view(['GET'])
def listar_videojuegos(request):
    videojuegos = Videojuego.objects.all()
    serializer = VideojuegoSerializer(videojuegos, many=True)
    return Response(serializer.data)


@api_view(['POST'])
def agregar_videojuego(request):
    serializer = VideojuegoSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)

    return Response(serializer.errors, status=400)


@api_view(['PUT', 'PATCH'])
def modificar_videojuego(request, id):
    try:
        videojuego = Videojuego.objects.get(id=id)
    except Videojuego.DoesNotExist:
        return Response({'error': 'Videojuego no encontrado'}, status=404)

    if request.method == 'PUT':
        serializer = VideojuegoSerializer(videojuego, data=request.data)
    else:
        serializer = VideojuegoSerializer(videojuego, data=request.data, partial=True)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(serializer.errors, status=400)


@api_view(['DELETE'])
def eliminar_videojuego(request, id):
    try:
        videojuego = Videojuego.objects.get(id=id)
    except Videojuego.DoesNotExist:
        return Response({'error': 'Videojuego no encontrado'}, status=404)

    videojuego.delete()

    return Response({'mensaje': 'Videojuego eliminado correctamente'}, status=200)

class VideojuegoListCreate(
    mixins.ListModelMixin,
    mixins.CreateModelMixin,
    generics.GenericAPIView
):
    queryset = Videojuego.objects.all()
    serializer_class = VideojuegoSerializer

    def get(self, request):
        return self.list(request)

    def post(self, request):
        return self.create(request)


class VideojuegoDetail(
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    mixins.DestroyModelMixin,
    generics.GenericAPIView
):
    queryset = Videojuego.objects.all()
    serializer_class = VideojuegoSerializer

    def get(self, request, *args, **kwargs):
        return self.retrieve(request, *args, **kwargs)

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

    def patch(self, request, *args, **kwargs):
        return self.partial_update(request, *args, **kwargs)

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)