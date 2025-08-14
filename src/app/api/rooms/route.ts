import { NextResponse } from 'next/server';
import { roomManager } from '@/lib/rooms';

export async function POST() {
  try {
    // 创建新房间
    const room = roomManager.createRoom();

    return NextResponse.json({
      success: true,
      data: {
        roomId: room.roomId,
        inviteUrl: room.inviteUrl,
        createdAt: room.createdAt.toISOString(),
        lastActiveAt: room.lastActiveAt.toISOString(),
      },
      message: '房间创建成功',
    });
  } catch (error) {
    console.error('创建房间失败:', error);
    return NextResponse.json(
      {
        success: false,
        error: '创建房间失败',
        message: '服务器内部错误',
      },
      { status: 500 }
    );
  }
}

// 可选：添加 GET 路由用于调试，获取房间统计信息
export async function GET() {
  try {
    const roomCount = roomManager.getRoomCount();
    const allRooms = roomManager.getAllRooms();

    return NextResponse.json({
      success: true,
      data: {
        roomCount,
        rooms: allRooms.map(room => ({
          roomId: room.roomId,
          createdAt: room.createdAt.toISOString(),
          lastActiveAt: room.lastActiveAt.toISOString(),
          inviteUrl: room.inviteUrl,
        })),
      },
      message: '获取房间列表成功',
    });
  } catch (error) {
    console.error('获取房间列表失败:', error);
    return NextResponse.json(
      {
        success: false,
        error: '获取房间列表失败',
        message: '服务器内部错误',
      },
      { status: 500 }
    );
  }
}
