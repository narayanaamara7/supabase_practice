require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkConnection() {
  console.log('--- Supabase Connection Test ---');
  console.log('URL:', supabaseUrl);
  
  try {
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .limit(1);

    if (error) {
      if (error.code === 'PGRST116' || error.message.includes('relation "students" does not exist')) {
        console.log('❌ Error: The "students" table has not been created yet.');
        console.log('👉 Please run the SQL in supabase_schema.sql in your Supabase Dashboard.');
      } else {
        console.log('❌ Supabase Error:', error.message);
      }
    } else {
      console.log('✅ Connection Successful!');
      console.log('✅ "students" table found.');
      console.log('Data found:', data);
    }
  } catch (e) {
    console.log('❌ Unexpected Error:', e.message);
  }
}

checkConnection();
