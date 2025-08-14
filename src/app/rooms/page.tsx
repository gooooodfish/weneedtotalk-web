'use client';

import { useState } from 'react';
import Button from '@/components/Button';
import Card from '@/components/Card';

interface Room {
  roomId: string;
  inviteUrl: string;
  createdAt: string;
  lastActiveAt: string;
}

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const createRoom = async () => {
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/rooms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();

      if (result.success) {
        setRooms(prev => [result.data, ...prev]);
        setMessage(`Room created successfully! Room ID: ${result.data.roomId}`);
      } else {
        setMessage(`Creation failed: ${result.message}`);
      }
    } catch (error) {
      setMessage('Error occurred while creating room');
      console.error('Failed to create room:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRooms = async () => {
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/rooms');
      const result = await response.json();

      if (result.success) {
        setRooms(result.data.rooms);
        setMessage(`Found ${result.data.roomCount} rooms`);
      } else {
        setMessage(`Failed to get rooms: ${result.message}`);
      }
    } catch (error) {
      setMessage('Error occurred while getting room list');
      console.error('Failed to get room list:', error);
    } finally {
      setLoading(false);
    }
  };

  const validateRoom = async (roomId: string) => {
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(`/api/rooms/${roomId}`);
      const result = await response.json();

      if (result.success) {
        setMessage(`Room ${roomId} validated successfully!`);
        // Refresh room list
        getRooms();
      } else {
        setMessage(`Validation failed: ${result.message}`);
      }
    } catch (error) {
      setMessage('Error occurred while validating room');
      console.error('Failed to validate room:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteRoom = async (roomId: string) => {
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(`/api/rooms/${roomId}`, {
        method: 'DELETE',
      });
      const result = await response.json();

      if (result.success) {
        setRooms(prev => prev.filter(room => room.roomId !== roomId));
        setMessage(`Room ${roomId} deleted successfully!`);
      } else {
        setMessage(`Deletion failed: ${result.message}`);
      }
    } catch (error) {
      setMessage('Error occurred while deleting room');
      console.error('Failed to delete room:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Room Management
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Create, manage and validate chat rooms
          </p>
        </header>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* Action buttons */}
          <Card title="Actions">
            <div className="flex flex-wrap gap-4">
              <Button onClick={createRoom} disabled={loading} variant="primary">
                {loading ? 'Creating...' : 'Create New Room'}
              </Button>
              <Button onClick={getRooms} disabled={loading} variant="outline">
                {loading ? 'Loading...' : 'Get Room List'}
              </Button>
            </div>
          </Card>

          {/* Message display */}
          {message && (
            <Card>
              <div
                className={`p-4 rounded-lg ${
                  message.includes('successfully')
                    ? 'bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                    : message.includes('failed') || message.includes('Error')
                      ? 'bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                      : 'bg-blue-50 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                }`}
              >
                {message}
              </div>
            </Card>
          )}

          {/* Room list */}
          {rooms.length > 0 && (
            <Card title={`Room List (${rooms.length})`}>
              <div className="space-y-4">
                {rooms.map(room => (
                  <div
                    key={room.roomId}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        Room ID: {room.roomId}
                      </h3>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => validateRoom(room.roomId)}
                          disabled={loading}
                          variant="outline"
                          size="sm"
                        >
                          Validate
                        </Button>
                        <Button
                          onClick={() => deleteRoom(room.roomId)}
                          disabled={loading}
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                      <p>Invite URL: {room.inviteUrl}</p>
                      <p>
                        Created: {new Date(room.createdAt).toLocaleString()}
                      </p>
                      <p>
                        Last Active:{' '}
                        {new Date(room.lastActiveAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Empty state */}
          {rooms.length === 0 && !loading && (
            <Card>
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                No rooms yet, click &ldquo;Create New Room&rdquo; to get started
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
