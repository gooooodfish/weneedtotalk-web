// 简单的 API 测试脚本
const BASE_URL = 'http://localhost:3000';

async function testAPI() {
  console.log('🧪 开始测试房间管理 API...\n');

  try {
    // 1. 创建房间
    console.log('1️⃣ 创建新房间...');
    const createResponse = await fetch(`${BASE_URL}/api/rooms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    const createResult = await createResponse.json();
    
    if (createResult.success) {
      console.log('✅ 房间创建成功:', createResult.data.roomId);
      const roomId = createResult.data.roomId;
      
      // 2. 验证房间
      console.log('\n2️⃣ 验证房间...');
      const validateResponse = await fetch(`${BASE_URL}/api/rooms/${roomId}`);
      const validateResult = await validateResponse.json();
      
      if (validateResult.success) {
        console.log('✅ 房间验证成功');
      } else {
        console.log('❌ 房间验证失败:', validateResult.message);
      }
      
      // 3. 获取房间列表
      console.log('\n3️⃣ 获取房间列表...');
      const listResponse = await fetch(`${BASE_URL}/api/rooms`);
      const listResult = await listResponse.json();
      
      if (listResult.success) {
        console.log(`✅ 获取到 ${listResult.data.roomCount} 个房间`);
      } else {
        console.log('❌ 获取房间列表失败:', listResult.message);
      }
      
      // 4. 删除房间
      console.log('\n4️⃣ 删除房间...');
      const deleteResponse = await fetch(`${BASE_URL}/api/rooms/${roomId}`, {
        method: 'DELETE',
      });
      const deleteResult = await deleteResponse.json();
      
      if (deleteResult.success) {
        console.log('✅ 房间删除成功');
      } else {
        console.log('❌ 房间删除失败:', deleteResult.message);
      }
      
    } else {
      console.log('❌ 房间创建失败:', createResult.message);
    }
    
  } catch (error) {
    console.error('❌ 测试过程中发生错误:', error.message);
  }
  
  console.log('\n🏁 测试完成！');
}

// 运行测试
testAPI();
