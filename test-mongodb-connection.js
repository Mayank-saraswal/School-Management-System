const mongoose = require('mongoose');

// Simple test schema
const TestSchema = new mongoose.Schema({
  title: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const TestModel = mongoose.model('Test', TestSchema);

async function testMongoDB() {
  console.log('🧪 Testing MongoDB Connection...\n');

  try {
    // Connect to MongoDB
    console.log('1. Connecting to MongoDB...');
    await mongoose.connect('mongodb://localhost:27017/excellenceSchool');
    console.log('✅ Connected to MongoDB successfully');

    // Test creating a document
    console.log('\n2. Testing document creation...');
    const testDoc = new TestModel({
      title: 'Test Document'
    });

    await testDoc.save();
    console.log('✅ Document created successfully:', testDoc._id);

    // Test finding the document
    console.log('\n3. Testing document retrieval...');
    const foundDoc = await TestModel.findById(testDoc._id);
    console.log('✅ Document found:', foundDoc.title);

    // Clean up
    console.log('\n4. Cleaning up...');
    await TestModel.findByIdAndDelete(testDoc._id);
    console.log('✅ Test document deleted');

    // Close connection
    await mongoose.connection.close();
    console.log('✅ MongoDB connection closed');

    console.log('\n🎉 MongoDB test completed successfully!');

  } catch (error) {
    console.log('❌ MongoDB test failed:', error.message);
    console.log('❌ Error details:', error);
  }
}

testMongoDB();