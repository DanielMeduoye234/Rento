from pathlib import Path
import sys

service_root = Path(__file__).resolve().parents[1] / "apps" / "ai-service"
sys.path.insert(0, str(service_root))

from app.main import app