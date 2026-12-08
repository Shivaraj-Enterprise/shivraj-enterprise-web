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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      article_images: {
        Row: {
          aspect_ratio: string
          created_at: string
          id: string
          image_url: string
          prompt: string
          section_key: string
          slug: string
          storage_path: string
          updated_at: string
          url_expires_at: string | null
        }
        ComputedFields: never
        Insert: {
          aspect_ratio?: string
          created_at?: string
          id?: string
          image_url: string
          prompt: string
          section_key: string
          slug: string
          storage_path: string
          updated_at?: string
          url_expires_at?: string | null
        }
        Update: {
          aspect_ratio?: string
          created_at?: string
          id?: string
          image_url?: string
          prompt?: string
          section_key?: string
          slug?: string
          storage_path?: string
          updated_at?: string
          url_expires_at?: string | null
        }
        Relationships: []
      }
      blog_generator_state: {
        Row: {
          id: string
          last_week: string | null
          locked_until: string | null
          paused_reason: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id: string
          last_week?: string | null
          locked_until?: string | null
          paused_reason?: string | null
          updated_at?: string
        }
        Update: {
          id?: string
          last_week?: string | null
          locked_until?: string | null
          paused_reason?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      blog_post_tags: {
        Row: {
          post_id: string
          tag_id: string
        }
        ComputedFields: never
        Insert: {
          post_id: string
          tag_id: string
        }
        Update: {
          post_id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_post_tags_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_post_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "blog_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_posts: {
        Row: {
          author_id: string | null
          content: string
          cover_image_url: string | null
          created_at: string
          excerpt: string | null
          id: string
          learn_questions: string[] | null
          published: boolean
          published_at: string | null
          seo_report: Json | null
          seo_score: number | null
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          content?: string
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          learn_questions?: string[] | null
          published?: boolean
          published_at?: string | null
          seo_report?: Json | null
          seo_score?: number | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          content?: string
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          learn_questions?: string[] | null
          published?: boolean
          published_at?: string | null
          seo_report?: Json | null
          seo_score?: number | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      blog_tags: {
        Row: {
          created_at: string
          id: string
          name: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          slug: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      blog_topic_history: {
        Row: {
          angle: string | null
          chosen: boolean
          created_at: string
          id: string
          keyword: string
          kind: string
          normalized_keyword: string
          post_id: string | null
          reason: string | null
          scope: string
          score: number | null
          sources: NonNullable<Json>
          week: string
        }
        ComputedFields: never
        Insert: {
          angle?: string | null
          chosen?: boolean
          created_at?: string
          id?: string
          keyword: string
          kind?: string
          normalized_keyword: string
          post_id?: string | null
          reason?: string | null
          scope?: string
          score?: number | null
          sources?: NonNullable<Json>
          week: string
        }
        Update: {
          angle?: string | null
          chosen?: boolean
          created_at?: string
          id?: string
          keyword?: string
          kind?: string
          normalized_keyword?: string
          post_id?: string | null
          reason?: string | null
          scope?: string
          score?: number | null
          sources?: NonNullable<Json>
          week?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          created_at: string
          email: string
          email_sent: boolean
          id: string
          inquiry_type: string
          ip_address: string | null
          message: string
          name: string
          phone: string
          user_agent: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          email_sent?: boolean
          id?: string
          inquiry_type: string
          ip_address?: string | null
          message: string
          name: string
          phone: string
          user_agent?: string | null
          whatsapp?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          email_sent?: boolean
          id?: string
          inquiry_type?: string
          ip_address?: string | null
          message?: string
          name?: string
          phone?: string
          user_agent?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      customer_reply_claims: {
        Row: {
          created_at: string
          day: string
          email_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day: string
          email_hash: string
        }
        Update: {
          created_at?: string
          day?: string
          email_hash?: string
        }
        Relationships: []
      }
      google_business_posts: {
        Row: {
          blog_post_id: string | null
          content: string
          created_at: string
          dedupe_key: string
          error_message: string | null
          external_name: string | null
          external_url: string | null
          google_state: string | null
          id: string
          link: string
          location_name: string
          published_at: string | null
          source: string
          status: string
        }
        ComputedFields: never
        Insert: {
          blog_post_id?: string | null
          content: string
          created_at?: string
          dedupe_key: string
          error_message?: string | null
          external_name?: string | null
          external_url?: string | null
          google_state?: string | null
          id?: string
          link: string
          location_name: string
          published_at?: string | null
          source?: string
          status: string
        }
        Update: {
          blog_post_id?: string | null
          content?: string
          created_at?: string
          dedupe_key?: string
          error_message?: string | null
          external_name?: string | null
          external_url?: string | null
          google_state?: string | null
          id?: string
          link?: string
          location_name?: string
          published_at?: string | null
          source?: string
          status?: string
        }
        Relationships: []
      }
      google_business_settings: {
        Row: {
          auto_publish: boolean
          id: string
          location_name: string
          location_title: string
          maps_url: string | null
          review_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auto_publish?: boolean
          id?: string
          location_name: string
          location_title: string
          maps_url?: string | null
          review_url?: string | null
          updated_at?: string
        }
        Update: {
          auto_publish?: boolean
          id?: string
          location_name?: string
          location_title?: string
          maps_url?: string | null
          review_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      growth_reports: {
        Row: {
          created_at: string
          email_sent: boolean
          error_message: string | null
          id: string
          metrics: NonNullable<Json>
          opportunities: NonNullable<Json>
          week: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_sent?: boolean
          error_message?: string | null
          id?: string
          metrics?: NonNullable<Json>
          opportunities?: NonNullable<Json>
          week: string
        }
        Update: {
          created_at?: string
          email_sent?: boolean
          error_message?: string | null
          id?: string
          metrics?: NonNullable<Json>
          opportunities?: NonNullable<Json>
          week?: string
        }
        Relationships: []
      }
      job_applications: {
        Row: {
          created_at: string
          current_location: string | null
          cv_path: string | null
          email: string | null
          email_sent: boolean
          experience_years: string | null
          id: string
          message: string | null
          name: string
          phone: string
          qualification: string | null
          role: string
          skill_level: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_location?: string | null
          cv_path?: string | null
          email?: string | null
          email_sent?: boolean
          experience_years?: string | null
          id?: string
          message?: string | null
          name: string
          phone: string
          qualification?: string | null
          role: string
          skill_level: string
          whatsapp?: string | null
        }
        Update: {
          created_at?: string
          current_location?: string | null
          cv_path?: string | null
          email?: string | null
          email_sent?: boolean
          experience_years?: string | null
          id?: string
          message?: string | null
          name?: string
          phone?: string
          qualification?: string | null
          role?: string
          skill_level?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      knowledge_chunks: {
        Row: {
          chunk_index: number
          content: string
          content_hash: string
          created_at: string
          id: string
          last_ingested_at: string
          source_type: string
          title: string | null
          tokens: number | null
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          chunk_index?: number
          content: string
          content_hash: string
          created_at?: string
          id?: string
          last_ingested_at?: string
          source_type?: string
          title?: string | null
          tokens?: number | null
          updated_at?: string
          url: string
        }
        Update: {
          chunk_index?: number
          content?: string
          content_hash?: string
          created_at?: string
          id?: string
          last_ingested_at?: string
          source_type?: string
          title?: string | null
          tokens?: number | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          company_name: string | null
          contact_person: string | null
          conversation: Json | null
          created_at: string
          duration: string | null
          email: string | null
          handoff: boolean
          handoff_reason: string | null
          id: string
          industry: string | null
          location: string | null
          mobile: string | null
          notes: string | null
          shift_details: string | null
          source: string | null
          start_date: string | null
          worker_type: string | null
          workers_required: string | null
        }
        ComputedFields: never
        Insert: {
          company_name?: string | null
          contact_person?: string | null
          conversation?: Json | null
          created_at?: string
          duration?: string | null
          email?: string | null
          handoff?: boolean
          handoff_reason?: string | null
          id?: string
          industry?: string | null
          location?: string | null
          mobile?: string | null
          notes?: string | null
          shift_details?: string | null
          source?: string | null
          start_date?: string | null
          worker_type?: string | null
          workers_required?: string | null
        }
        Update: {
          company_name?: string | null
          contact_person?: string | null
          conversation?: Json | null
          created_at?: string
          duration?: string | null
          email?: string | null
          handoff?: boolean
          handoff_reason?: string | null
          id?: string
          industry?: string | null
          location?: string | null
          mobile?: string | null
          notes?: string | null
          shift_details?: string | null
          source?: string | null
          start_date?: string | null
          worker_type?: string | null
          workers_required?: string | null
        }
        Relationships: []
      }
      pre_approved_admins: {
        Row: {
          created_at: string
          email: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
        }
        Update: {
          created_at?: string
          email?: string
        }
        Relationships: []
      }
      rate_card_items: {
        Row: {
          created_at: string
          id: string
          rate12: string
          rate8: string
          service: string
          sort_order: number
          unit12: string
          unit8: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          rate12?: string
          rate8?: string
          service: string
          sort_order?: number
          unit12?: string
          unit8?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          rate12?: string
          rate8?: string
          service?: string
          sort_order?: number
          unit12?: string
          unit8?: string
          updated_at?: string
        }
        Relationships: []
      }
      role_audit_log: {
        Row: {
          action: string
          id: string
          performed_at: string
          performed_by: string | null
          role: Database["public"]["Enums"]["app_role"]
          target_user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          id?: string
          performed_at?: string
          performed_by?: string | null
          role: Database["public"]["Enums"]["app_role"]
          target_user_id: string
        }
        Update: {
          action?: string
          id?: string
          performed_at?: string
          performed_by?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          target_user_id?: string
        }
        Relationships: []
      }
      social_posts: {
        Row: {
          article_url: string | null
          blog_post_id: string | null
          content: string
          created_at: string
          error_message: string | null
          external_urn: string | null
          id: string
          platform: string
          published_at: string | null
          source: string
          status: string
        }
        ComputedFields: never
        Insert: {
          article_url?: string | null
          blog_post_id?: string | null
          content: string
          created_at?: string
          error_message?: string | null
          external_urn?: string | null
          id?: string
          platform?: string
          published_at?: string | null
          source?: string
          status?: string
        }
        Update: {
          article_url?: string | null
          blog_post_id?: string | null
          content?: string
          created_at?: string
          error_message?: string | null
          external_urn?: string | null
          id?: string
          platform?: string
          published_at?: string | null
          source?: string
          status?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      weekly_trending_content: {
        Row: {
          active: boolean
          created_at: string
          faqs: NonNullable<Json>
          id: string
          keywords: string[]
          topic: string
          week: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          faqs?: NonNullable<Json>
          id?: string
          keywords?: string[]
          topic: string
          week: string
        }
        Update: {
          active?: boolean
          created_at?: string
          faqs?: NonNullable<Json>
          id?: string
          keywords?: string[]
          topic?: string
          week?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_monthly_report_secret: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      grant_admin_by_email: { Args: { _email: string }; Returns: Json }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      list_admins: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          granted_at: string
          user_id: string
        }[]
      }
      revoke_admin_by_email: { Args: { _email: string }; Returns: Json }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const
