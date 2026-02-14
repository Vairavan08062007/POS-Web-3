from pydantic import BaseModel
from typing import Optional
from datetime import datetime

# Shared properties
class ItemBase(BaseModel):
    title: str
    description: Optional[str] = None
    completed: bool = False

# Properties to receive on item creation
class ItemCreate(ItemBase):
    pass

# Properties to receive on item update
class ItemUpdate(ItemBase):
    pass

# Properties to return to client
class Item(ItemBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
        orm_mode = True

# Auth Schemas
class UserBase(BaseModel):
    email: str
    username: Optional[str] = None
    first_name: str
    last_name: str

class UserCreate(UserBase):
    password: str
    role: str = "customer"

class UserLogin(BaseModel):
    email: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    role: str

class PasswordResetRequest(BaseModel):
    email: str

class PasswordResetConfirm(BaseModel):
    token: str
    new_password: str

class LoginContentBase(BaseModel):
    key: str
    value: str

class LoginContent(LoginContentBase):
    id: int
    
    class Config:
        from_attributes = True

# Section Schemas
class SectionBase(BaseModel):
    section_key: str
    label: str
    description: Optional[str] = None
    is_enabled: bool = True

class SectionUpdate(BaseModel):
    is_enabled: bool

class Section(SectionBase):
    id: int

    class Config:
        from_attributes = True

class SectionContentBase(BaseModel):
    section_key: str
    key: str
    value: str

class SectionContentUpdate(BaseModel):
    key: str
    value: str

class SectionContent(SectionContentBase):
    id: int

    class Config:
        from_attributes = True
