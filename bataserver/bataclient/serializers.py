from rest_framework import serializers
from .models import Customersupportdata

# Method #1
# class Supportcustomerdatas(serializers.Serializer):
#       class Meta:
#             model = Customersupportdata
#             fields = ['cfullname', 'cemail', 'cmobile','creason']


# # Method #2
# class Supportcustomerdatas(serializers.Serializer):
#       class Meta:
#             model: Customersupportdata
#             fields: __all__

# # Method #3
class Supportcustomerdatas(serializers.Serializer):
      cfullname = serializers.CharField(max_length=50) 
      cemail = serializers.EmailField(max_length=50) 
      cmobile = serializers.BigIntegerField()
      creason = serializers.CharField(max_length=100)

      def create(self, validated_data):
        return Customersupportdata.objects.create(**validated_data)

class Customergetdata(serializers.ModelSerializer):
      class Meta:
            model = Customersupportdata
            fields = '__all__'
