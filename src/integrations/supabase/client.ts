
// @ts-nocheck
import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const supabaseUrl = 'https://dynelmjgdqjzwtrpxttx.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR5bmVsbWpnZHFqend0cnB4dHR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk3MzA4NzksImV4cCI6MjA2NTMwNjg3OX0.mz1q_H9ti9hAXOk2lOAY4vqgzxbPu-Pjf0V7hCpZzL4';

export const supabase = createClient<Database>(supabaseUrl, supabaseKey);
