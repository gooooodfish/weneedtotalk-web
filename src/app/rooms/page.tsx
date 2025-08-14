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
        setMessage(`房间创建成功！房间ID: ${result.data.roomId}`);
      } else {
        setMessage(`创建失败: ${result.message}`);
      }
    } catch (error) {
      setMessage('创建房间时发生错误');
      console.error('创建房间失败:', error);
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
        setMessage(`获取到 ${result.data.roomCount} 个房间`);
      } else {
        setMessage(`获取失败: ${result.message}`);
      }
    } catch (error) {
      setMessage('获取房间列表时发生错误');
      console.error('获取房间列表失败:', error);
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
        setMessage(`房间 ${roomId} 验证成功！`);
        // 刷新房间列表
        getRooms();
      } else {
        setMessage(`验证失败: ${result.message}`);
      }
    } catch (error) {
      setMessage('验证房间时发生错误');
      console.error('验证房间失败:', error);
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
        setMessage(`房间 ${roomId} 删除成功！`);
      } else {
        setMessage(`删除失败: ${result.message}`);
      }
    } catch (error) {
      setMessage('删除房间时发生错误');
      console.error('删除房间失败:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            房间管理
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            创建、管理和验证聊天房间
          </p>
        </header>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* 操作按钮 */}
          <Card title="操作">
            <div className="flex flex-wrap gap-4">
              <Button onClick={createRoom} disabled={loading} variant="primary">
                {loading ? '创建中...' : '创建新房间'}
              </Button>
              <Button onClick={getRooms} disabled={loading} variant="outline">
                {loading ? '加载中...' : '获取房间列表'}
              </Button>
            </div>
          </Card>

          {/* 消息显示 */}
          {message && (
            <Card>
              <div
                className={`p-4 rounded-lg ${
                  message.includes('成功')
                    ? 'bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                    : message.includes('失败') || message.includes('错误')
                      ? 'bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                      : 'bg-blue-50 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                }`}
              >
                {message}
              </div>
            </Card>
          )}

          {/* 房间列表 */}
          {rooms.length > 0 && (
            <Card title={`房间列表 (${rooms.length})`}>
              <div className="space-y-4">
                {rooms.map(room => (
                  <div
                    key={room.roomId}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        房间 ID: {room.roomId}
                      </h3>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => validateRoom(room.roomId)}
                          disabled={loading}
                          variant="outline"
                          size="sm"
                        >
                          验证
                        </Button>
                        <Button
                          onClick={() => deleteRoom(room.roomId)}
                          disabled={loading}
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                        >
                          删除
                        </Button>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                      <p>邀请链接: {room.inviteUrl}</p>
                      <p>
                        创建时间: {new Date(room.createdAt).toLocaleString()}
                      </p>
                      <p>
                        最后活跃: {new Date(room.lastActiveAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* 空状态 */}
          {rooms.length === 0 && !loading && (
            <Card>
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                暂无房间，点击&ldquo;创建新房间&rdquo;开始使用
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
