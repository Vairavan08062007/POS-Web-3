from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from database import get_db
import schemas
import crud
import models

router = APIRouter(prefix="/sections", tags=["sections"])

@router.get("/")
def get_sections(db: Session = Depends(get_db)):
    sections_orm = crud.get_sections(db)
    # Convert ORM to dict to avoid ResponseValidationError
    return [
        {
            "section_key": s.section_key,
            "label": s.label,
            "description": s.description,
            "is_enabled": s.is_enabled
        }
        for s in sections_orm
    ]

@router.put("/{section_key}")
def update_section_status(section_key: str, section: schemas.SectionUpdate, db: Session = Depends(get_db)):
    db_section = crud.update_section_status(db, section_key, section.is_enabled)
    if not db_section:
        raise HTTPException(status_code=404, detail="Section not found")
    
    return {
        "section_key": db_section.section_key,
        "is_enabled": db_section.is_enabled,
        "message": "Section updated successfully"
    }

@router.get("/{section_key}/content")
def get_section_content(section_key: str, db: Session = Depends(get_db)):
    content_list = crud.get_section_content(db, section_key)
    # Convert list to dict
    return {item.key: item.value for item in content_list}

@router.put("/{section_key}/content")
def update_section_content(section_key: str, content: schemas.SectionContentUpdate, db: Session = Depends(get_db)):
    # Note: key is now in the body
    db_content = crud.update_section_content(db, section_key, content.key, content.value)
    return {
        "section_key": db_content.section_key,
        "key": db_content.key,
        "value": db_content.value,
        "id": db_content.id
    }

