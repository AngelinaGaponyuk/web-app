from sqlalchemy import Table, Column, MetaData, ForeignKey
from sqlalchemy.sql.sqltypes import Boolean, Integer, String, DateTime
from sqlalchemy.sql import func
from database import engine

meta = MetaData()

Users = Table('Users', meta,
    Column('id', Integer, unique=True, primary_key=True),
    Column('username', String),
    Column('email', String),
    Column('is_superuser', Boolean),
    Column('password', String),
)

Applications = Table('Applications', meta,
    Column('id', Integer, unique=True, primary_key=True),
    Column('user_id', Integer, ForeignKey('Users.id'), nullable=False),
    Column('fio', String),
    Column('company', String),
    Column('address', String),
    Column('email', String),
    Column('phone', String),
    Column('status', String, default='under consideration'),
    Column('created_at', DateTime, server_default=func.now()),
)

meta.create_all(engine)