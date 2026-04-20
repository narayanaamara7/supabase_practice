const axios = require('axios');
require('dotenv').config();

const url = process.env.EXPO_PUBLIC_SUPABASE_URL + '/rest/v1/';
const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

async function fetchSchema() {
  try {
    const response = await axios.get(url, {
      headers: {
        'apikey': key,
        'Authorization': `Bearer ${key}`
      }
    });
    const studentsTable = response.data.definitions?.students;
    if (studentsTable) {
      console.log('--- Students Table Schema ---');
      console.log(JSON.stringify(studentsTable.properties, null, 2));
    } else {
      console.log('--- Table "students" NOT found in schema! ---');
      console.log('Available tables:', Object.keys(response.data.definitions || {}));
    }
  } catch (error) {
    if (error.response) {
      console.error('Error fetching schema:', error.response.status, error.response.data);
    } else {
      console.error('Error fetching schema:', error.message);
    }
  }
}

fetchSchema();
