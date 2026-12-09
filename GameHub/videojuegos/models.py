from django.db import models

class Videojuego(models.Model):
    nombre = models.CharField(max_length=100)
    descripcion = models.TextField()
    genero = models.CharField(max_length=50)
    plataforma = models.CharField(max_length=50)
    fecha_lanzamiento = models.DateField()
    precio = models.IntegerField()
    imagen = models.ImageField(upload_to='videojuegos/', null=True, blank=True)

    def __str__(self):
        return self.nombre