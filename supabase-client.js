/**
 * Supabase Client Initialization
 * Replace the values below with your specific Supabase Project URL and Anon Key.
 */
// Ensure URL doesn't have trailing slashes
const SUPABASE_URL = 'https://rqxptnggxegoeteergfe.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJxeHB0bmdneGVnb2V0ZWVyZ2ZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEyMzc3MzQsImV4cCI6MjA5NjgxMzczNH0.WfdZpW4ulCLLHlOA3na2RF15uVV9T9_5XtjEPzZVQjY';

// Use the global 'supabase' object from the CDN script
const supabaseInstance = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

window.supabaseClient = supabaseInstance;
