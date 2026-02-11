// Database Types for Bhoomi Two-Sided Marketplace
// Auto-generated from Supabase schema

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          name: string;
          email: string;
          role: "farmer" | "customer";
          location: string | null;
          phone: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          email: string;
          role: "farmer" | "customer";
          location?: string | null;
          phone?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          role?: "farmer" | "customer";
          location?: string | null;
          phone?: string | null;
          created_at?: string;
        };
      };
      products: {
        Row: {
          id: string;
          user_id: string;
          seller_role: "farmer" | "customer";
          title: string;
          description: string | null;
          price: number;
          unit: string;
          quantity: number;
          category: "seeds" | "crops" | "fertilizers" | "tools" | "others";
          image_url: string | null;
          status: "active" | "sold" | "inactive";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          seller_role: "farmer" | "customer";
          title: string;
          description?: string | null;
          price: number;
          unit?: string;
          quantity: number;
          category: "seeds" | "crops" | "fertilizers" | "tools" | "others";
          image_url?: string | null;
          status?: "active" | "sold" | "inactive";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          seller_role?: "farmer" | "customer";
          title?: string;
          description?: string | null;
          price?: number;
          unit?: string;
          quantity?: number;
          category?: "seeds" | "crops" | "fertilizers" | "tools" | "others";
          image_url?: string | null;
          status?: "active" | "sold" | "inactive";
          created_at?: string;
          updated_at?: string;
        };
      };
      likes: {
        Row: {
          id: string;
          user_id: string;
          product_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          product_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          product_id?: string;
          created_at?: string;
        };
      };
      cart: {
        Row: {
          id: string;
          user_id: string;
          product_id: string;
          quantity: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          product_id: string;
          quantity?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          product_id?: string;
          quantity?: number;
          created_at?: string;
        };
      };
      orders: {
        Row: {
          id: string;
          buyer_id: string;
          seller_id: string;
          product_id: string | null;
          quantity: number;
          total_price: number;
          status:
            | "pending"
            | "confirmed"
            | "shipped"
            | "delivered"
            | "cancelled";
          delivery_address: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          buyer_id: string;
          seller_id: string;
          product_id?: string | null;
          quantity: number;
          total_price: number;
          status?:
            | "pending"
            | "confirmed"
            | "shipped"
            | "delivered"
            | "cancelled";
          delivery_address?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          buyer_id?: string;
          seller_id?: string;
          product_id?: string | null;
          quantity?: number;
          total_price?: number;
          status?:
            | "pending"
            | "confirmed"
            | "shipped"
            | "delivered"
            | "cancelled";
          delivery_address?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}

// Helper types for easier usage
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Product = Database["public"]["Tables"]["products"]["Row"];
export type Like = Database["public"]["Tables"]["likes"]["Row"];
export type CartItem = Database["public"]["Tables"]["cart"]["Row"];
export type Order = Database["public"]["Tables"]["orders"]["Row"];

export type ProductInsert = Database["public"]["Tables"]["products"]["Insert"];
export type ProductUpdate = Database["public"]["Tables"]["products"]["Update"];

export type UserRole = "farmer" | "customer";
export type ProductCategory =
  | "seeds"
  | "crops"
  | "fertilizers"
  | "tools"
  | "others";
export type ProductStatus = "active" | "sold" | "inactive";
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

// Extended Product type with seller info (for joins)
export type ProductWithSeller = Product & {
  profiles?: Profile;
};

// Cart item with product details (for joins)
export type CartItemWithProduct = CartItem & {
  products?: Product;
};
