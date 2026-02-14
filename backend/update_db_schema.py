import sqlalchemy
from sqlalchemy import create_engine, text
import time

DATABASE_URL = "postgresql://postgres:vairavan@localhost:5432/Fastpi-Db"

def migrate_db():
    print("Starting migration...")
    try:
        engine = create_engine(DATABASE_URL)
        with engine.connect() as conn:
            conn = conn.execution_options(isolation_level="AUTOCOMMIT")
            
            print("Connected. Checking 'users' table schema...")
            # Check existing columns
            result = conn.execute(text("SELECT column_name FROM information_schema.columns WHERE table_name = 'users';"))
            existing_columns = [row[0] for row in result.fetchall()]
            print(f"Existing columns: {existing_columns}")
            
            # Add missing columns
            new_columns = [
                ("email", "VARCHAR(255) UNIQUE"),
                ("first_name", "VARCHAR(255)"),
                ("last_name", "VARCHAR(255)"),
                ("is_active", "BOOLEAN DEFAULT TRUE"),
                ("created_at", "TIMESTAMP WITH TIME ZONE DEFAULT NOW()"),
                ("role", "VARCHAR(50) DEFAULT 'customer'")
            ]
            
            for col, type_ in new_columns:
                if col not in existing_columns:
                    print(f"Adding column '{col}'...")
                    try:
                        conn.execute(text(f"ALTER TABLE users ADD COLUMN {col} {type_};"))
                        print(f"Column '{col}' added.")
                    except Exception as e:
                        print(f"Error adding column '{col}': {e}")
                else:
                    print(f"Column '{col}' exists.")

            # Update SectionContent value to TEXT
            print("Checking 'section_content' table...")
            try:
                conn.execute(text("ALTER TABLE section_content ALTER COLUMN value TYPE TEXT;"))
                print("Updated 'section_content.value' to TEXT.")
            except Exception as e:
                print(f"Error updating 'section_content': {e}")

            print("Migration completed successfully.")
            
    except Exception as e:
        print(f"Migration failed: {e}")

if __name__ == "__main__":
    migrate_db()
