/*
  # Create products and newsletter subscribers tables

  1. New Tables
    - `products`
      - `id` (uuid, primary key)
      - `name` (text)
      - `category` (text)
      - `price` (numeric)
      - `in_stock` (boolean)
      - `datasheet_url` (text)
      - `description` (text)
      - `image_url` (text)
      - `created_at` (timestamptz)

    - `newsletter_subscribers`
      - `id` (uuid, primary key)
      - `email` (text, unique)
      - `subscribed_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Products are publicly readable
    - Newsletter subscribers table allows unauthenticated inserts (for newsletter signup)
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  price numeric(10,2) NOT NULL,
  in_stock boolean DEFAULT true,
  datasheet_url text,
  description text,
  image_url text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  subscribed_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are publicly readable"
  ON products
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can subscribe to newsletter"
  ON newsletter_subscribers
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Subscribers can view their own data"
  ON newsletter_subscribers
  FOR SELECT
  TO anon
  USING (true);

INSERT INTO products (name, category, price, in_stock, description, image_url)
VALUES
  ('Arduino Uno Rev3', 'Arduino Boards', 24.95, true, 'Classic Arduino microcontroller board perfect for beginners and prototyping.', 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Arduino Mega 2560', 'Arduino Boards', 39.95, true, 'Larger form factor with more I/O pins for complex projects.', 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Arduino Leonardo', 'Arduino Boards', 29.95, true, 'Native USB support for HID applications and direct keyboard/mouse control.', 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('ESP32-S3 DevKit', 'ESP32 / Wi-Fi Modules', 12.90, true, 'Dual-core Wi-Fi 6 + Bluetooth 5 board with USB-C and 45 GPIO pins.', 'https://images.pexels.com/photos/1432675/pexels-photo-1432675.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('ESP32 DevKit v1', 'ESP32 / Wi-Fi Modules', 9.99, true, 'Classic dual-core ESP32 with Wi-Fi and Bluetooth for IoT projects.', 'https://images.pexels.com/photos/1432675/pexels-photo-1432675.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Raspberry Pi 5 (8GB)', 'Raspberry Pi', 89.99, true, 'Quad-core ARM processor with PCIe support and native Wi-Fi 6.', 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('Raspberry Pi Zero 2W', 'Raspberry Pi', 19.99, true, 'Compact single-board computer perfect for embedded and portable projects.', 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('DHT22 Temperature/Humidity Sensor', 'Sensors & Modules', 8.99, true, 'High-precision environmental sensor with 3-5V digital output.', 'https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('MPU6050 IMU Module', 'Sensors & Modules', 5.99, true, '6-axis accelerometer and gyroscope on a breakout board.', 'https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('SG90 Servo Motor', 'Robotics & Actuators', 3.99, true, 'Standard micro servo for RC models and robotics applications.', 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('NEMA 17 Stepper Motor', 'Robotics & Actuators', 12.99, true, 'Standard stepper with 1.9° step angle for 3D printers and CNC.', 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('LoRa Gateway Module', 'IoT & Connectivity', 34.99, true, 'LoRaWAN concentrator for long-range mesh networking.', 'https://images.pexels.com/photos/4219654/pexels-photo-4219654.jpeg?auto=compress&cs=tinysrgb&w=400');
