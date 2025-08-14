const fetch = require('node-fetch');

const BASE_URL = 'http://localhost:5000';

async function testAnnouncementWithoutAuth() {
  console.log('🧪 Testing Announcement Creation WITHOUT Authentication...\n');

  const announcementData = {
    title: 'Test Announcement No Auth',
    description: 'This is a test announcement without authentication',
    year: 2025,
    medium: 'English',
    visibility: 'public'
  };

  console.log('📝 Announcement data:', JSON.stringify(announcementData, null, 2));

  try {
    const createResponse = await fetch(`${BASE_URL}/api/announcements/test-create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(announcementData)
    });

    console.log('📊 Response status:', createResponse.status);
    
    const responseText = await createResponse.text();
    console.log('📊 Response body:', responseText);

    if (createResponse.ok) {
      console.log('✅ Announcement created successfully without auth!');
    } else {
      console.log('❌ Announcement creation failed even without auth');
    }

  } catch (error) {
    console.log('❌ Error:', error.message);
  }
}

testAnnouncementWithoutAuth();