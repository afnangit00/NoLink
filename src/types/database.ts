export type Profile = {
        id: string;
        username: string;
        display_name: string | null;
        bio: string | null;
        avatar_url: string | null;
        created_at: string;
};

export type ProfileLink = {
        id: string;
        profile_id: string;
        url: string;
        title: string;
        icon: string | null;
        position: number;
        is_active: boolean;
        created_at: string;
};