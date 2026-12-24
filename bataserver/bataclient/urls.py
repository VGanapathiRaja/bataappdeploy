from django.urls import path
from .views import Home,Newcollections,Supportdata,Customerdata,Customerqueryupdate,Customerquerydelete
urlpatterns =[
    path('',Home, name='home'),
    path('newcollections/' ,Newcollections,name='newcollections'),
    path('supportdata/',Supportdata,name='supportdata'),
    path('supportcustomeberdata/',Customerdata,name='supportcustomeberdata'),
    path('supportcustomeberupdatedata/<int:id>',Customerqueryupdate,name='supportcustomeberupdatedata'),
    path('supportcustomeberdeletedata/<int:id>',Customerquerydelete,name='supportcustomeberdeletedata'),
]