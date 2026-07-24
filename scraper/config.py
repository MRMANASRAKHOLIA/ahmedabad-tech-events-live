import os

SUPABASE_URL = os.getenv("SUPABASE_URL", "https://your-project.supabase.co")
SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "your-service-role-key")
API_URL = os.getenv("API_URL", "https://ahmedabad-events.vercel.app/api/events")
SCRAPE_SOURCES = [
    "gdg", "tedx", "startup", "universities", "community",
    "echai", " tie", "headstart", "gujarat_startup",
    "ieee", "acm", "csi", "microsoft", "aws", "flutter", "react", "pydata",
]
