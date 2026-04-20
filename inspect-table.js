require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function inspectTable() {
  console.log('--- Inspecting "students" table columns ---');
  try {
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .limit(1);

    if (error) {
      console.log('❌ Error fetching data:', error.message);
      console.log('Error Code:', error.code);
    } else {
      console.log('✅ Success! Data fetched.');
      if (data.length > 0) {
        console.log('Column Names:', Object.keys(data[0]));
      } else {
        console.log('Table is empty. Cannot determine columns via data.');
        // Try to insert a blank row if possible or check if we can get metadata?
        // PostgREST doesn't easily give metadata via anon key without data.
      }
    }
  } catch (e) {
    console.log('❌ Exception:', e.message);
  }
}

inspectTable();
