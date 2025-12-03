import { useState } from 'react';
import { Mic, MicOff, Video, VideoOff, Monitor, PhoneOff, Users, MessageSquare, Hand, Settings, Square, Circle, Type } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function LiveClass() {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'participants' | 'diagram'>('chat');
  const [isHandRaised, setIsHandRaised] = useState(false);

  const participants = [
    { id: '1', name: 'Dr. Tran Minh Khoa', role: 'Instructor', isHandRaised: false, avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100' },
    { id: '2', name: 'Nguyen Van An', role: 'Student', isHandRaised: false, avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100' },
    { id: '3', name: 'Tran Thi Binh', role: 'Student', isHandRaised: true, avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100' },
    { id: '4', name: 'Le Van Cuong', role: 'Student', isHandRaised: false, avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100' },
  ];

  const messages = [
    { id: '1', user: 'Nguyen Van An', message: 'Hello everyone!', timestamp: '10:30 AM' },
    { id: '2', user: 'Dr. Tran Minh Khoa', message: 'Welcome to the session. Let\'s get started.', timestamp: '10:31 AM' },
    { id: '3', user: 'Tran Thi Binh', message: 'Can you share the slides?', timestamp: '10:32 AM' },
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      <div className="bg-gray-800 px-4 py-2 flex items-center justify-between">
        <div className="text-white">
          <h1 className="font-semibold">Complete Business Analysis Masterclass - Live Session</h1>
          <p className="text-sm text-gray-400">42 participants</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="text-white hover:bg-gray-700">
            <Settings size={18} />
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col">
          <div className="flex-1 bg-black flex items-center justify-center relative">
            <div className="text-center text-white">
              <Video size={64} className="mx-auto mb-4 opacity-50" />
              <p className="text-lg">Video Stream Placeholder</p>
              <p className="text-sm opacity-75">Instructor: Dr. Tran Minh Khoa</p>
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-4">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  isMuted ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                {isMuted ? <MicOff className="text-white" size={20} /> : <Mic className="text-white" size={20} />}
              </button>
              <button
                onClick={() => setIsVideoOff(!isVideoOff)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  isVideoOff ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                {isVideoOff ? <VideoOff className="text-white" size={20} /> : <Video className="text-white" size={20} />}
              </button>
              <button className="w-12 h-12 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center">
                <Monitor className="text-white" size={20} />
              </button>
              <button
                onClick={() => setIsHandRaised(!isHandRaised)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  isHandRaised ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                <Hand className="text-white" size={20} />
              </button>
              <button className="w-12 h-12 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center">
                <PhoneOff className="text-white" size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="w-96 bg-white flex flex-col">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex-1 px-4 py-3 text-sm font-medium border-b-2 ${
                activeTab === 'chat'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <MessageSquare size={18} />
                Chat
              </div>
            </button>
            <button
              onClick={() => setActiveTab('participants')}
              className={`flex-1 px-4 py-3 text-sm font-medium border-b-2 ${
                activeTab === 'participants'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Users size={18} />
                People
              </div>
            </button>
            <button
              onClick={() => setActiveTab('diagram')}
              className={`flex-1 px-4 py-3 text-sm font-medium border-b-2 ${
                activeTab === 'diagram'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Monitor size={18} />
                Diagram
              </div>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {activeTab === 'chat' && (
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className="flex gap-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
                      {msg.user.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm text-gray-900">{msg.user}</span>
                        <span className="text-xs text-gray-500">{msg.timestamp}</span>
                      </div>
                      <p className="text-sm text-gray-700">{msg.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'participants' && (
              <div className="space-y-2">
                {participants.map((participant) => (
                  <div key={participant.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
                    <img
                      src={participant.avatar}
                      alt={participant.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-sm text-gray-900">{participant.name}</p>
                      <p className="text-xs text-gray-500">{participant.role}</p>
                    </div>
                    {participant.isHandRaised && (
                      <Hand size={18} className="text-yellow-600" />
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'diagram' && (
              <div className="space-y-4">
                <div className="flex gap-2 mb-4">
                  <button className="p-2 bg-gray-100 rounded hover:bg-gray-200">
                    <Square size={20} className="text-gray-700" />
                  </button>
                  <button className="p-2 bg-gray-100 rounded hover:bg-gray-200">
                    <Circle size={20} className="text-gray-700" />
                  </button>
                  <button className="p-2 bg-gray-100 rounded hover:bg-gray-200">
                    <Type size={20} className="text-gray-700" />
                  </button>
                </div>
                <div className="border-2 border-dashed border-gray-300 rounded-lg aspect-square flex items-center justify-center bg-gray-50">
                  <div className="text-center text-gray-500">
                    <Monitor size={48} className="mx-auto mb-2 text-gray-400" />
                    <p className="text-sm">Collaborative Whiteboard</p>
                    <p className="text-xs mt-1">Draw shapes and diagrams together</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {activeTab === 'chat' && (
            <div className="border-t p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <Button variant="primary">Send</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
