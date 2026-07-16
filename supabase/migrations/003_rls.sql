-- Supabase Migration: 003_rls.sql
-- Enforce Row Level Security (RLS) policies for all e-commerce tables.

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Helper function to check if the current user is an administrator
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN SECURITY DEFINER AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql;

-- 1. Profiles Policies
CREATE POLICY "Users can read own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Enable insert for authenticated users" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id OR public.is_admin());

-- 2. Addresses Policies
CREATE POLICY "Users can manage own addresses" ON public.addresses
    FOR ALL USING (auth.uid() = user_id OR public.is_admin());

-- 3. Read-only for public, admin for writes
CREATE POLICY "Categories read access" ON public.categories
    FOR SELECT USING (TRUE);
CREATE POLICY "Categories admin access" ON public.categories
    FOR ALL USING (public.is_admin());

CREATE POLICY "Collections read access" ON public.collections
    FOR SELECT USING (TRUE);
CREATE POLICY "Collections admin access" ON public.collections
    FOR ALL USING (public.is_admin());

CREATE POLICY "Brands read access" ON public.brands
    FOR SELECT USING (TRUE);
CREATE POLICY "Brands admin access" ON public.brands
    FOR ALL USING (public.is_admin());

-- 4. Products, images, variants, inventory
CREATE POLICY "Products read access for published" ON public.products
    FOR SELECT USING (status = 'published' OR public.is_admin());
CREATE POLICY "Products admin access" ON public.products
    FOR ALL USING (public.is_admin());

CREATE POLICY "Images read access" ON public.product_images
    FOR SELECT USING (TRUE);
CREATE POLICY "Images admin access" ON public.product_images
    FOR ALL USING (public.is_admin());

CREATE POLICY "Variants read access" ON public.product_variants
    FOR SELECT USING (TRUE);
CREATE POLICY "Variants admin access" ON public.product_variants
    FOR ALL USING (public.is_admin());

CREATE POLICY "Inventory read access" ON public.inventory
    FOR SELECT USING (TRUE);
CREATE POLICY "Inventory admin access" ON public.inventory
    FOR ALL USING (public.is_admin());

-- 5. Carts and Cart Items
CREATE POLICY "Users can manage own cart" ON public.carts
    FOR ALL USING (auth.uid() = user_id OR session_id IS NOT NULL OR public.is_admin());

CREATE POLICY "Users can manage own cart items" ON public.cart_items
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.carts 
            WHERE id = cart_id AND (user_id = auth.uid() OR session_id IS NOT NULL)
        ) OR public.is_admin()
    );

-- 6. Orders and Order Items
CREATE POLICY "Users can read own orders" ON public.orders
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Users can insert own orders" ON public.orders
    FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can read own order items" ON public.order_items
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.orders 
            WHERE id = order_id AND (user_id = auth.uid() OR user_id IS NULL)
        ) OR public.is_admin()
    );

-- 7. Wishlist Policies
CREATE POLICY "Users can manage own wishlist" ON public.wishlist
    FOR ALL USING (auth.uid() = user_id OR public.is_admin());

-- 8. Audit Logs Policies (Admin Only)
CREATE POLICY "Admin can read audit logs" ON public.audit_logs
    FOR SELECT USING (public.is_admin());

CREATE POLICY "System can write audit logs" ON public.audit_logs
    FOR INSERT WITH CHECK (TRUE);
