from bs4 import BeautifulSoup
import httpx
from datetime import datetime, timedelta
from typing import List, Dict

async def scrape_startup() -> List[Dict]:
    events = []
    sources = [
        ("eChai Ventures", "https://echai.in/events"),
        ("TiE Ahmedabad", "https://tieahmedabad.org/events"),
        ("Headstart Ahmedabad", "https://headstart.in/events"),
        ("Startup Gujarat", "https://startupgujarat.org/events"),
        ("GUSEC", "https://gusec.org/events"),
        ("DevX", "https://devx.work/events"),
        ("IIMA Ventures", "https://iimaventures.com/events"),
        ("CIIE.CO", "https://ciie.co/events"),
    ]
    async with httpx.AsyncClient(timeout=30, follow_redirects=True) as client:
        for organizer, url in sources:
            try:
                resp = await client.get(url, headers={"User-Agent": "Mozilla/5.0"})
                if resp.status_code != 200:
                    continue
                soup = BeautifulSoup(resp.text, "lxml")
                cards = soup.select("[class*='event'], [class*='card'], article")
                for card in cards[:8]:
                    title_el = card.select_one("h2, h3, h4, [class*='title']")
                    date_el = card.select_one("time, [class*='date'], [class*='meta']")
                    link_el = card.select_one("a[href]")
                    if not title_el:
                        continue
                    title = title_el.get_text(strip=True)
                    event_date = ""
                    if date_el:
                        text = date_el.get_text(strip=True)
                        for fmt in ["%B %d, %Y", "%b %d, %Y", "%Y-%m-%d", "%d %B %Y", "%d %b %Y"]:
                            try:
                                dt = datetime.strptime(text[:20].strip(), fmt)
                                event_date = dt.strftime("%Y-%m-%d")
                                break
                            except:
                                pass
                    if event_date and event_date < datetime.now().strftime("%Y-%m-%d"):
                        continue
                    events.append({
                        "title": title,
                        "organizer": organizer,
                        "description": card.get_text(strip=True)[:500],
                        "category": "Startup",
                        "date": event_date or (datetime.now() + timedelta(days=15)).strftime("%Y-%m-%d"),
                        "time": "",
                        "venue": "Ahmedabad",
                        "maps_link": "",
                        "registration_link": link_el["href"] if link_el and link_el.get("href", "").startswith("http") else "",
                        "official_website": url,
                        "poster_image": "",
                        "pricing": "free",
                        "tags": ["startup", "entrepreneurship"],
                        "city": "Ahmedabad",
                        "is_online": False,
                    })
            except Exception as e:
                print(f"Error scraping {organizer}: {e}")
    return events
