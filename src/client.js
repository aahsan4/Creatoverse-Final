import { createClient } from '@supabase/supabase-js';
const URL = 'https://mbdwaaomahkycdwemzpm.supabase.co';
const API_KEY = 'sb_publishable_bfytVDs1K8XMc7t8iCMNhQ_BPm2eZDr';

export const supabase = createClient(URL, API_KEY);
