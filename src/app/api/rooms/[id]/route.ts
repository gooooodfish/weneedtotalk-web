import { NextRequest, NextResponse } from 'next/server';
import { roomManager } from '@/lib/rooms';

interface RouteParams {
  params: {
    id: string;
  };
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: roomId } = params;

    if (!roomId) {
      return NextResponse.json(
        {
          success: false,
          error: '房间ID不能为空',
          message: '请提供有效的房间ID',
        },
        { status: 400 }
      );
    }

    // 尝试刷新房间活跃时间
    const isRefreshed = roomManager.refreshRoom(roomId);

    if (!isRefreshed) {
      return NextResponse.json(
        {
          success: false,
          error: '房间不存在或已过期',
          message: '房间不存在或已过期，请创建新房间',
        },
        { status: 404 }
      );
    }

    // 获取房间信息
    const room = roomManager.getRoom(roomId);

    if (!room) {
      return NextResponse.json(
        {
          success: false,
          error: '房间不存在',
          message: '房间不存在',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        roomId: room.roomId,
        inviteUrl: room.inviteUrl,
        createdAt: room.createdAt.toISOString(),
        lastActiveAt: room.lastActiveAt.toISOString(),
        isValid: true,
      },
      message: '房间验证成功',
    });
  } catch (error) {
    console.error('验证房间失败:', error);
    return NextResponse.json(
      {
        success: false,
        error: '验证房间失败',
        message: '服务器内部错误',
      },
      { status: 500 }
    );
  }
}

// 可选：添加 DELETE 路由用于删除房间
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: roomId } = params;

    if (!roomId) {
      return NextResponse.json(
        {
          success: false,
          error: '房间ID不能为空',
          message: '请提供有效的房间ID',
        },
        { status: 400 }
      );
    }

    const isDeleted = roomManager.deleteRoom(roomId);

    if (!isDeleted) {
      return NextResponse.json(
        {
          success: false,
          error: '房间不存在',
          message: '房间不存在',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: '房间删除成功',
    });
  } catch (error) {
    console.error('删除房间失败:', error);
    return NextResponse.json(
      {
        success: false,
        error: '删除房间失败',
        message: '服务器内部错误',
      },
      { status: 500 }
    );
  }
}
