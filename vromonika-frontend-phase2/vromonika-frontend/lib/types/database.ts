/**
 * Hand-written types for the tables the Phase 2 (auth + profile) frontend
 * touches. This is intentionally partial — regenerate the full file once
 * the Supabase CLI is linked locally:
 *
 *   supabase gen types typescript --project-id dwuilujltjalnuzbqltm > lib/types/database.ts
 *
 * and re-export the same `Database`, `Tables<...>` helpers so the rest of
 * the app doesn't need to change.
 */

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string;
          display_name: string | null;
          bio: string | null;
          avatar_url: string | null;
          cover_url: string | null;
          home_division_id: string | null;
          home_district_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          username: string;
          display_name?: string | null;
          bio?: string | null;
          avatar_url?: string | null;
          cover_url?: string | null;
          home_division_id?: string | null;
          home_district_id?: string | null;
        };
        Update: {
          username?: string;
          display_name?: string | null;
          bio?: string | null;
          avatar_url?: string | null;
          cover_url?: string | null;
          home_division_id?: string | null;
          home_district_id?: string | null;
        };
      };
      divisions: {
        Row: {
          id: string;
          name_en: string;
          name_bn: string;
          geo_code: string | null;
          created_at: string;
        };
        Insert: never;
        Update: never;
      };
      districts: {
        Row: {
          id: string;
          division_id: string;
          name_en: string;
          name_bn: string;
          geo_code: string | null;
          created_at: string;
        };
        Insert: never;
        Update: never;
      };
    };
  };
}

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Division = Database["public"]["Tables"]["divisions"]["Row"];
export type District = Database["public"]["Tables"]["districts"]["Row"];
