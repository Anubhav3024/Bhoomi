# Database Setup Instructions

## Prerequisites

- Supabase project created
- Access to Supabase SQL Editor

## Setup Steps

### 1. Run the SQL Script

1. Open your Supabase project dashboard
2. Navigate to **SQL Editor** (left sidebar)
3. Click **New Query**
4. Copy the entire contents of `setup.sql`
5. Paste into the SQL Editor
6. Click **Run** or press `Ctrl+Enter`

### 2. Verify Tables Created

Run this query to check all tables exist:

```sql
select table_name
from information_schema.tables
where table_schema = 'public'
and table_name in ('profiles', 'products', 'likes', 'cart', 'orders');
```

You should see 5 tables listed.

### 3. Verify RLS is Enabled

```sql
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
and tablename in ('profiles', 'products', 'likes', 'cart', 'orders');
```

All tables should show `rowsecurity = true`.

### 4. Verify Storage Bucket

1. Go to **Storage** in Supabase dashboard
2. Check that `product-images` bucket exists
3. Verify it's set to **Public**

If the bucket wasn't created automatically, create it manually:

- Click **New bucket**
- Name: `product-images`
- Public: **Yes**
- Click **Create bucket**

### 5. Update Environment Variables

Make sure your `.env` file has the correct Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Database Schema Overview

### Tables

1. **profiles** - User profile information (extends auth.users)
2. **products** - All products from farmers and customers
3. **likes** - User wishlist/favorites
4. **cart** - Shopping cart items
5. **orders** - Order history (future-ready)

### Key Concepts

- **seller_role**: Determines who uploaded the product ('farmer' or 'customer')
- **Products uploaded by farmers** → Appear in customer buy section
- **Products uploaded by customers** → Appear in farmer buy section

### Row Level Security (RLS)

All tables have RLS enabled with policies that:

- Allow users to view active products
- Allow users to manage only their own data
- Prevent unauthorized access

## Testing the Database

### Insert Test Profile

```sql
-- After registering a user, insert their profile
insert into profiles (id, name, email, role, location)
values (
  'user-uuid-from-auth',
  'Test Farmer',
  'farmer@test.com',
  'farmer',
  'Punjab'
);
```

### Insert Test Product

```sql
insert into products (user_id, seller_role, title, description, price, unit, quantity, category)
values (
  'user-uuid-from-auth',
  'farmer',
  'Premium Wheat Seeds',
  'High-yield variety',
  500,
  'kg',
  100,
  'seeds'
);
```

### Query Products by Seller Role

```sql
-- Products uploaded by farmers (for customer buy section)
select * from products where seller_role = 'farmer' and status = 'active';

-- Products uploaded by customers (for farmer buy section)
select * from products where seller_role = 'customer' and status = 'active';
```

## Troubleshooting

### Issue: Tables not created

- Check for SQL syntax errors in the output
- Ensure you have proper permissions in Supabase

### Issue: RLS policies blocking queries

- Make sure user is authenticated
- Check that `auth.uid()` matches the user_id in the table

### Issue: Storage bucket not accessible

- Verify bucket is set to Public
- Check storage policies are created

### Issue: Cannot upload images

- Ensure user is authenticated
- Check file size (max 50MB by default)
- Verify file path structure: `product-images/{user_id}/{filename}`

## Next Steps

After database setup is complete:

1. ✅ Test database connection in your app
2. ✅ Implement Add Product feature
3. ✅ Connect Buy sections to database
4. ✅ Implement Like & Cart functionality
