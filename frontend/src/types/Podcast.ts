export type Podcast = {
  _id: string;
  id: string;
  user_id: {
    _id: string;
    username: string;
    email: string;
  };
  title: string;
  input_text: string;
  audio_url: string;
  thumbnail_url?: string;
  voice_model: string;
  background_music?: string;
  duration: number;
  category_id: {
    _id: string;
    name: string;
  };
  likes_count: number;
  plays_count: number;
  comments_count: number;
  is_explicit: boolean;
  publish_status: "draft" | "published" | "scheduled";
  published_at?: string;
  createdAt: string;
  updatedAt: string;
  is_liked: boolean;
  created_at:string;
};


export type Category = {
  id:string,
  label:string,
  value: string
};
