require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testInsert() {
  console.log('--- Testing Student Insertion ---');
  const testStudent = {
    first_name: 'Test',
    last_name: 'User',
    email: 'test' + Date.now() + '@example.com',
    course: 'Testing 101'
  };

  try {
    const { data, error, status, statusText } = await supabase
      .from('students')
      .insert([testStudent])
      .select();

    if (error) {
      console.log('❌ Insert Failed');
      console.log('Status:', status);
      console.log('Status Text:', statusText);
      console.log('Error Details:', JSON.stringify(error, null, 2));
    } else {
      console.log('✅ Insert Successful!');
      console.log('Data:', data);
    }
  } catch (e) {
    console.log('❌ Exception:', e.message);
  }
}

testInsert();
