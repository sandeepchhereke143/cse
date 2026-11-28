CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY,
  received_at timestamptz NOT NULL DEFAULT now(),
  enquiry_type text NOT NULL,
  name text NOT NULL,
  mobile text NOT NULL,
  email text NOT NULL DEFAULT '',
  event_type text NOT NULL DEFAULT '',
  preferred_date date,
  guest_count integer,
  venue text NOT NULL DEFAULT '',
  service_location text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT ''
);

CREATE INDEX IF NOT EXISTS enquiries_received_at_idx ON enquiries (received_at DESC);
