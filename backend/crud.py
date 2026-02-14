from sqlalchemy.orm import Session
import models
import schemas

def get_item(db: Session, item_id: int):
    return db.query(models.Item).filter(models.Item.id == item_id).first()

def get_items(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Item).offset(skip).limit(limit).all()

def create_item(db: Session, item: schemas.ItemCreate):
    db_item = models.Item(**item.dict())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

def update_item(db: Session, item_id: int, item: schemas.ItemUpdate):
    db_item = db.query(models.Item).filter(models.Item.id == item_id).first()
    if db_item:
        for key, value in item.dict(exclude_unset=True).items():
            setattr(db_item, key, value)
        db.commit()
        db.refresh(db_item)
    return db_item

def delete_item(db: Session, item_id: int):
    db_item = db.query(models.Item).filter(models.Item.id == item_id).first()
    if db_item:
        db.delete(db_item)
        db.commit()
    return db_item

def get_user_by_username(db: Session, username: str):
    return db.query(models.User).filter(models.User.username == username).first()

def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.email == email).first()

def create_user(db: Session, user: schemas.UserCreate, hashed_password: str):
    # Use email as username if username is not explicitly provided
    db_user = models.User(
        username=user.username or user.email,
        email=user.email,
        first_name=user.first_name,
        last_name=user.last_name,
        hashed_password=hashed_password,
        role=user.role
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def create_reset_token(db: Session, email: str, token: str, expires_at):
    db_token = models.PasswordResetToken(email=email, token=token, expires_at=expires_at)
    db.add(db_token)
    db.commit()
    return db_token

def get_reset_token(db: Session, token: str):
    return db.query(models.PasswordResetToken).filter(models.PasswordResetToken.token == token).first()

def update_user_password(db: Session, user: models.User, hashed_password: str):
    user.hashed_password = hashed_password
    db.commit()

def get_login_content(db: Session):
    return db.query(models.LoginContent).all()

def create_login_content(db: Session, content: schemas.LoginContentBase):
    db_content = models.LoginContent(key=content.key, value=content.value)
    db.add(db_content)
    db.commit()
    db.refresh(db_content)
    return db_content

def update_login_content(db: Session, key: str, value: str):
    content = db.query(models.LoginContent).filter(models.LoginContent.key == key).first()
    if content:
        content.value = value
    else:
        content = models.LoginContent(key=key, value=value)
        db.add(content)
    
    db.commit()
    db.refresh(content)
    return content

def get_sections(db: Session):
    return db.query(models.Section).all()

def get_section_by_key(db: Session, section_key: str):
    return db.query(models.Section).filter(models.Section.section_key == section_key).first()

def create_section(db: Session, section: schemas.SectionBase):
    db_section = models.Section(
        section_key=section.section_key,
        label=section.label,
        description=section.description,
        is_enabled=section.is_enabled
    )
    db.add(db_section)
    db.commit()
    db.refresh(db_section)
    return db_section
    
def update_section_status(db: Session, section_key: str, is_enabled: bool):
    db_section = get_section_by_key(db, section_key)
    if db_section:
        db_section.is_enabled = is_enabled
        db.commit()
        db.refresh(db_section)
    return db_section

def get_section_content(db: Session, section_key: str):
    return db.query(models.SectionContent).filter(models.SectionContent.section_key == section_key).all()

def update_section_content(db: Session, section_key: str, key: str, value: str):
    content = db.query(models.SectionContent).filter(
        models.SectionContent.section_key == section_key,
        models.SectionContent.key == key
    ).first()
    
    if content:
        content.value = value
    else:
        content = models.SectionContent(section_key=section_key, key=key, value=value)
        db.add(content)
    
    db.commit()
    db.refresh(content)
    return content
