from rest_framework import serializers
from .models import Videojuego

class VideojuegoSerializer(serializers.ModelSerializer):

    class Meta:
        model = Videojuego
        fields = '__all__'

    def validate_nombre(self, value):
        if len(value.strip()) < 2:
            raise serializers.ValidationError('El nombre debe tener al menos 2 caracteres.')
        return value

    def validate_precio(self, value):
        if value < 0:
            raise serializers.ValidationError('El precio no puede ser negativo.')
        return value