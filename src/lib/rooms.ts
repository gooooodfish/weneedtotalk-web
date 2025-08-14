import { randomUUID } from 'crypto';

export interface Room {
  roomId: string;
  createdAt: Date;
  lastActiveAt: Date;
  inviteUrl: string;
}

class RoomManager {
  private rooms: Map<string, Room> = new Map();
  private cleanupInterval: NodeJS.Timeout | null = null;
  private readonly EXPIRY_HOURS = 24;

  constructor() {
    this.startCleanup();
  }

  /**
   * Generate short UUID (8 characters)
   */
  private generateShortUUID(): string {
    return randomUUID().replace(/-/g, '').substring(0, 8);
  }

  /**
   * Generate invite URL
   */
  private generateInviteUrl(roomId: string): string {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    return `${baseUrl}/rooms/${roomId}`;
  }

  /**
   * Create new room
   */
  createRoom(): Room {
    const roomId = this.generateShortUUID();
    const now = new Date();

    const room: Room = {
      roomId,
      createdAt: now,
      lastActiveAt: now,
      inviteUrl: this.generateInviteUrl(roomId),
    };

    this.rooms.set(roomId, room);
    return room;
  }

  /**
   * Get room information
   */
  getRoom(roomId: string): Room | null {
    const room = this.rooms.get(roomId);
    if (!room) {
      return null;
    }

    // Check if expired
    const expiryTime = new Date(
      room.lastActiveAt.getTime() + this.EXPIRY_HOURS * 60 * 60 * 1000
    );
    if (new Date() > expiryTime) {
      this.rooms.delete(roomId);
      return null;
    }

    return room;
  }

  /**
   * Refresh room activity time
   */
  refreshRoom(roomId: string): boolean {
    const room = this.rooms.get(roomId);
    if (!room) {
      return false;
    }

    // Check if expired
    const expiryTime = new Date(
      room.lastActiveAt.getTime() + this.EXPIRY_HOURS * 60 * 60 * 1000
    );
    if (new Date() > expiryTime) {
      this.rooms.delete(roomId);
      return false;
    }

    // Update last active time
    room.lastActiveAt = new Date();
    this.rooms.set(roomId, room);
    return true;
  }

  /**
   * Delete room
   */
  deleteRoom(roomId: string): boolean {
    return this.rooms.delete(roomId);
  }

  /**
   * Get all rooms (for debugging)
   */
  getAllRooms(): Room[] {
    return Array.from(this.rooms.values());
  }

  /**
   * Get room count
   */
  getRoomCount(): number {
    return this.rooms.size;
  }

  /**
   * Clean up expired rooms
   */
  private cleanupExpiredRooms(): void {
    const now = new Date();
    const expiredRooms: string[] = [];

    for (const [roomId, room] of this.rooms.entries()) {
      const expiryTime = new Date(
        room.lastActiveAt.getTime() + this.EXPIRY_HOURS * 60 * 60 * 1000
      );
      if (now > expiryTime) {
        expiredRooms.push(roomId);
      }
    }

    expiredRooms.forEach(roomId => {
      this.rooms.delete(roomId);
    });

    if (expiredRooms.length > 0) {
      console.log(`Cleaned up ${expiredRooms.length} expired rooms`);
    }
  }

  /**
   * Start periodic cleanup
   */
  private startCleanup(): void {
    // Clean up expired rooms every hour
    this.cleanupInterval = setInterval(
      () => {
        this.cleanupExpiredRooms();
      },
      60 * 60 * 1000
    ); // 1 hour

    // Clean up timer on app exit
    process.on('SIGINT', () => {
      this.stopCleanup();
    });
    process.on('SIGTERM', () => {
      this.stopCleanup();
    });
  }

  /**
   * Stop cleanup timer
   */
  private stopCleanup(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
      this.cleanupInterval = null;
    }
  }
}

// Create global room manager instance
export const roomManager = new RoomManager();
