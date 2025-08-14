import { NextRequest, NextResponse } from 'next/server';
import { roomManager } from '@/lib/rooms';

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: roomId } = await params;

    if (!roomId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Room ID cannot be empty',
          message: 'Please provide a valid room ID',
        },
        { status: 400 }
      );
    }

    // Try to refresh room activity time
    const isRefreshed = roomManager.refreshRoom(roomId);

    if (!isRefreshed) {
      return NextResponse.json(
        {
          success: false,
          error: 'Room does not exist or has expired',
          message:
            'Room does not exist or has expired, please create a new room',
        },
        { status: 404 }
      );
    }

    // Get room information
    const room = roomManager.getRoom(roomId);

    if (!room) {
      return NextResponse.json(
        {
          success: false,
          error: 'Room does not exist',
          message: 'Room does not exist',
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
      message: 'Room validated successfully',
    });
  } catch (error) {
    console.error('Failed to validate room:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to validate room',
        message: 'Internal server error',
      },
      { status: 500 }
    );
  }
}

// Optional: Add DELETE route for deleting rooms
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: roomId } = await params;

    if (!roomId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Room ID cannot be empty',
          message: 'Please provide a valid room ID',
        },
        { status: 400 }
      );
    }

    const isDeleted = roomManager.deleteRoom(roomId);

    if (!isDeleted) {
      return NextResponse.json(
        {
          success: false,
          error: 'Room does not exist',
          message: 'Room does not exist',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Room deleted successfully',
    });
  } catch (error) {
    console.error('Failed to delete room:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete room',
        message: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
