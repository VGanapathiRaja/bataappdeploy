from django.db import models

# Create your models here.
class Customersupportdata(models.Model):
      cfullname = models.CharField(max_length=50) 
      cemail = models.EmailField(max_length=50) 
      cmobile = models.BigIntegerField()
      creason = models.CharField(max_length=100)

      def  __str__(self):
            return self.cfullname