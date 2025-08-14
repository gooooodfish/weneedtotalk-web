import { NextResponse } from 'next/server';
import { roomManager } from '@/lib/rooms';

export async function POST() {
  try {
    // Create new room
    const room = roomManager.createRoom();

    return NextResponse.json({
      success: true,
      data: {
        roomId: room.roomId,
        inviteUrl: room.inviteUrl,
        createdAt: room.createdAt.toISOString(),
        lastActiveAt: room.lastActiveAt.toISOString(),
      },
      message: 'Room created successfully',
    });
  } catch (error) {
    console.error('Failed to create room:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create room',
        message: 'Internal server error',
      },
      { status: 500 }
    );
  }
}

// Optional: Add GET route for debugging, get room statistics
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
      message: 'Room list retrieved successfully',
    });
  } catch (error) {
    console.error('Failed to get room list:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to get room list',
        message: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
