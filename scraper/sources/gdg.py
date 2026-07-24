from bs4 import BeautifulSoup
import httpx
import re
from datetime import datetime, timedelta
from typing import List, Dict

async def scrape_gdg() -> List[Dict]:
    events = []
    sources = [
        ("GDG Ahmedabad", "https://gdg.community.dev/gdg-ahmedabad/"),
        ("GDG Gandhinagar", "https://gdg.community.dev/gdg-gandhinagar/"),
    ]
    async with httpx.AsyncClient(timeout=30, follow_redirects=True) as client:
        for organizer, url in sources:
            try:
                resp = await client.get(url, headers={"User-Agent": "Mozilla/5.0"})
                if resp.status_code != 200:
                    continue
                soup = BeautifulSoup(resp.text, "lxml")
                cards = soup.select(".card, .event-card, [class*='event']")
                for card in cards[:10]:
                    title_el = card.select_one("h3, h4, .title, [class*='title']")
                    date_el = card.select_one("time, .date, [class*='date']")
                    link_el = card.select_one("a[href*='event']")
                    if not title_el:
                        continue
                    title = title_el.get_text(strip=True)
                    event_date = ""
                    if date_el:
                        try:
                            dt = datetime.fromisoformat(date_el.get("datetime", date_el.get_text(strip=True)))
                            event_date = dt.strftime("%Y-%m-%d")
                        except:
                            pass
                    if event_date and event_date < datetime.now().strftime("%Y-%m-%d"):
                        continue
                    events.append({
                        "title": title,
                        "organizer": organizer,
                        "description": card.get_text(strip=True)[:500],
                        "category": "Web Development",
                        "date": event_date or (datetime.now() + timedelta(days=30)).strftime("%Y-%m-%d"),
                        "time": "",
                        "venue": "Ahmedabad",
                        "maps_link": "",
                        "registration_link": link_el["href"] if link_el and link_el.get("href") else "",
                        "official_website": url,
                        "poster_image": "",
                        "pricing": "free",
                        "tags": ["gdg", "google", "developer"],
                        "city": "Ahmedabad" if "ahmedabad" in organizer.lower() else "Gandhinagar",
                        "is_online": False,
                    })
            except Exception as e:
                print(f"Error scraping {organizer}: {e}")
    return events
