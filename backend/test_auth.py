from app.core.security import get_password_hash

try:
    print("Testing 'admin123'...")
    h = get_password_hash("admin123")
    print(f"Success: {h[:10]}...")
except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
