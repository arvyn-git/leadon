export interface Profile {
    id: string;
    full_name: string | null;
    company_name: string | null;
    avatar_url: string | null;
    niche: string | null;
    value_prop: string | null;
    created_at: string;
}

export interface Lead {
    id: string;
    user_id: string;
    first_name: string | null;
    last_name: string | null;
    email: string;
    company: string | null;
    title: string | null;
    location: string | null;
    source: string;
    status: string;
    do_not_contact: boolean;
    created_at: string;
}

export interface Campaign {
    id: string;
    user_id: string;
    name: string;
    status: 'draft' | 'active' | 'paused' | 'completed';
    total_leads: number;
    leads_reached: number;
    replies: number;
    sequence: any[];
    created_at: string;
}

export interface Message {
    id: string;
    user_id: string;
    lead_id: string;
    campaign_id: string | null;
    direction: 'inbound' | 'outbound';
    body: string;
    sentiment: string;
    read: boolean;
    created_at: string;
}
