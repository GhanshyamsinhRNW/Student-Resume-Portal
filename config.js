// Paste your values from Supabase → Project Settings → API
// The anon key is safe to be public: the database rules (setup.sql) limit what it can do.
window.SUPABASE_URL = "https://YOUR-PROJECT.supabase.co";
window.SUPABASE_ANON_KEY = "YOUR-ANON-PUBLIC-KEY";
window.db = supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);

// Edit these lists to change the form options
window.OPTIONS = {
  roles: ["Data Analyst", "DA / AI-ML", "ML Engineer", "Data Scientist", "Power BI Developer", "Data Engineer", "BI Analyst", "Python Developer", "SQL Developer", "Other"],
  locations: ["Ahmedabad", "Gandhinagar", "Vadodara", "Surat", "Mumbai", "Pune", "Bengaluru", "Hyderabad", "Delhi NCR", "Chennai", "Remote", "Anywhere in India"],
  types: ["Full-time", "Internship", "Internship + PPO", "Contract"],
  modes: ["On-site", "Hybrid", "Remote"]
};
