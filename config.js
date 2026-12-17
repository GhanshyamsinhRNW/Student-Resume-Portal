// Paste your values from Supabase → Project Settings → API
// The anon key is safe to be public: the database rules (setup.sql) limit what it can do.
window.SUPABASE_URL = "https://gwkwiqhpwcfemyldcpmk.supabase.co";
window.SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd3a3dpcWhwd2NmZW15bGRjcG1rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0ODIyNTcsImV4cCI6MjExMzA1ODI1N30.c4-n9fIPdG74zBePicx-XY-TDrAXEw4EJCH63xl35RM";
window.db = supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);

// Edit these lists to change the form options
window.OPTIONS = {
  roles: ["Data Analyst", "DA / AI-ML", "ML Engineer", "Data Scientist", "Power BI Developer", "Data Engineer", "BI Analyst", "Python Developer", "SQL Developer", "Other"],
  locations: ["Ahmedabad", "Gandhinagar", "Vadodara", "Surat", "Mumbai", "Pune", "Bengaluru", "Hyderabad", "Delhi NCR", "Chennai", "Remote", "Anywhere in India"],
  types: ["Full-time", "Internship", "Internship + PPO", "Contract"],
  modes: ["On-site", "Hybrid", "Remote"]
};
