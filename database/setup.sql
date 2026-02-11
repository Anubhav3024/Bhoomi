-- =====================================================
-- BHOOMI TWO-SIDED MARKETPLACE - DATABASE SETUP
-- =====================================================
-- Run this script in Supabase SQL Editor
-- This creates all necessary tables, policies, and storage

-- =====================================================
-- 1. PROFILES TABLE
-- =====================================================
-- Extends auth.users with profile information

create table if not exists profiles (
    id uuid primary key references auth.users (id) on delete cascade,
    name text not null,
    email text not null,
    role text not null check (
        role in ('farmer', 'customer')
    ),
    location text,
    phone text,
    created_at timestamp default now()
);

-- Enable RLS
alter table profiles enable row level security;

-- Policies for profiles
create policy "Users can view own profile" on profiles for
select using (auth.uid () = id);

create policy "Users can update own profile" on profiles for
update using (auth.uid () = id);

-- =====================================================
-- 2. PRODUCTS TABLE (CORE)
-- =====================================================
-- Central table for all products from farmers and customers

create table if not exists products (
    id uuid primary key default gen_random_uuid (),
    user_id uuid references auth.users (id) on delete cascade,
    seller_role text not null check (
        seller_role in ('farmer', 'customer')
    ),
    title text not null,
    description text,
    price numeric not null check (price > 0),
    unit text default 'kg', -- kg, quintal, piece, liter
    quantity numeric not null check (quantity >= 0),
    category text not null check (
        category in (
            'seeds',
            'crops',
            'fertilizers',
            'tools',
            'others'
        )
    ),
    image_url text,
    status text default 'active' check (
        status in ('active', 'sold', 'inactive')
    ),
    created_at timestamp default now(),
    updated_at timestamp default now()
);

-- Indexes for faster queries
create index if not exists products_seller_role_idx on products (seller_role);

create index if not exists products_category_idx on products (category);

create index if not exists products_user_id_idx on products (user_id);

create index if not exists products_status_idx on products (status);

-- Enable RLS
alter table products enable row level security;

-- Policies for products
create policy "Anyone can view active products" on products for
select using (status = 'active');

create policy "Users can insert own products" on products for
insert
with
    check (auth.uid () = user_id);

create policy "Users can update own products" on products for
update using (auth.uid () = user_id);

create policy "Users can delete own products" on products for delete using (auth.uid () = user_id);

-- =====================================================
-- 3. LIKES TABLE
-- =====================================================
-- Track user wishlist/favorites

create table if not exists likes (
    id uuid primary key default gen_random_uuid (),
    user_id uuid references auth.users (id) on delete cascade,
    product_id uuid references products (id) on delete cascade,
    created_at timestamp default now(),
    unique (user_id, product_id)
);

-- Index for faster queries
create index if not exists likes_user_id_idx on likes (user_id);

create index if not exists likes_product_id_idx on likes (product_id);

-- Enable RLS
alter table likes enable row level security;

-- Policies for likes
create policy "Users can view own likes" on likes for
select using (auth.uid () = user_id);

create policy "Users can insert own likes" on likes for
insert
with
    check (auth.uid () = user_id);

create policy "Users can delete own likes" on likes for delete using (auth.uid () = user_id);

-- =====================================================
-- 4. CART TABLE
-- =====================================================
-- Shopping cart items

create table if not exists cart (
    id uuid primary key default gen_random_uuid (),
    user_id uuid references auth.users (id) on delete cascade,
    product_id uuid references products (id) on delete cascade,
    quantity numeric not null default 1 check (quantity > 0),
    created_at timestamp default now(),
    unique (user_id, product_id)
);

-- Index for faster queries
create index if not exists cart_user_id_idx on cart (user_id);

-- Enable RLS
alter table cart enable row level security;

-- Policies for cart
create policy "Users can view own cart" on cart for
select using (auth.uid () = user_id);

create policy "Users can insert to own cart" on cart for
insert
with
    check (auth.uid () = user_id);

create policy "Users can update own cart" on cart for
update using (auth.uid () = user_id);

create policy "Users can delete from own cart" on cart for delete using (auth.uid () = user_id);

-- =====================================================
-- 5. ORDERS TABLE (Future-ready)
-- =====================================================
-- Order management for checkout flow

create table if not exists orders (
    id uuid primary key default gen_random_uuid (),
    buyer_id uuid references auth.users (id) on delete cascade,
    seller_id uuid references auth.users (id) on delete cascade,
    product_id uuid references products (id),
    quantity numeric not null,
    total_price numeric not null,
    status text default 'pending' check (
        status in (
            'pending',
            'confirmed',
            'shipped',
            'delivered',
            'cancelled'
        )
    ),
    delivery_address text,
    created_at timestamp default now(),
    updated_at timestamp default now()
);

-- Index for faster queries
create index if not exists orders_buyer_id_idx on orders (buyer_id);

create index if not exists orders_seller_id_idx on orders (seller_id);

create index if not exists orders_status_idx on orders (status);

-- Enable RLS
alter table orders enable row level security;

-- Policies for orders
create policy "Users can view own orders" on orders for
select using (
        auth.uid () = buyer_id
        or auth.uid () = seller_id
    );

create policy "Buyers can create orders" on orders for
insert
with
    check (auth.uid () = buyer_id);

create policy "Sellers can update order status" on orders for
update using (auth.uid () = seller_id);

-- =====================================================
-- 6. STORAGE BUCKET FOR PRODUCT IMAGES
-- =====================================================
-- Note: Run this in the Supabase Storage section or via SQL

-- Create bucket (if not exists)
insert into
    storage.buckets (id, name, public)
values (
        'product-images',
        'product-images',
        true
    ) on conflict (id) do nothing;

-- Storage policies
create policy "Public Access to product images" on storage.objects for
select using (bucket_id = 'product-images');

create policy "Authenticated users can upload product images" on storage.objects for
insert
with
    check (
        bucket_id = 'product-images'
        and auth.role () = 'authenticated'
    );

create policy "Users can update own product images"
on storage.objects for update
using (
  bucket_id = 'product-images' 
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can delete own product images"
on storage.objects for delete
using (
  bucket_id = 'product-images' 
  and auth.uid()::text = (storage.foldername(name))[1]
);

-- =====================================================
-- 7. HELPER FUNCTIONS (Optional but useful)
-- =====================================================

-- Function to update updated_at timestamp
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Trigger for products table
create trigger update_products_updated_at
before update on products
for each row
execute function update_updated_at_column();

-- Trigger for orders table
create trigger update_orders_updated_at
before update on orders
for each row
execute function update_updated_at_column();

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these to verify everything is set up correctly

-- Check all tables exist
select table_name
from information_schema.tables
where
    table_schema = 'public'
    and table_name in (
        'profiles',
        'products',
        'likes',
        'cart',
        'orders'
    );

-- Check RLS is enabled
select tablename, rowsecurity
from pg_tables
where
    schemaname = 'public'
    and tablename in (
        'profiles',
        'products',
        'likes',
        'cart',
        'orders'
    );

-- Check storage bucket exists
select * from storage.buckets where id = 'product-images';

-- =====================================================
-- DONE!
-- =====================================================
-- All tables, policies, and storage are now set up.
-- Next: Implement Add Product feature in the frontend.