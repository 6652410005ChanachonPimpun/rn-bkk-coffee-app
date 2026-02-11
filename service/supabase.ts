//ตั้งค่าการเฃื่อมต่อกับ supabase
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://fsyvgfqxfkfdvnopauwu.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZzeXZnZnF4ZmtmZHZub3BhdXd1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAxODM2MDUsImV4cCI6MjA4NTc1OTYwNX0.tnMW1kEN13KpTXZLKLZnmFamgc0YcwVm0L99eqebxL4";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
