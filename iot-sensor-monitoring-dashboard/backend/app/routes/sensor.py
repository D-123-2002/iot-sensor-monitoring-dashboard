from fastapi import APIRouter
import random
router=APIRouter()
@router.get('/live')
def live():
 t=round(random.uniform(20,40),2)
 h=round(random.uniform(30,90),2)
 return {'temperature':t,'humidity':h,'status':'HIGH TEMP' if t>35 else 'NORMAL'}
