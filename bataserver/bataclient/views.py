from django.shortcuts import render,get_list_or_404
from django.http import HttpResponse
from rest_framework.response import Response
# from rest_framework.status import HTTP_201_CREATED,HTTP_400_BAD_REQUEST
from rest_framework import status
from rest_framework.decorators import api_view
from .serializers import Supportcustomerdatas,Customergetdata
from .models import Customersupportdata


# Create your views here.
def Home(request):
    return HttpResponse('hello  Bata App hello world ....!!!!!')


@api_view(['GET'])
def Newcollections(request):
    Newcollectiondata =[
        {"id":1, "collection": 'Shirst' , 'collectrate': 3450, "imgurl":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQpy-r1GnxlPo61KWaZ_7q7xg5WUGUc7G_An3hcyPKL6d7Cl7RJGgeYXyB&s=10"},
        {"id":2, "collection": 'Pants' , 'collectrate': 4450 , "imgurl":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_a8bjWFsQxnspcH59v4To_B_Sz1u5v3tXusGlxdcWtg&s"},
        {"id":3, "collection": 'Towsars' , 'collectrate': 6450, "imgurl":"https://contents.mediadecathlon.com/p3230534/5de88e03dd6cdbc567a7d1ca768b8ecb/p3230534.jpg"},
        {"id":4, "collection": 'sarees' , 'collectrate': 4450,"imgurl":"https://plus.unsplash.com/premium_photo-1744312220261-200237b9166b?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"},
        {"id":5, "collection": 'Cloths' , 'collectrate': 5450,"imgurl":"https://annachy-prod-assets.annachy.com/pims/products-v1/0248799BLU_2-image1_v1781161176590.webp"},
        {"id":6, "collection": 'Cloths for winter' , 'collectrate': 450, "imgurl":"https://assets.myntassets.com/w_200,q_50,,dpr_3,fl_progressive,f_webp/assets/images/2026/SEPTEMBER/8/6492850dabf1442b91f725d2ec68d69c.jpg"},
        {"id":7, "collection": 'Cloths for summer' , 'collectrate': 350,"imgurl":"#"},
        {"id":8, "collection": 'Cloths for all seasion' , 'collectrate': 5850,"imgurl":"#"},
        {"id":9, "collection": 'Cloths for elder peopl' , 'collectrate': 5250,"imgurl":"#"},
        {"id":10, "collection": 'Cloths for younger' , 'collectrate': 9450,"imgurl":"#"},
    ]
    return Response(Newcollectiondata)  

@api_view(['POST'])
def Supportdata(request):
    mySerialsupport = Supportcustomerdatas(data=request.data)
    print(mySerialsupport)
    if mySerialsupport.is_valid():
        mySerialsupport.save()
        return Response({
            'Messages' : "Register successfully....! data saved",
             "data": mySerialsupport.data
        },status=status.HTTP_201_CREATED)
        
    return Response(
        mySerialsupport.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


    # return HttpResponse("hiii front end i'm ready to recive the your data...!!")

@api_view(['GET'])
def Customerdata(request):
    # myCustomergetdatas = Customergetdata(data=request.data)

    myCustomberdatas = Customersupportdata.objects.all()
    print(myCustomberdatas)

    MyActualCustomerDatas = Customergetdata(
        myCustomberdatas,
        many=True
    )

    return Response(MyActualCustomerDatas.data)
    # return Response(MyActualCustomerDatas)

    # return HttpResponse("hii front i'm ready to give data")

@api_view(['PUT'])
def Customerqueryupdate(request,id):
    # mysupportedit = Customersupportdata.objects.get(id=id)
    # if mysupportedit.validated_data():
    #     myUpdatededata = Customergetdata(
    #             mysupportedit,
    #             many=True
    #         )
    #     myUpdatededata.save()

    #     return Response(
    #         'data Updated Successfully',
    #         myUpdatededata.data
    #     )

    try :
         mysupportquerydata = Customersupportdata.objects.get(id=id)
         print(mysupportquerydata)
    except Customersupportdata.DoesNotExist:
        return Response(
            {"error": "Customer Query not found"},
            status=status.HTTP_404_NOT_FOUND
            )

    mysupportquerydata = Customergetdata(
    mysupportquerydata,
    # data = request.id
    data = request.data
    )                       
    if mysupportquerydata.is_valid():
        mysupportquerydata.save()

        return Response({
        "message": "query updated successfully",
        "data": mysupportquerydata.data
        })

    return Response(mysupportquerydata.errors, status=400)

@api_view(['DELETE'])
def Customerquerydelete(request,id):
    try:
        mydata = Customersupportdata.objects.get(id=id)
    except Customersupportdata.DoesNotExist:
        return Response(
            {"error": "Query not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    mydata.delete()

    return Response({
    "message": "QUery deleted successfully"
    }, status=status.HTTP_200_OK)

    # return HttpResponse('hii query deletion sytart')