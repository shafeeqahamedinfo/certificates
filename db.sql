CREATE TABLE certificates (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  cert_id TEXT UNIQUE,
  name TEXT,
  roll TEXT,
  event TEXT,
  date TEXT,
  position TEXT,
  status TEXT
);

ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "read_all"
ON certificates FOR SELECT USING (true);

CREATE POLICY "insert_auth"
ON certificates FOR INSERT
WITH CHECK (auth.role() = 'authenticated');