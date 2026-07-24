-- Ahmedabad Tech & Management Events - Supabase Schema
-- Run this in the Supabase SQL Editor

CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  organizer TEXT NOT NULL,
  description TEXT DEFAULT '',
  category TEXT DEFAULT 'Other',
  date DATE NOT NULL,
  time TEXT DEFAULT '',
  venue TEXT DEFAULT '',
  maps_link TEXT DEFAULT '',
  registration_link TEXT DEFAULT '',
  official_website TEXT DEFAULT '',
  poster_image TEXT DEFAULT '',
  pricing TEXT DEFAULT 'free' CHECK (pricing IN ('free', 'paid')),
  tags TEXT[] DEFAULT '{}',
  city TEXT DEFAULT 'Ahmedabad' CHECK (city IN ('Ahmedabad', 'Gandhinagar')),
  is_online BOOLEAN DEFAULT false,
  is_approved BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS scraping_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  source TEXT NOT NULL,
  status TEXT DEFAULT 'success' CHECK (status IN ('success', 'error', 'partial')),
  events_found INTEGER DEFAULT 0,
  events_added INTEGER DEFAULT 0,
  events_updated INTEGER DEFAULT 0,
  events_removed INTEGER DEFAULT 0,
  error_message TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_events_date ON events(date);
CREATE INDEX idx_events_category ON events(category);
CREATE INDEX idx_events_city ON events(city);
CREATE INDEX idx_events_approved ON events(is_approved);
CREATE INDEX idx_events_organizer ON events(organizer);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE scraping_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read events" ON events FOR SELECT USING (is_approved = true);
CREATE POLICY "Public read all events for admin" ON events FOR SELECT USING (true);
CREATE POLICY "Service role insert events" ON events FOR INSERT WITH CHECK (true);
CREATE POLICY "Service role update events" ON events FOR UPDATE USING (true);
CREATE POLICY "Service role delete events" ON events FOR DELETE USING (true);

CREATE POLICY "Public read logs" ON scraping_logs FOR SELECT USING (true);
CREATE POLICY "Service role insert logs" ON scraping_logs FOR INSERT WITH CHECK (true);

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE events;