@router.post("/setup")
def setup_default_sections(db: Session = Depends(get_db)):
    """Helper to seed default sections if not present"""
    defaults = [
        {"section_key": "hero", "label": "Hero Section", "description": "Home page with welcome message"},
        {"section_key": "features", "label": "Features Section", "description": "Product features and benefits"},
        {"section_key": "pricing", "label": "Pricing Section", "description": "Subscription plans and pricing"},
        {"section_key": "demo", "label": "Demo Section", "description": "Product demonstration and testimonials"},
        {"section_key": "contact", "label": "Contact Section", "description": "FAQ and contact information"}
    ]
    
    created_sections = 0
    for item in defaults:
        existing = crud.get_section_by_key(db, item["section_key"])
        if not existing:
            new_section = schemas.SectionBase(**item, is_enabled=True)
            crud.create_section(db, new_section)
            created_sections += 1
            
    # Seed Content Defaults (Example for Hero)
    hero_defaults = [
        {"section_key": "hero", "key": "title", "value": "Simplifying Billing for Your Business"},
        {"section_key": "hero", "key": "subtitle", "value": "A smart, reliable, and efficient POS system designed to streamline your operations."},
        {"section_key": "hero", "key": "cta_text", "value": "Get Started"},
        {"section_key": "hero", "key": "cta_link", "value": "/signup"}
    ]
    
    created_content = 0
    
    # Hero Defaults
    hero_defaults = [
        {"section_key": "hero", "key": "title", "value": "Simplifying Billing for Your Business"},
        {"section_key": "hero", "key": "subtitle", "value": "A smart, reliable, and efficient POS system designed to streamline your operations."},
        {"section_key": "hero", "key": "cta_text", "value": "Get Started"},
        {"section_key": "hero", "key": "cta_link", "value": "/signup"}
    ]
    
    # Features Defaults
    features_defaults = [
        {"section_key": "features", "key": "section_title", "value": "Powerful Features for Your Business"},
        {"section_key": "features", "key": "section_subtitle", "value": "Everything you need to run your business efficiently"},
        {"section_key": "features", "key": "feature_1_title", "value": "Fast Billing"},
        {"section_key": "features", "key": "feature_1_desc", "value": "Process transactions in seconds with our intuitive interface"},
        {"section_key": "features", "key": "feature_1_icon", "value": "⚡"},
        {"section_key": "features", "key": "feature_2_title", "value": "Inventory Management"},
        {"section_key": "features", "key": "feature_2_desc", "value": "Track stock levels, get low stock alerts, and manage products easily"},
        {"section_key": "features", "key": "feature_2_icon", "value": "📦"},
        {"section_key": "features", "key": "feature_3_title", "value": "GST & Tax"},
        {"section_key": "features", "key": "feature_3_desc", "value": "Automatic GST calculation and compliant invoice generation"},
        {"section_key": "features", "key": "feature_3_icon", "value": "📊"},
        {"section_key": "features", "key": "feature_4_title", "value": "Sales Reports"},
        {"section_key": "features", "key": "feature_4_desc", "value": "Detailed insights into your daily, weekly, and monthly sales"},
        {"section_key": "features", "key": "feature_4_icon", "value": "📈"},
        {"section_key": "features", "key": "feature_5_title", "value": "Customer Management"},
        {"section_key": "features", "key": "feature_5_desc", "value": "Maintain customer database and track purchase history"},
        {"section_key": "features", "key": "feature_5_icon", "value": "👥"},
        {"section_key": "features", "key": "feature_6_title", "value": "Multi-User Access"},
        {"section_key": "features", "key": "feature_6_desc", "value": "Multiple staff members can use the system simultaneously"},
        {"section_key": "features", "key": "feature_6_icon", "value": "🔐"},
        {"section_key": "features", "key": "feature_7_title", "value": "Offline / Online Mode"},
        {"section_key": "features", "key": "feature_7_desc", "value": "Works seamlessly even without internet connection"},
        {"section_key": "features", "key": "feature_7_icon", "value": "🌐"},
        {"section_key": "features", "key": "feature_8_title", "value": "Cloud Backup"},
        {"section_key": "features", "key": "feature_8_desc", "value": "Automatic daily backups keep your data safe and secure"},
        {"section_key": "features", "key": "feature_8_icon", "value": "☁️"},
    ]

    # Pricing Defaults
    pricing_defaults = [
        {"section_key": "pricing", "key": "section_title", "value": "POS Pricing Plans"},
        {"section_key": "pricing", "key": "section_subtitle", "value": "Choose the best plan for your business growth"},
        {"section_key": "pricing", "key": "basic_price", "value": "1000"},
        {"section_key": "pricing", "key": "standard_price", "value": "2000"},
        {"section_key": "pricing", "key": "premium_price", "value": "3000"},
    ]

    # Demo Defaults
    demo_defaults = [
        {"section_key": "demo", "key": "section_title", "value": "See It In Action"},
        {"section_key": "demo", "key": "section_subtitle", "value": "Simple, fast, and efficient - designed for everyone"},
        {"section_key": "demo", "key": "card_1_title", "value": "Fast Billing"},
        {"section_key": "demo", "key": "card_1_desc", "value": "Scan products, add to cart, and complete checkout in seconds"},
        {"section_key": "demo", "key": "card_2_title", "value": "Easy Product Entry"},
        {"section_key": "demo", "key": "card_2_desc", "value": "Add products with just name, price, and stock - simple form, no complexity"},
        {"section_key": "demo", "key": "card_3_title", "value": "Clear Reports"},
        {"section_key": "demo", "key": "card_3_desc", "value": "See your sales at a glance - no confusion, just the numbers that matter"},
    ]

    # Contact Defaults
    contact_defaults = [
        {"section_key": "contact", "key": "company_name", "value": "NPM Tech Solutions"},
        {"section_key": "contact", "key": "address_line_1", "value": "No 12, Parsn Sristi Mahal"},
        {"section_key": "contact", "key": "address_line_2", "value": "Vilangudi, Madurai"},
        {"section_key": "contact", "key": "email", "value": "info@posbill.com"},
        {"section_key": "contact", "key": "phone", "value": "+91 98765 43210"},
        {"section_key": "contact", "key": "footer_text", "value": "Modern POS billing system for Indian businesses. Fast, reliable, and GST-compliant."},
    ]

    all_defaults = hero_defaults + features_defaults + pricing_defaults + demo_defaults + contact_defaults

    for item in all_defaults:
        content = crud.get_section_content(db, item["section_key"])
        # Check if specific key exists in the list
        exists = any(c.key == item["key"] for c in content)
        if not exists:
            crud.update_section_content(db, item["section_key"], item["key"], item["value"])
            created_content += 1

    return {
        "message": "Sections setup complete", 
        "sections_created": created_sections,
        "content_created": created_content
    }
