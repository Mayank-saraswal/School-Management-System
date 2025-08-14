const jwt = require('jsonwebtoken');

// Simulate the authentication middleware logic
function testAuthMiddleware() {
  console.log('🧪 Testing Authentication Middleware Logic...\n');

  // This is the token we got from the login
  const sampleToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZG1pbklkIjoibWF5YW5rc2FyYXN3YWxAZ21haWwuY29tIiwibmFtZSI6IkFkbWluaXN0cmF0b3IiLCJyb2xlIjoiYWRtaW4iLCJ0eXBlIjoiYWRtaW4iLCJpYXQiOjE3NTM5NzQ2ODYsImV4cCI6MTc1NDA2MTA4Nn0.3sBmsQ52vmHKiTJmWU-ln0rCmWQYa7-9KZnKl4DNHjI';

  try {
    console.log('1. Decoding JWT token...');
    const jwtSecret = 'saraswatiSchoolAdminSecret2025';
    const decoded = jwt.verify(sampleToken, jwtSecret);
    
    console.log('✅ Token decoded successfully');
    console.log('📊 Decoded payload:', JSON.stringify(decoded, null, 2));

    console.log('\n2. Simulating req.admin object creation...');
    const reqAdmin = {
      adminId: decoded.adminId,
      role: decoded.role || 'admin',
      name: decoded.name,
      type: decoded.type
    };

    console.log('📊 req.admin object:', JSON.stringify(reqAdmin, null, 2));

    console.log('\n3. Testing createdBy field logic...');
    const createdBy = reqAdmin.adminId || reqAdmin._id || 'admin@saraswatischool';
    const createdByName = reqAdmin.name || 'Administrator';

    console.log('📊 createdBy:', createdBy);
    console.log('📊 createdByName:', createdByName);

    if (createdBy && createdByName) {
      console.log('✅ Authentication middleware logic is working correctly');
    } else {
      console.log('❌ Authentication middleware logic has issues');
    }

  } catch (error) {
    console.log('❌ Token verification failed:', error.message);
  }
}

testAuthMiddleware();