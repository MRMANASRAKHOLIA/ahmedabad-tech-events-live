import asyncio
import httpx
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))

from config import API_URL
from sources.gdg import scrape_gdg
from sources.tedx import scrape_tedx
from sources.startup import scrape_startup
from sources.universities import scrape_universities
from sources.community import scrape_community


async def push_events(source_name: str, events: list):
    if not events:
        print(f"  [{source_name}] No events found")
        return
    async with httpx.AsyncClient(timeout=30) as client:
        resp = await client.post(API_URL, json={"events": events, "source": source_name})
        if resp.status_code == 200:
            data = resp.json()
            print(f"  [{source_name}] Added: {data.get('added', 0)}, Updated: {data.get('updated', 0)}, Errors: {data.get('errors', 0)}")
        else:
            print(f"  [{source_name}] API error: {resp.status_code}")


async def main():
    print("=== Ahmedabad Events Scraper ===")
    print(f"API: {API_URL}\n")

    scrapers = [
        ("GDG", scrape_gdg),
        ("TEDx", scrape_tedx),
        ("Startup", scrape_startup),
        ("Universities", scrape_universities),
        ("Community", scrape_community),
    ]

    for name, scraper_fn in scrapers:
        print(f"Scraping {name}...")
        try:
            events = await scraper_fn()
            await push_events(name, events)
        except Exception as e:
            print(f"  [{name}] Failed: {e}")

    print("\n=== Scraping Complete ===")


if __name__ == "__main__":
    asyncio.run(main())
