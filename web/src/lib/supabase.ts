import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://jwqtfvfdfpvgimoxopvg.supabase.co';
// Khóa publishable là khóa công khai, được phép nằm trong mã nguồn.
// Dữ liệu được bảo vệ bằng Row Level Security trong supabase/schema.sql.
export const SUPABASE_KEY = 'sb_publishable_kHehiKirQuOxLifs98GOsg_8EY9QC3k';
export const TABLE = 'roadmap_progress';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, detectSessionInUrl: true, flowType: 'pkce' },
});
