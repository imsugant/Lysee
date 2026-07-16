export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          name: string | null;
          role: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          name?: string | null;
          role?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string | null;
          role?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      addresses: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          phone: string;
          flat: string;
          street: string;
          area: string;
          city: string;
          state: string;
          country: string;
          pin_code: string;
          is_default: boolean;
          gst_number: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          phone: string;
          flat: string;
          street: string;
          area: string;
          city: string;
          state: string;
          country: string;
          pin_code: string;
          is_default?: boolean;
          gst_number?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          phone?: string;
          flat?: string;
          street?: string;
          area?: string;
          city?: string;
          state?: string;
          country?: string;
          pin_code?: string;
          is_default?: boolean;
          gst_number?: string | null;
          created_at?: string;
        };
      };
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          created_at?: string;
        };
      };
      collections: {
        Row: {
          id: string;
          name: string;
          slug: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          created_at?: string;
        };
      };
      brands: {
        Row: {
          id: string;
          name: string;
          slug: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          created_at?: string;
        };
      };
      products: {
        Row: {
          id: string;
          brand_id: string | null;
          category_id: string | null;
          collection_id: string | null;
          title: string;
          description: string | null;
          price: number;
          fabric: string | null;
          gsm: number | null;
          fit: string | null;
          print_type: string | null;
          material: string | null;
          wash_care: string | null;
          country_of_origin: string;
          return_window: number;
          status: string;
          is_new_arrival: boolean;
          is_limited_edition: boolean;
          rating: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          brand_id?: string | null;
          category_id?: string | null;
          collection_id?: string | null;
          title: string;
          description?: string | null;
          price: number;
          fabric?: string | null;
          gsm?: number | null;
          fit?: string | null;
          print_type?: string | null;
          material?: string | null;
          wash_care?: string | null;
          country_of_origin?: string;
          return_window?: number;
          status?: string;
          is_new_arrival?: boolean;
          is_limited_edition?: boolean;
          rating?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          brand_id?: string | null;
          category_id?: string | null;
          collection_id?: string | null;
          title?: string;
          description?: string | null;
          price?: number;
          fabric?: string | null;
          gsm?: number | null;
          fit?: string | null;
          print_type?: string | null;
          material?: string | null;
          wash_care?: string | null;
          country_of_origin?: string;
          return_window?: number;
          status?: string;
          is_new_arrival?: boolean;
          is_limited_edition?: boolean;
          rating?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      product_images: {
        Row: {
          id: string;
          product_id: string;
          url: string;
          position: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          url: string;
          position?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          product_id?: string;
          url?: string;
          position?: number;
          created_at?: string;
        };
      };
      product_variants: {
        Row: {
          id: string;
          product_id: string;
          size: string;
          color: string;
          sku: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          size: string;
          color: string;
          sku: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          product_id?: string;
          size?: string;
          color?: string;
          sku?: string;
          created_at?: string;
        };
      };
      inventory: {
        Row: {
          id: string;
          variant_id: string;
          stock_quantity: number;
          updated_at: string;
        };
        Insert: {
          id?: string;
          variant_id: string;
          stock_quantity?: number;
          updated_at?: string;
        };
        Update: {
          id?: string;
          variant_id?: string;
          stock_quantity?: number;
          updated_at?: string;
        };
      };
      carts: {
        Row: {
          id: string;
          user_id: string | null;
          session_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          session_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          session_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      cart_items: {
        Row: {
          id: string;
          cart_id: string;
          variant_id: string;
          quantity: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          cart_id: string;
          variant_id: string;
          quantity?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          cart_id?: string;
          variant_id?: string;
          quantity?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      orders: {
        Row: {
          id: string;
          order_number: string;
          user_id: string | null;
          address_id: string | null;
          subtotal: number;
          shipping_total: number;
          discount_total: number;
          grand_total: number;
          coupon_id: string | null;
          coupon_code: string | null;
          status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          order_number: string;
          user_id?: string | null;
          address_id?: string | null;
          subtotal: number;
          shipping_total?: number;
          discount_total?: number;
          grand_total: number;
          coupon_id?: string | null;
          coupon_code?: string | null;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          order_number?: string;
          user_id?: string | null;
          address_id?: string | null;
          subtotal?: number;
          shipping_total?: number;
          discount_total?: number;
          grand_total?: number;
          coupon_id?: string | null;
          coupon_code?: string | null;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          variant_id: string;
          quantity: number;
          price: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          variant_id: string;
          quantity: number;
          price: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          order_id?: string;
          variant_id?: string;
          quantity?: number;
          price?: number;
          created_at?: string;
        };
      };
      wishlist: {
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
      audit_logs: {
        Row: {
          id: string;
          action: string;
          actor: string;
          details: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          action: string;
          actor: string;
          details?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          action?: string;
          actor?: string;
          details?: Json | null;
          created_at?: string;
        };
      };
      coupons: {
        Row: {
          id: string;
          code: string;
          title: string;
          description: string | null;
          discount_type: string;
          discount_value: number;
          minimum_order_value: number;
          maximum_discount: number | null;
          expiry_at: string | null;
          usage_limit: number | null;
          per_user_limit: number | null;
          global_limit: number | null;
          usage_count: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          code: string;
          title: string;
          description?: string | null;
          discount_type: string;
          discount_value: number;
          minimum_order_value?: number;
          maximum_discount?: number | null;
          expiry_at?: string | null;
          usage_limit?: number | null;
          per_user_limit?: number | null;
          global_limit?: number | null;
          usage_count?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          code?: string;
          title?: string;
          description?: string | null;
          discount_type?: string;
          discount_value?: number;
          minimum_order_value?: number;
          maximum_discount?: number | null;
          expiry_at?: string | null;
          usage_limit?: number | null;
          per_user_limit?: number | null;
          global_limit?: number | null;
          usage_count?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      coupon_redemptions: {
        Row: {
          id: string;
          coupon_id: string;
          user_id: string;
          order_id: string;
          payment_id: string | null;
          redeemed_at: string;
        };
        Insert: {
          id?: string;
          coupon_id: string;
          user_id: string;
          order_id: string;
          payment_id?: string | null;
          redeemed_at?: string;
        };
        Update: {
          id?: string;
          coupon_id?: string;
          user_id?: string;
          order_id?: string;
          payment_id?: string | null;
          redeemed_at?: string;
        };
      };
      payments: {
        Row: {
          id: string;
          order_id: string;
          user_id: string;
          razorpay_order_id: string | null;
          razorpay_payment_id: string | null;
          razorpay_signature: string | null;
          status: string;
          method: string;
          amount: number;
          currency: string;
          gateway_response: Json | null;
          created_at: string;
          updated_at: string;
          captured_at: string | null;
        };
        Insert: {
          id?: string;
          order_id: string;
          user_id: string;
          razorpay_order_id?: string | null;
          razorpay_payment_id?: string | null;
          razorpay_signature?: string | null;
          status?: string;
          method: string;
          amount: number;
          currency?: string;
          gateway_response?: Json | null;
          created_at?: string;
          updated_at?: string;
          captured_at?: string | null;
        };
        Update: {
          id?: string;
          order_id?: string;
          user_id?: string;
          razorpay_order_id?: string | null;
          razorpay_payment_id?: string | null;
          razorpay_signature?: string | null;
          status?: string;
          method?: string;
          amount?: number;
          currency?: string;
          gateway_response?: Json | null;
          created_at?: string;
          updated_at?: string;
          captured_at?: string | null;
        };
      };
      payment_attempts: {
        Row: {
          id: string;
          payment_id: string;
          attempt_number: number;
          status: string;
          request_payload: Json | null;
          response_payload: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          payment_id: string;
          attempt_number?: number;
          status?: string;
          request_payload?: Json | null;
          response_payload?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          payment_id?: string;
          attempt_number?: number;
          status?: string;
          request_payload?: Json | null;
          response_payload?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      payment_events: {
        Row: {
          id: string;
          payment_id: string | null;
          order_id: string | null;
          event_type: string;
          provider_event_id: string | null;
          payload: Json | null;
          processed_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          payment_id?: string | null;
          order_id?: string | null;
          event_type: string;
          provider_event_id?: string | null;
          payload?: Json | null;
          processed_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          payment_id?: string | null;
          order_id?: string | null;
          event_type?: string;
          provider_event_id?: string | null;
          payload?: Json | null;
          processed_at?: string | null;
          created_at?: string;
        };
      };
    };
  };
}
