export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      pos_invoices: {
        Row: {
          address: string
          area: string | null
          created_at: string
          dispatched_at: string | null
          id: string
          lines: NonNullable<Json>
          order_no: number
          order_type: string
          phone: string
          rider: string | null
          status: string | null
          table_no: string
        }
        ComputedFields: never
        Insert: {
          address?: string
          area?: string | null
          created_at?: string
          dispatched_at?: string | null
          id?: string
          lines?: NonNullable<Json>
          order_no: number
          order_type?: string
          phone?: string
          rider?: string | null
          status?: string | null
          table_no?: string
        }
        Update: {
          address?: string
          area?: string | null
          created_at?: string
          dispatched_at?: string | null
          id?: string
          lines?: NonNullable<Json>
          order_no?: number
          order_type?: string
          phone?: string
          rider?: string | null
          status?: string | null
          table_no?: string
        }
        Relationships: []
      }
      pos_security: {
        Row: {
          failed_attempts: number
          id: number
          locked_until: string | null
          pin_hash: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          failed_attempts?: number
          id?: number
          locked_until?: string | null
          pin_hash: string
          updated_at?: string
        }
        Update: {
          failed_attempts?: number
          id?: number
          locked_until?: string | null
          pin_hash?: string
          updated_at?: string
        }
        Relationships: []
      }
      pos_settings: {
        Row: {
          areas: NonNullable<Json>
          id: number
          menu_overrides: NonNullable<Json>
          restaurant: NonNullable<Json>
          riders: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          areas?: NonNullable<Json>
          id?: number
          menu_overrides?: NonNullable<Json>
          restaurant?: NonNullable<Json>
          riders?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          areas?: NonNullable<Json>
          id?: number
          menu_overrides?: NonNullable<Json>
          restaurant?: NonNullable<Json>
          riders?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      public_events: {
        Row: {
          amount: number
          created_at: string
          id: string
          kind: string
          label: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          id?: string
          kind: string
          label?: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          kind?: string
          label?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          comment: string
          created_at: string
          hidden: boolean
          id: string
          invoice_no: string
          name: string
          phone: string
          rating: number
          reply: string
          service: string
          starred: boolean
        }
        ComputedFields: never
        Insert: {
          comment: string
          created_at?: string
          hidden?: boolean
          id?: string
          invoice_no?: string
          name: string
          phone: string
          rating: number
          reply?: string
          service?: string
          starred?: boolean
        }
        Update: {
          comment?: string
          created_at?: string
          hidden?: boolean
          id?: string
          invoice_no?: string
          name?: string
          phone?: string
          rating?: number
          reply?: string
          service?: string
          starred?: boolean
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      public_menu_overrides: { Args: Record<PropertyKey, never>; Returns: Json }
      public_reviews: {
        Args: Record<PropertyKey, never>
        Returns: {
          comment: string
          created_at: string
          id: string
          name: string
          rating: number
          reply: string
          service: string
          starred: boolean
          verified: boolean
        }[]
      }
      reset_all_data: { Args: Record<PropertyKey, never>; Returns: undefined }
      track_order: {
        Args: { _order_no: number }
        Returns: {
          created_at: string
          dispatched_at: string
          order_no: number
          order_type: string
          rider: string
          status: string
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "staff"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "staff"],
    },
  },
} as const
