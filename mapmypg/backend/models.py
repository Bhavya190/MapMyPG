from django.db import models
from django.contrib.auth.models import User

class PgData(models.Model):
    GENDER_CHOICES = [
        ('Male', 'Male'),
        ('Female', 'Female'),
        ('Unisex', 'Unisex'),
    ]

    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name='pg_listings')
    name = models.CharField(max_length=200)
    address = models.CharField(max_length=500)
    area = models.CharField(max_length=100)
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    contact_no = models.CharField(max_length=15)
    email = models.EmailField(max_length=254)
    gender = models.CharField(max_length=100, choices=GENDER_CHOICES)
    images = models.ImageField(upload_to='pg_images/')
    year_of_establishment = models.CharField(max_length=4)
    rent = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    facilities = models.TextField()

    def __str__(self):
        return self.name
