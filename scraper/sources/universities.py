from bs4 import BeautifulSoup
import httpx
from datetime import datetime, timedelta
from typing import List, Dict

async def scrape_universities() -> List[Dict]:
    events = []
    sources = [
        ("Nirma University", "https://nirmauni.ac.in/events"),
        ("PDEU", "https://pdeu.ac.in/events"),
        ("DAIICT", "https://daiict.ac.in/events"),
        ("Ahmedabad University", "https://ahduni.edu.in/events"),
        ("Karnavati University", "https://karnavatiuniversity.edu.in/events"),
    ]
    async with httpx.AsyncClient(timeout=30, follow_redirects=True) as client:
        for organizer, url in sources:
            try:
                resp = await client.get(url, headers={"User-Agent": "Mozilla/5.0"})
                if resp.status_code != 200:
                    continue
                soup = BeautifulSoup(resp.text, "lxml")
                cards = soup.select("[class*='event'], [class*='card'], article, .list-item")
                for card in cards[:5]:
                    title_el = card.select_one("h2, h3, h4, [class*='title']")
                    date_el = card.select_one("time, [class*='date'], [class*='meta']")
                    if not title_el:
                        continue
                    title = title_el.get_text(strip=True)
                    event_date = ""
                    if date_el:
                        text = date_el.get_text(strip=True)
                        for fmt in ["%B %d, %Y", "%b %d, %Y", "%Y-%m-%d", "%d %B %Y"]:
                            try:
                                dt = datetime.strptime(text[:20].strip(), fmt)
                                event_date = dt.strftime("%Y-%m-%d")
                                break
                            except:
                                pass
                    if event_date and event_date < datetime.now().strftime("%Y-%m-%d"):
                        continue
                    city = "Gandhinagar" if "gandhinagar" in url.lower() or "pdeu" in organizer.lower() or "daiict" in organizer.lower() else "Ahmedabad"
                    events.append({
                        "title": title,
                        "organizer": organizer,
                        "description": card.get_text(strip=True)[:500],
                        "category": "Student",
                        "date": event_date or (datetime.now() + timedelta(days=20)).strftime("%Y-%m-%d"),
                        "time": "",
                        "venue": organizer,
                        "maps_link": "",
                        "registration_link": "",
                        "official_website": url,
                        "poster_image": "",
                        "pricing": "free",
                        "tags": ["university", "college", "student"],
                        "city": city,
                        "is_online": False,
                    })
            except Exception as e:
                print(f"Error scraping {organizer}: {e}")
    return events
