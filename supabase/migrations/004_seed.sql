-- Supabase Migration: 004_seed.sql
-- Seed default categories, collections, and initial mock products for testing.

-- 1. Insert Categories
INSERT INTO public.categories (id, name, slug) VALUES
('c0000000-0000-0000-0000-000000000001', 'T-shirts', 't-shirts'),
('c0000000-0000-0000-0000-000000000002', 'Shorts', 'shorts'),
('c0000000-0000-0000-0000-000000000003', 'Shirts', 'shirts'),
('c0000000-0000-0000-0000-000000000004', 'Jeans', 'jeans')
ON CONFLICT (name) DO NOTHING;

-- 2. Insert Collections
INSERT INTO public.collections (id, name, slug) VALUES
('b0000000-0000-0000-0000-000000000001', 'Oversized', 'oversized'),
('b0000000-0000-0000-0000-000000000002', 'Minimal', 'minimal'),
('b0000000-0000-0000-0000-000000000003', 'Graphic', 'graphic'),
('b0000000-0000-0000-0000-000000000004', 'Anime', 'anime'),
('b0000000-0000-0000-0000-000000000005', 'Streetwear', 'streetwear'),
('b0000000-0000-0000-0000-000000000006', 'Essentials', 'essentials'),
('b0000000-0000-0000-0000-000000000007', 'Customize', 'customize'),
('b0000000-0000-0000-0000-000000000008', 'Limited Drops', 'limited-drops')
ON CONFLICT (name) DO NOTHING;

-- 3. Insert Brands
INSERT INTO public.brands (id, name, slug) VALUES
('d0000000-0000-0000-0000-000000000001', 'LYSEE', 'lysee')
ON CONFLICT (name) DO NOTHING;

-- 4. Insert Products (e.g. Minimalist Tape T-shirt)
INSERT INTO public.products (id, brand_id, category_id, collection_id, title, description, price, fabric, gsm, fit, print_type, material, wash_care, return_window, status, is_new_arrival, is_limited_edition, rating) VALUES
('p0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000002', 'Minimalist Tape T-Shirt', 'Minimal detail tape sleeve casual shirt', 2420, 'French Terry Cotton', 240, 'Oversized', 'High-density Screen Print', '100% Cotton', 'Wash cold, dry flat.', 30, 'published', true, false, 4.5),
('p0000000-0000-0000-0000-000000000002', 'd0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000004', 'b0000000-0000-0000-0000-000000000005', 'Premium Raw Denim Jeans', 'Sturdy selvedge denim tailored fit jeans', 4990, 'Selvedge Denim', 450, 'Regular Straight', 'Raw Indigo Wash', '100% Cotton Selvedge', 'Dry clean recommended, avoid washing often.', 30, 'published', false, true, 4.8)
ON CONFLICT (id) DO NOTHING;

-- 5. Insert Variants
INSERT INTO public.product_variants (id, product_id, size, color, sku) VALUES
('v0000000-0000-0000-0000-000000000011', 'p0000000-0000-0000-0000-000000000001', 'M', 'Black', 'LY-MIN-T-BLK-M'),
('v0000000-0000-0000-0000-000000000012', 'p0000000-0000-0000-0000-000000000001', 'L', 'Black', 'LY-MIN-T-BLK-L'),
('v0000000-0000-0000-0000-000000000021', 'p0000000-0000-0000-0000-000000000002', '32', 'Blue', 'LY-RAW-D-BLU-32'),
('v0000000-0000-0000-0000-000000000022', 'p0000000-0000-0000-0000-000000000002', '34', 'Blue', 'LY-RAW-D-BLU-34')
ON CONFLICT (sku) DO NOTHING;

-- 6. Insert Inventory
INSERT INTO public.inventory (variant_id, stock_quantity) VALUES
('v0000000-0000-0000-0000-000000000011', 50),
('v0000000-0000-0000-0000-000000000012', 45),
('v0000000-0000-0000-0000-000000000021', 20),
('v0000000-0000-0000-0000-000000000022', 15)
ON CONFLICT (variant_id) DO NOTHING;

-- 7. Insert Images
INSERT INTO public.product_images (product_id, url, position) VALUES
('p0000000-0000-0000-0000-000000000001', '/images/pic1.png', 0),
('p0000000-0000-0000-0000-000000000001', '/images/pic2.png', 1),
('p0000000-0000-0000-0000-000000000002', '/images/pic2.png', 0)
ON CONFLICT (id) DO NOTHING;
