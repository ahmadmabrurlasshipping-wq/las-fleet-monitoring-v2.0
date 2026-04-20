export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      activities: {
        Row: {
          action: string;
          created_at: string | null;
          details: string | null;
          entity_id: string | null;
          entity_type: string | null;
          id: string;
          user_id: string | null;
        };
        Insert: {
          action: string;
          created_at?: string | null;
          details?: string | null;
          entity_id?: string | null;
          entity_type?: string | null;
          id?: string;
          user_id?: string | null;
        };
        Update: {
          action?: string;
          created_at?: string | null;
          details?: string | null;
          entity_id?: string | null;
          entity_type?: string | null;
          id?: string;
          user_id?: string | null;
        };
      };
      company_settings: {
        Row: {
          address: string | null;
          company_name: string | null;
          email: string | null;
          fax: string | null;
          id: string;
          logo_url: string | null;
          phone: string | null;
          pic_name: string | null;
          updated_at: string | null;
          website: string | null;
        };
        Insert: {
          address?: string | null;
          company_name?: string | null;
          email?: string | null;
          fax?: string | null;
          id?: string;
          logo_url?: string | null;
          phone?: string | null;
          pic_name?: string | null;
          updated_at?: string | null;
          website?: string | null;
        };
        Update: {
          address?: string | null;
          company_name?: string | null;
          email?: string | null;
          fax?: string | null;
          id?: string;
          logo_url?: string | null;
          phone?: string | null;
          pic_name?: string | null;
          updated_at?: string | null;
          website?: string | null;
        };
      };
      crew: {
        Row: {
          coc_expiry: string | null;
          coc_number: string | null;
          created_at: string | null;
          date_of_birth: string | null;
          emergency_contact: string | null;
          gmdss_expiry: string | null;
          id: string;
          medical_expiry: string | null;
          name: string;
          nationality: string | null;
          passport_no: string | null;
          photo_url: string | null;
          rank: string;
          seaman_book: string | null;
          status: Database['public']['Enums']['crew_status'] | null;
          updated_at: string | null;
          vessel_id: string | null;
        };
        Insert: {
          coc_expiry?: string | null;
          coc_number?: string | null;
          created_at?: string | null;
          date_of_birth?: string | null;
          emergency_contact?: string | null;
          gmdss_expiry?: string | null;
          id?: string;
          medical_expiry?: string | null;
          name: string;
          nationality?: string | null;
          passport_no?: string | null;
          photo_url?: string | null;
          rank: string;
          seaman_book?: string | null;
          status?: Database['public']['Enums']['crew_status'] | null;
          updated_at?: string | null;
          vessel_id?: string | null;
        };
        Update: {
          coc_expiry?: string | null;
          coc_number?: string | null;
          created_at?: string | null;
          date_of_birth?: string | null;
          emergency_contact?: string | null;
          gmdss_expiry?: string | null;
          id?: string;
          medical_expiry?: string | null;
          name?: string;
          nationality?: string | null;
          passport_no?: string | null;
          photo_url?: string | null;
          rank?: string;
          seaman_book?: string | null;
          status?: Database['public']['Enums']['crew_status'] | null;
          updated_at?: string | null;
          vessel_id?: string | null;
        };
      };
      documents: {
        Row: {
          created_at: string | null;
          expiry_date: string | null;
          file_name: string | null;
          file_size: number | null;
          file_url: string | null;
          id: string;
          issue_date: string | null;
          issuer: string | null;
          name: string;
          notes: string | null;
          type: string;
          updated_at: string | null;
          uploaded_by: string | null;
          vessel_id: string | null;
        };
        Insert: {
          created_at?: string | null;
          expiry_date?: string | null;
          file_name?: string | null;
          file_size?: number | null;
          file_url?: string | null;
          id?: string;
          issue_date?: string | null;
          issuer?: string | null;
          name: string;
          notes?: string | null;
          type: string;
          updated_at?: string | null;
          uploaded_by?: string | null;
          vessel_id?: string | null;
        };
        Update: {
          created_at?: string | null;
          expiry_date?: string | null;
          file_name?: string | null;
          file_size?: number | null;
          file_url?: string | null;
          id?: string;
          issue_date?: string | null;
          issuer?: string | null;
          name?: string;
          notes?: string | null;
          type?: string;
          updated_at?: string | null;
          uploaded_by?: string | null;
          vessel_id?: string | null;
        };
      };
      incidents: {
        Row: {
          action_taken: string | null;
          created_at: string | null;
          description: string;
          file_name: string | null;
          file_url: string | null;
          id: string;
          incident_date: string;
          investigator: string | null;
          reported_by: string | null;
          severity: Database['public']['Enums']['incident_severity'] | null;
          status: Database['public']['Enums']['incident_status'] | null;
          type: string;
          updated_at: string | null;
          vessel_id: string | null;
        };
        Insert: {
          action_taken?: string | null;
          created_at?: string | null;
          description: string;
          file_name?: string | null;
          file_url?: string | null;
          id?: string;
          incident_date: string;
          investigator?: string | null;
          reported_by?: string | null;
          severity?: Database['public']['Enums']['incident_severity'] | null;
          status?: Database['public']['Enums']['incident_status'] | null;
          type: string;
          updated_at?: string | null;
          vessel_id?: string | null;
        };
        Update: {
          action_taken?: string | null;
          created_at?: string | null;
          description?: string;
          file_name?: string | null;
          file_url?: string | null;
          id?: string;
          incident_date?: string;
          investigator?: string | null;
          reported_by?: string | null;
          severity?: Database['public']['Enums']['incident_severity'] | null;
          status?: Database['public']['Enums']['incident_status'] | null;
          type?: string;
          updated_at?: string | null;
          vessel_id?: string | null;
        };
      };
      mlc_logs: {
        Row: {
          created_at: string | null;
          crew_id: string | null;
          id: string;
          is_compliant: boolean | null;
          log_date: string;
          notes: string | null;
          rest_hours: number;
          updated_at: string | null;
          vessel_id: string | null;
          work_hours: number;
        };
        Insert: {
          created_at?: string | null;
          crew_id?: string | null;
          id?: string;
          log_date: string;
          notes?: string | null;
          rest_hours: number;
          updated_at?: string | null;
          vessel_id?: string | null;
          work_hours: number;
        };
        Update: {
          created_at?: string | null;
          crew_id?: string | null;
          id?: string;
          log_date?: string;
          notes?: string | null;
          rest_hours?: number;
          updated_at?: string | null;
          vessel_id?: string | null;
          work_hours?: number;
        };
      };
      rotations: {
        Row: {
          created_at: string | null;
          crew_id: string | null;
          id: string;
          notes: string | null;
          port: string | null;
          rank: string;
          sign_off_date: string | null;
          sign_on_date: string | null;
          status: Database['public']['Enums']['rotation_status'] | null;
          updated_at: string | null;
          vessel_id: string | null;
        };
        Insert: {
          created_at?: string | null;
          crew_id?: string | null;
          id?: string;
          notes?: string | null;
          port?: string | null;
          rank: string;
          sign_off_date?: string | null;
          sign_on_date?: string | null;
          status?: Database['public']['Enums']['rotation_status'] | null;
          updated_at?: string | null;
          vessel_id?: string | null;
        };
        Update: {
          created_at?: string | null;
          crew_id?: string | null;
          id?: string;
          notes?: string | null;
          port?: string | null;
          rank?: string;
          sign_off_date?: string | null;
          sign_on_date?: string | null;
          status?: Database['public']['Enums']['rotation_status'] | null;
          updated_at?: string | null;
          vessel_id?: string | null;
        };
      };
      users: {
        Row: {
          avatar_initials: string | null;
          created_at: string | null;
          email: string;
          id: string;
          is_active: boolean | null;
          name: string;
          role: Database['public']['Enums']['user_role'];
          updated_at: string | null;
        };
        Insert: {
          avatar_initials?: string | null;
          created_at?: string | null;
          email: string;
          id: string;
          is_active?: boolean | null;
          name: string;
          role?: Database['public']['Enums']['user_role'];
          updated_at?: string | null;
        };
        Update: {
          avatar_initials?: string | null;
          created_at?: string | null;
          email?: string;
          id?: string;
          is_active?: boolean | null;
          name?: string;
          role?: Database['public']['Enums']['user_role'];
          updated_at?: string | null;
        };
      };
      vessels: {
        Row: {
          breadth: number | null;
          class: string | null;
          created_at: string | null;
          crew_count: number | null;
          depth: number | null;
          draft: number | null;
          dwt: number | null;
          engine: string | null;
          flag: string | null;
          gt: number | null;
          id: string;
          loa: number | null;
          location: string | null;
          name: string;
          notes: string | null;
          port: string | null;
          status: Database['public']['Enums']['vessel_status'] | null;
          type: string;
          updated_at: string | null;
          year_built: number | null;
        };
        Insert: {
          breadth?: number | null;
          class?: string | null;
          created_at?: string | null;
          crew_count?: number | null;
          depth?: number | null;
          draft?: number | null;
          dwt?: number | null;
          engine?: string | null;
          flag?: string | null;
          gt?: number | null;
          id?: string;
          loa?: number | null;
          location?: string | null;
          name: string;
          notes?: string | null;
          port?: string | null;
          status?: Database['public']['Enums']['vessel_status'] | null;
          type?: string;
          updated_at?: string | null;
          year_built?: number | null;
        };
        Update: {
          breadth?: number | null;
          class?: string | null;
          created_at?: string | null;
          crew_count?: number | null;
          depth?: number | null;
          draft?: number | null;
          dwt?: number | null;
          engine?: string | null;
          flag?: string | null;
          gt?: number | null;
          id?: string;
          loa?: number | null;
          location?: string | null;
          name?: string;
          notes?: string | null;
          port?: string | null;
          status?: Database['public']['Enums']['vessel_status'] | null;
          type?: string;
          updated_at?: string | null;
          year_built?: number | null;
        };
      };
      voyages: {
        Row: {
          actual_arrival: string | null;
          actual_departure: string | null;
          cargo_quantity: string | null;
          cargo_type: string | null;
          created_at: string | null;
          distance_nm: number | null;
          eta: string | null;
          etd: string | null;
          fuel_consumption: number | null;
          fuel_unit: string | null;
          id: string;
          notes: string | null;
          port_from: string;
          port_to: string;
          status: Database['public']['Enums']['voyage_status'] | null;
          updated_at: string | null;
          vessel_id: string | null;
          voyage_number: string;
        };
        Insert: {
          actual_arrival?: string | null;
          actual_departure?: string | null;
          cargo_quantity?: string | null;
          cargo_type?: string | null;
          created_at?: string | null;
          distance_nm?: number | null;
          eta?: string | null;
          etd?: string | null;
          fuel_consumption?: number | null;
          fuel_unit?: string | null;
          id?: string;
          notes?: string | null;
          port_from: string;
          port_to: string;
          status?: Database['public']['Enums']['voyage_status'] | null;
          updated_at?: string | null;
          vessel_id?: string | null;
          voyage_number: string;
        };
        Update: {
          actual_arrival?: string | null;
          actual_departure?: string | null;
          cargo_quantity?: string | null;
          cargo_type?: string | null;
          created_at?: string | null;
          distance_nm?: number | null;
          eta?: string | null;
          etd?: string | null;
          fuel_consumption?: number | null;
          fuel_unit?: string | null;
          id?: string;
          notes?: string | null;
          port_from?: string;
          port_to?: string;
          status?: Database['public']['Enums']['voyage_status'] | null;
          updated_at?: string | null;
          vessel_id?: string | null;
          voyage_number?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      crew_status: 'onboard' | 'leave' | 'standby' | 'medical';
      incident_severity: 'low' | 'medium' | 'high' | 'critical';
      incident_status: 'investigation' | 'closed';
      rotation_status: 'leave' | 'planned' | 'enroute' | 'onboard';
      user_role: 'Admin' | 'Crewing Manager' | 'Operator';
      vessel_status: 'operational' | 'docking' | 'building';
      voyage_status: 'active' | 'port' | 'planned' | 'completed';
    };
    CompositeTypes: Record<string, never>;
  };
};
