-- Insert sample categories
INSERT INTO categories (id, name, slug, description, image_url) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Electronics', 'electronics', 'Gadgets, devices, and electronic accessories', 'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('22222222-2222-2222-2222-222222222222', 'Fashion', 'fashion', 'Clothing, shoes, and accessories', 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('33333333-3333-3333-3333-333333333333', 'Home & Living', 'home-living', 'Furniture, decor, and home essentials', 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('44444444-4444-4444-4444-444444444444', 'Sports & Outdoors', 'sports-outdoors', 'Sports equipment and outdoor gear', 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=400'),
  ('55555555-5555-5555-5555-555555555555', 'Beauty & Personal Care', 'beauty-personal-care', 'Skincare, makeup, and personal care products', 'https://images.pexels.com/photos/159211/man-couple-love-family-159211.jpeg?auto=compress&cs=tinysrgb&w=400');

-- Insert sample products
INSERT INTO products (id, name, slug, description, price, compare_at_price, sku, quantity, category_id, images, featured, rating, reviews_count, tags) VALUES
  -- Electronics
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Premium Wireless Headphones', 'premium-wireless-headphones', 'Experience crystal-clear audio with our premium wireless headphones. Features active noise cancellation, 30-hour battery life, and premium comfort cushioning.', 299.99, 349.99, 'WH-1000', 150, '11111111-1111-1111-1111-111111111111', ARRAY['https://images.pexels.com/photos/3384669/pexels-photo-3384669.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/164977/pexels-photo-164977.jpeg?auto=compress&cs=tinysrgb&w=600'], true, 4.8, 124, ARRAY['wireless', 'headphones', 'audio', 'bluetooth']),
  
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Smart Watch Pro', 'smart-watch-pro', 'Track your health and fitness with our advanced smartwatch. Heart rate monitoring, GPS, water resistance, and 7-day battery life.', 399.99, 449.99, 'SW-PRO-001', 85, '11111111-1111-1111-1111-111111111111', ARRAY['https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=600'], true, 4.7, 89, ARRAY['smartwatch', 'fitness', 'health']),
  
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Ultra-Thin Laptop', 'ultra-thin-laptop', 'Powerful performance in a sleek design. 15.6" 4K display, Intel i7 processor, 16GB RAM, 512GB SSD.', 1299.99, 1499.99, 'LAPTOP-U7', 45, '11111111-1111-1111-1111-111111111111', ARRAY['https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=600'], true, 4.9, 67, ARRAY['laptop', 'computer', '4k']),
  
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'Wireless Earbuds Elite', 'wireless-earbuds-elite', 'True wireless earbuds with premium sound quality. Active noise cancellation, wireless charging case, 24-hour total battery.', 179.99, 199.99, 'WE-ELITE', 200, '11111111-1111-1111-1111-111111111111', ARRAY['https://images.pexels.com/photos/3783471/pexels-photo-3783471.jpeg?auto=compress&cs=tinysrgb&w=600'], false, 4.5, 156, ARRAY['earbuds', 'wireless', 'audio']),
  
  -- Fashion
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Classic Leather Jacket', 'classic-leather-jacket', 'Timeless style meets modern craftsmanship. Genuine leather, premium lining, and perfect fit.', 249.99, 299.99, 'JKT-LTHR-01', 60, '22222222-2222-2222-2222-222222222222', ARRAY['https://images.pexels.com/photos/104092/pexels-photo-104092.jpeg?auto=compress&cs=tinysrgb&w=600'], true, 4.6, 45, ARRAY['leather', 'jacket', 'fashion']),
  
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', 'Designer Sunglasses', 'designer-sunglasses', 'UV400 protection with polarized lenses. Lightweight titanium frame, scratch-resistant coating.', 189.99, NULL, 'SUN-DSGN-01', 120, '22222222-2222-2222-2222-222222222222', ARRAY['https://images.pexels.com/photos/701882/pexels-photo-701882.jpeg?auto=compress&cs=tinysrgb&w=600'], false, 4.4, 78, ARRAY['sunglasses', 'accessories', 'fashion']),
  
  -- Home & Living
  ('10101010-1010-1010-1010-101010101010', 'Modern Floor Lamp', 'modern-floor-lamp', 'Contemporary design with adjustable brightness. Energy-efficient LED, minimalist style.', 129.99, 159.99, 'LAMP-FL-01', 80, '33333333-3333-3333-3333-333333333333', ARRAY['https://images.pexels.com/photos/112460/pexels-photo-112460.jpeg?auto=compress&cs=tinysrgb&w=600'], true, 4.5, 34, ARRAY['lamp', 'lighting', 'home', 'decor']),
  
  ('11111110-1111-1110-1110-111111101110', 'Memory Foam Pillow Set', 'memory-foam-pillow-set', 'Premium memory foam pillows for ultimate comfort. Hypoallergenic, machine washable cover.', 79.99, 99.99, 'PIL-MF-SET', 200, '33333333-3333-3333-3333-333333333333', ARRAY['https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=600'], false, 4.7, 203, ARRAY['pillow', 'bedding', 'comfort']),
  
  -- Sports & Outdoors
  ('12121212-1212-1212-1212-121212121212', 'Premium Yoga Mat', 'premium-yoga-mat', 'Eco-friendly natural rubber yoga mat. Non-slip surface, 6mm thickness, carrying strap included.', 59.99, 79.99, 'YM-PREM-01', 300, '44444444-4444-4444-4444-444444444444', ARRAY['https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=600'], true, 4.8, 189, ARRAY['yoga', 'fitness', 'exercise']),
  
  ('13131313-1313-1313-1313-131313131313', 'Carbon Fiber Tennis Racket', 'carbon-fiber-tennis-racket', 'Professional-grade tennis racket with carbon fiber frame. Perfect balance and control.', 289.99, 329.99, 'TRN-CF-PRO', 35, '44444444-4444-4444-4444-444444444444', ARRAY['https://images.pexels.com/photos/209369/pexels-photo-209369.jpeg?auto=compress&cs=tinysrgb&w=600'], false, 4.6, 28, ARRAY['tennis', 'sports', 'racket']),
  
  -- Beauty & Personal Care
  ('14141414-1414-1414-1414-141414141414', 'Luxury Skincare Set', 'luxury-skincare-set', 'Complete skincare routine in one set. Cleanser, toner, serum, and moisturizer. Suitable for all skin types.', 149.99, 189.99, 'SKN-LUX-SET', 90, '55555555-5555-5555-5555-555555555555', ARRAY['https://images.pexels.com/photos/3373716/pexels-photo-3373716.jpeg?auto=compress&cs=tinysrgb&w=600'], true, 4.9, 156, ARRAY['skincare', 'beauty', 'luxury']),
  
  ('15151515-1515-1515-1515-151515151515', 'Professional Hair Dryer', 'professional-hair-dryer', ' salon-quality results at home. Ionic technology, 3 heat settings, concentrator attachment included.', 89.99, 109.99, 'HD-PRO-01', 150, '55555555-5555-5555-5555-555555555555', ARRAY['https://images.pexels.com/photos/3784498/pexels-photo-3784498.jpeg?auto=compress&cs=tinysrgb&w=600'], false, 4.5, 87, ARRAY['hair', 'beauty', 'styling']);