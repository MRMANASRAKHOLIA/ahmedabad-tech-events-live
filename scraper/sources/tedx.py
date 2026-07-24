from bs4 import BeautifulSoup
import httpx
import re
from datetime import datetime, timedelta
from typing import List, Dict

async def scrape_tedx() -> List[Dict]:
    events = []
    sources = [
        ("TEDx Ahmedabad", "https://www.ted.com/tedx/events"),
        ("TEDx Nirma", "https://www.ted.com/tedx/events"),
        ("TEDx IIMA", "https://www.ted.com/tedx/events"),
    ]
    async with httpx.AsyncClient(timeout=30, follow_redirects=True) as client:
        for organizer, url in sources:
            try:
                resp = await client.get(url, headers={"User-Agent": "Mozilla/5.0"})
                if resp.status_code != 200:
                    continue
                soup = BeautifulSoup(resp.text, "lxml")
                cards = soup.select(".tedx-event, [class*='event-card'], .css-1dkbbnu")
                for card in cards[:5]:
                    title_el = card.select_one("h3, h4, [class*='title']")
                    date_el = card.select_one("time, [class*='date']")
                    if not title_el:
                        continue
                    title = title_el.get_text(strip=True)
                    if "ahmedabad" not in title.lower() and "nirma" not in title.lower() and "iima" not in title.lower():
                        continue
                    event_date = ""
                    if date_el:
                        try:
                            dt_text = date_el.get_text(strip=True)
                            for fmt in ["%B %d, %Y", "%b %d, %Y", "%Y-%m-%d"]:
                                try:
                                    dt = datetime.strptime(dt_text, fmt)
                                    event_date = dt.strftime("%Y-%m-%d")
                                    break
                                except:
                                    pass
                        except:
                            pass
                    if event_date and event_date < datetime.now().strftime("%Y-%m-%d"):
                        continue
                    events.append({
                        "title": title,
                        "organizer": organizer,
                        "description": card.get_text(strip=True)[:500],
                        "category": "Networking",
                        "date": event_date or (datetime.now() + timedelta(days=30)).strftime("%Y-%m-%d"),
                        "time": "",
                        "venue": "Ahmedabad",
                        "maps_link": "",
                        "registration_link": "",
                        "official_website": url,
                        "poster_image": "",
                        "pricing": "paid",
                        "tags": ["tedx", "ted", "talks"],
                        "city": "Ahmedabad",
                        "is_online": False,
                    })
            except Exception as e:
                print(f"Error scraping {organizer}: {e}")
    return events
