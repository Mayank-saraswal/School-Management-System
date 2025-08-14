const fetch = require('node-fetch');

const BASE_URL = 'http://localhost:5000';

async function testAnnouncementCreation() {
  console.log('🧪 Testing Announcement Creation...\n');

  // Step 1: Login to get token
  console.log('1. Logging in as admin...');
  try {
    const loginResponse = await fetch(`${BASE_URL}/api/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        adminId: 'mayanksaraswal@gmail.com',
        password: 'HelloAdmin'
      })
    });

    const loginData = await loginResponse.json();
    console.log('🔍 Login response:', JSON.stringify(loginData, null, 2));
    
    if (!loginData.data || !loginData.data.token) {
      console.log('❌ Login failed - no token received');
      return;
    }

    const token = loginData.data.token;
    console.log('✅ Login successful, token received');

    // Step 2: Create announcement
    console.log('\n2. Creating announcement...');
    const announcementData = {
      title: 'Test Announcement',
      description: 'This is a test announcement to verify functionality',
      year: 2025,
      medium: 'English',
      visibility: 'public'
    };

    console.log('📝 Announcement data:', JSON.stringify(announcementData, null, 2));
    console.log('🔑 Using token:', token.substring(0, 50) + '...');

    const createResponse = await fetch(`${BASE_URL}/api/announcements/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(announcementData)
    });

    console.log('📊 Response status:', createResponse.status);
    console.log('📊 Response headers:', Object.fromEntries(createResponse.headers.entries()));

    const responseText = await createResponse.text();
    console.log('📊 Response body:', responseText);

    if (createResponse.ok) {
      console.log('✅ Announcement created successfully!');
    } else {
      console.log('❌ Announcement creation failed');
    }

  } catch (error) {
    console.log('❌ Error:', error.message);
  }
}

testAnnouncementCreation();