from bs4 import BeautifulSoup
import httpx
from datetime import datetime, timedelta
from typing import List, Dict

async def scrape_community() -> List[Dict]:
    events = []
    sources = [
        ("IEEE Gujarat Section", "https://ieee-gujarat.org/events"),
        ("ACM Student Chapter", "https://acm.org/events"),
        ("CSI Ahmedabad", "https://csi-india.org/events"),
        ("Microsoft Learn Student Ambassadors", "https://studentambassadors.com/events"),
        ("AWS User Group Ahmedabad", "https://aws.amazon.com/user-groups/"),
        ("Flutter Ahmedabad", "https://community.flutter.dev/c/ahmedabad"),
        ("React Ahmedabad", "https://reactjsexample.com/"),
        ("PyData Ahmedabad", "https://pydata.org/events"),
    ]
    async with httpx.AsyncClient(timeout=30, follow_redirects=True) as client:
        for organizer, url in sources:
            try:
                resp = await client.get(url, headers={"User-Agent": "Mozilla/5.0"})
                if resp.status_code != 200:
                    continue
                soup = BeautifulSoup(resp.text, "lxml")
                cards = soup.select("[class*='event'], [class*='card'], article, .topic")
                for card in cards[:5]:
                    title_el = card.select_one("h2, h3, h4, [class*='title'], [class*='topic-title']")
                    date_el = card.select_one("time, [class*='date'], [class*='meta']")
                    if not title_el:
                        continue
                    title = title_el.get_text(strip=True)
                    event_date = ""
                    if date_el:
                        text = date_el.get_text(strip=True)
                        for fmt in ["%B %d, %Y", "%b %d, %Y", "%Y-%m-%d"]:
                            try:
                                dt = datetime.strptime(text[:20].strip(), fmt)
                                event_date = dt.strftime("%Y-%m-%d")
                                break
                            except:
                                pass
                    if event_date and event_date < datetime.now().strftime("%Y-%m-%d"):
                        continue
                    category = "Networking"
                    title_lower = title.lower()
                    if any(w in title_lower for w in ["hack", "code", "build"]):
                        category = "Hackathon"
                    elif any(w in title_lower for w in ["workshop", "hands-on", "lab"]):
                        category = "Workshop"
                    elif any(w in title_lower for w in ["ai", "ml", "data", "machine"]):
                        category = "AI"
                    elif any(w in title_lower for w in ["security", "cyber"]):
                        category = "Cyber Security"
                    events.append({
                        "title": title,
                        "organizer": organizer,
                        "description": card.get_text(strip=True)[:500],
                        "category": category,
                        "date": event_date or (datetime.now() + timedelta(days=10)).strftime("%Y-%m-%d"),
                        "time": "",
                        "venue": "Ahmedabad",
                        "maps_link": "",
                        "registration_link": "",
                        "official_website": url,
                        "poster_image": "",
                        "pricing": "free",
                        "tags": ["community", "tech"],
                        "city": "Ahmedabad",
                        "is_online": True,
                    })
            except Exception as e:
                print(f"Error scraping {organizer}: {e}")
    return events
