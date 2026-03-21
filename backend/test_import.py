import sys
try:
    from CRUD.authen import auth
    print('CRUD.authen import successful')
except Exception as e:
    print('Error:', e)
    import traceback
    traceback.print_exc()