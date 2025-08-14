// Simple API test script
const BASE_URL = 'http://localhost:3000';

async function testAPI() {
  console.log('🧪 Starting room management API test...\n');

  try {
    // 1. Create room
    console.log('1️⃣ Creating new room...');
    const createResponse = await fetch(`${BASE_URL}/api/rooms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    const createResult = await createResponse.json();

    if (createResult.success) {
      console.log('✅ Room created successfully:', createResult.data.roomId);
      const roomId = createResult.data.roomId;

      // 2. Validate room
      console.log('\n2️⃣ Validating room...');
      const validateResponse = await fetch(`${BASE_URL}/api/rooms/${roomId}`);
      const validateResult = await validateResponse.json();

      if (validateResult.success) {
        console.log('✅ Room validated successfully');
      } else {
        console.log('❌ Room validation failed:', validateResult.message);
      }

      // 3. Get room list
      console.log('\n3️⃣ Getting room list...');
      const listResponse = await fetch(`${BASE_URL}/api/rooms`);
      const listResult = await listResponse.json();

      if (listResult.success) {
        console.log(`✅ Found ${listResult.data.roomCount} rooms`);
      } else {
        console.log('❌ Failed to get room list:', listResult.message);
      }

      // 4. Delete room
      console.log('\n4️⃣ Deleting room...');
      const deleteResponse = await fetch(`${BASE_URL}/api/rooms/${roomId}`, {
        method: 'DELETE',
      });
      const deleteResult = await deleteResponse.json();

      if (deleteResult.success) {
        console.log('✅ Room deleted successfully');
      } else {
        console.log('❌ Room deletion failed:', deleteResult.message);
      }
    } else {
      console.log('❌ Room creation failed:', createResult.message);
    }
  } catch (error) {
    console.error('❌ Error occurred during test:', error.message);
  }

  console.log('\n🏁 Test completed!');
}

// Run test
testAPI();
