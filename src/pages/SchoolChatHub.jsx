import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../context/ChatContext';
import { useAuth } from '../context/AuthContext';
import { 
  MessageSquare, 
  Hash, 
  Send, 
  Bot, 
  Bell, 
  FolderOpen, 
  Mic, 
  Search, 
  Sparkles, 
  Paperclip, 
  Smile, 
  Pin,
  TrendingUp,
  Volume2,
  Trash2,
  Download,
  AlertTriangle,
  Info,
  Clock,
  ArrowLeft,
  Users,
  Grid
} from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const SchoolChatHub = () => {
  const { user } = useAuth();
  const {
    users,
    directMessages,
    studyRooms,
    announcements,
    sharedFiles,
    aiChat,
    aiSuggestions,
    sendDirectMessage,
    sendRoomMessage,
    uploadSharedFile,
    addAnnouncement,
    askAIAssistant,
    reactToMessage,
    deleteMessage,
    editMessage,
    clearChatHistory
  } = useChat();

  // Active Hub Tabs: 'dm' (direct message), 'channel' (study room), 'ai' (AI chatbot), 'announcements' (bulletin), 'files' (resources)
  const [activeTab, setActiveTab] = useState('dm');
  
  // Selected Items
  const [selectedUserId, setSelectedUserId] = useState('u_teacher'); // Default to Prof. Miller DM
  const [selectedRoomId, setSelectedRoomId] = useState('ch_math'); // Default to Math Room
  
  // Input fields
  const [inputText, setInputText] = useState('');
  const [aiInputText, setAiInputText] = useState('');
  const [announcementTitle, setAnnouncementTitle] = useState('');
  const [announcementContent, setAnnouncementContent] = useState('');
  const [announcementPriority, setAnnouncementPriority] = useState('medium');
  const [chatSearchTerm, setChatSearchTerm] = useState('');

  // Voice recording mock uploader state
  const [isRecording, setIsRecording] = useState(false);

  // File uploading mock state
  const [isUploading, setIsUploading] = useState(false);

  // Editing state
  const [editingMessageId, setEditingMessageId] = useState(null);
  const [editingText, setEditingText] = useState('');

  // Mobile navigation channels drawer
  const [isMobileChannelsOpen, setIsMobileChannelsOpen] = useState(false);

  // Auto-scroll to bottom of chat
  const chatEndRef = useRef(null);
  const aiChatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [directMessages, studyRooms, selectedUserId, selectedRoomId, activeTab]);

  useEffect(() => {
    aiChatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiChat, activeTab]);

  const activeUser = users.find(u => u.id === selectedUserId) || users[1];
  const activeRoom = studyRooms.find(r => r.id === selectedRoomId) || studyRooms[0];

  const currentMessages = activeTab === 'dm' 
    ? (directMessages[selectedUserId] || [])
    : (activeRoom ? activeRoom.messages : []);

  // Filtered message search
  const filteredMessages = currentMessages.filter(msg => 
    msg.text.toLowerCase().includes(chatSearchTerm.toLowerCase())
  );

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    if (activeTab === 'dm') {
      sendDirectMessage(selectedUserId, inputText);
    } else {
      sendRoomMessage(selectedRoomId, inputText);
    }
    setInputText('');
  };

  const handleSendAIQuestion = (e) => {
    e.preventDefault();
    if (!aiInputText.trim()) return;
    askAIAssistant(aiInputText);
    setAiInputText('');
  };

  const handleSuggestionClick = (suggestion) => {
    askAIAssistant(suggestion);
  };

  const handleBroadcastAnnouncement = (e) => {
    e.preventDefault();
    if (!announcementTitle.trim() || !announcementContent.trim()) {
      toast.error('Title and content are required.');
      return;
    }
    addAnnouncement(announcementTitle, announcementContent, announcementPriority);
    setAnnouncementTitle('');
    setAnnouncementContent('');
  };

  // Mock voice recorder trigger
  const handleToggleVoiceRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      // Simulated audio file message append
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const newVoiceMsg = {
        id: Date.now(),
        senderId: 'u_alex',
        senderName: 'Alex Johnson',
        text: '🎤 Voice Message (0:04) Playback ready.',
        time,
        reactions: [],
        isAudio: true
      };
      if (activeTab === 'dm') {
        sendDirectMessage(selectedUserId, '🎤 Voice Message (0:04) attached.');
      } else {
        sendRoomMessage(selectedRoomId, '🎤 Voice Message (0:04) attached.');
      }
      toast.success('Audio note attached!');
    } else {
      setIsRecording(true);
      toast.loading('Recording audio message note...', { duration: 1500 });
    }
  };

  // Mock shared study file trigger
  const handleSharedFileSubmit = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      uploadSharedFile(file.name, (file.size / 1024 / 1024).toFixed(2) + ' MB');
    }, 1000);
  };

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'high': return 'bg-rose-100 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400';
      case 'medium': return 'bg-amber-100 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400';
      default: return 'bg-blue-100 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400';
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col lg:flex-row gap-6 overflow-hidden relative">
      
      {/* Mobile Channel Overlay */}
      {isMobileChannelsOpen && (
        <div 
          className="fixed inset-0 z-[45] bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileChannelsOpen(false)}
        />
      )}

      {/* Sidebar Controls (Slack/Discord Style Left bar) */}
      <div className={`fixed inset-y-0 left-0 z-50 w-72 flex flex-col shrink-0 bg-white border-r border-slate-100 p-4 transition-transform duration-300 ease-in-out dark:border-slate-800 dark:bg-slate-900 overflow-y-auto lg:static lg:w-72 lg:translate-x-0 lg:border lg:rounded-3xl lg:block ${
        isMobileChannelsOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <h2 className="text-base font-bold dark:text-white mb-4 px-2">School Comm Hub</h2>
        
        {/* Core Navigation Panels */}
        <div className="space-y-1 mb-6 text-xs font-bold uppercase tracking-wider text-slate-400">
          <p className="px-2 mb-2">Workspace Rooms</p>
          <button 
            onClick={() => { setActiveTab('dm'); setIsMobileChannelsOpen(false); }}
            className={`w-full flex items-center justify-between rounded-xl px-3 py-3 font-semibold transition-colors ${
              activeTab === 'dm' 
                ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60'
            }`}
          >
            <span className="flex items-center gap-2.5"><MessageSquare className="h-4 w-4" /> Direct Messages</span>
            <span className="h-2 w-2 rounded-full bg-blue-500" />
          </button>

          <button 
            onClick={() => { setActiveTab('channel'); setIsMobileChannelsOpen(false); }}
            className={`w-full flex items-center justify-between rounded-xl px-3 py-3 font-semibold transition-colors ${
              activeTab === 'channel' 
                ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60'
            }`}
          >
            <span className="flex items-center gap-2.5"><Hash className="h-4 w-4" /> Study Rooms</span>
            <span className="bg-amber-100 text-amber-600 text-[10px] px-1.5 py-0.5 rounded-full dark:bg-amber-950/20">3 Rooms</span>
          </button>

          <button 
            onClick={() => { setActiveTab('ai'); setIsMobileChannelsOpen(false); }}
            className={`w-full flex items-center justify-between rounded-xl px-3 py-3 font-semibold transition-colors ${
              activeTab === 'ai' 
                ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60'
            }`}
          >
            <span className="flex items-center gap-2.5"><Bot className="h-4 w-4" /> AI Study Assistant</span>
            <Sparkles className="h-3.5 w-3.5 text-indigo-500 animate-pulse" />
          </button>

          <button 
            onClick={() => { setActiveTab('announcements'); setIsMobileChannelsOpen(false); }}
            className={`w-full flex items-center justify-between rounded-xl px-3 py-3 font-semibold transition-colors ${
              activeTab === 'announcements' 
                ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60'
            }`}
          >
            <span className="flex items-center gap-2.5"><Bell className="h-4 w-4" /> Broadcast Noticeboard</span>
          </button>

          <button 
            onClick={() => { setActiveTab('files'); setIsMobileChannelsOpen(false); }}
            className={`w-full flex items-center justify-between rounded-xl px-3 py-3 font-semibold transition-colors ${
              activeTab === 'files' 
                ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60'
            }`}
          >
            <span className="flex items-center gap-2.5"><FolderOpen className="h-4 w-4" /> Shared Files library</span>
          </button>
        </div>

        {/* Dynamic Inner Sub-Navigation (List of active channels/DMs based on tab selection) */}
        <div className="border-t border-slate-100 pt-4 dark:border-slate-800 space-y-3 flex-1 flex flex-col justify-between">
          <div>
            {activeTab === 'dm' && (
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">Direct Contacts</p>
                {users.map(u => (
                  <button
                    key={u.id}
                    onClick={() => { setSelectedUserId(u.id); setIsMobileChannelsOpen(false); }}
                    className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-xs font-semibold transition-colors ${
                      selectedUserId === u.id 
                        ? 'bg-slate-50 font-bold dark:bg-slate-800 text-blue-600 dark:text-blue-400'
                        : 'text-slate-600 hover:bg-slate-50/50 dark:text-slate-400'
                    }`}
                  >
                    <div className="relative">
                      <img src={u.avatar} alt="avatar" className="h-6 w-6 rounded-full" />
                      <span className={`absolute bottom-0 right-0 h-1.5 w-1.5 rounded-full border border-white dark:border-slate-900 ${
                        u.status === 'online' ? 'bg-emerald-500' : u.status === 'away' ? 'bg-amber-500' : 'bg-slate-400'
                      }`} />
                    </div>
                    <span className="truncate">{u.name}</span>
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'channel' && (
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">Discussion Study Rooms</p>
                {studyRooms.map(r => (
                  <button
                    key={r.id}
                    onClick={() => { setSelectedRoomId(r.id); setIsMobileChannelsOpen(false); }}
                    className={`w-full flex items-center justify-between rounded-xl px-2.5 py-2.5 text-xs font-semibold transition-colors ${
                      selectedRoomId === r.id 
                        ? 'bg-slate-50 font-bold dark:bg-slate-800 text-blue-600 dark:text-blue-400'
                        : 'text-slate-600 hover:bg-slate-50/50 dark:text-slate-400'
                    }`}
                  >
                    <span className="flex items-center gap-2"><Hash className="h-3.5 w-3.5 text-slate-400" /> {r.name}</span>
                    {r.unread > 0 && <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Study Chat Pane layout */}
      <div className="flex-1 flex flex-col bg-white border border-slate-100 rounded-3xl dark:border-slate-800 dark:bg-slate-900 overflow-hidden relative">
        
        {/* Interactive Sticky Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50 shrink-0">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMobileChannelsOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 shrink-0"
              title="Toggle Channels"
            >
              <Grid className="h-4.5 w-4.5" />
            </button>
            {activeTab === 'dm' ? (
              <>
                <img src={activeUser?.avatar} alt="avatar" className="h-9 w-9 rounded-full" />
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm leading-tight">{activeUser?.name}</h3>
                  <p className="text-[10px] text-slate-400 capitalize">{activeUser?.role} • {activeUser?.status}</p>
                </div>
              </>
            ) : activeTab === 'channel' ? (
              <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm leading-tight flex items-center gap-1.5"><Hash className="h-4.5 w-4.5 text-blue-500" /> {activeRoom?.name}</h3>
                <p className="text-[10px] text-slate-400">{activeRoom?.desc}</p>
              </div>
            ) : activeTab === 'ai' ? (
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 dark:bg-slate-800"><Bot className="h-5 w-5" /></div>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm leading-tight">AI Study Assistant</h3>
                  <p className="text-[10px] text-slate-400">Online • Continuous learning active</p>
                </div>
              </div>
            ) : activeTab === 'announcements' ? (
              <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm leading-tight flex items-center gap-1.5"><Bell className="h-4.5 w-4.5 text-amber-500" /> Broadcast Noticeboard</h3>
                <p className="text-[10px] text-slate-400">School-wide notices and prioritized broadcasts.</p>
              </div>
            ) : (
              <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm leading-tight flex items-center gap-1.5"><FolderOpen className="h-4.5 w-4.5 text-indigo-500" /> Shared Files Library</h3>
                <p className="text-[10px] text-slate-400">Notes, seminar presentations, guidelines, workbooks.</p>
              </div>
            )}
          </div>

          {/* Sticky Header Search Filter (Only active on chat tabs) */}
          {(activeTab === 'dm' || activeTab === 'channel') && (
            <div className="flex items-center gap-3 shrink-0">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => clearChatHistory(activeTab === 'dm' ? selectedUserId : selectedRoomId, activeTab)}
                className="bg-rose-50 border-rose-100 hover:bg-rose-100 text-rose-600 text-[10px] py-1.5 flex items-center gap-1.5 dark:bg-rose-950/20 dark:border-rose-900/40 dark:text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete All
              </Button>

              <div className="relative max-w-xs hidden sm:block">
                <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search messages..." 
                  value={chatSearchTerm}
                  onChange={e => setChatSearchTerm(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 py-1.5 pl-8 pr-3 text-[11px] outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:text-slate-200"
                />
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Panel Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide bg-slate-50/20 dark:bg-slate-900/10">
          
          {/* Direct Message (DM) & Channel lists */}
          {(activeTab === 'dm' || activeTab === 'channel') && (
            <div className="space-y-4">
              {filteredMessages.map(msg => {
                const isSelf = msg.senderId === 'u_alex';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-start gap-3 group/msg ${isSelf ? 'justify-end' : ''}`}
                  >
                    {!isSelf && (
                      <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600 text-xs shrink-0">
                        {msg.senderName.charAt(0)}
                      </div>
                    )}

                    <div className="max-w-[70%]">
                      <div className={`rounded-3xl p-3 text-xs leading-relaxed space-y-1.5 ${
                        isSelf 
                          ? 'bg-blue-600 text-white rounded-tr-none shadow-md shadow-blue-500/10' 
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-100 dark:border-slate-800/80'
                      }`}>
                        {!isSelf && <p className="text-[10px] font-black text-blue-600 dark:text-blue-400 mb-0.5">{msg.senderName}</p>}
                        
                        {editingMessageId === msg.id ? (
                          <div className="flex flex-col gap-2 p-1">
                            <input 
                              type="text" 
                              value={editingText} 
                              onChange={e => setEditingText(e.target.value)}
                              className="w-full rounded-lg border border-slate-300 p-2 text-xs text-slate-800 outline-none dark:border-slate-750 dark:bg-slate-900 dark:text-white"
                            />
                            <div className="flex justify-end gap-1.5">
                              <button 
                                onClick={() => setEditingMessageId(null)}
                                className="text-[10px] font-bold text-slate-400 hover:text-slate-300"
                              >
                                Cancel
                              </button>
                              <button 
                                onClick={() => {
                                  editMessage(activeTab === 'dm' ? selectedUserId : selectedRoomId, activeTab, msg.id, editingText);
                                  setEditingMessageId(null);
                                }}
                                className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300"
                              >
                                Save
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p>{msg.text}</p>
                        )}
                      </div>
                      
                      {/* Timestamp & Reactions bar */}
                      <div className={`flex items-center gap-2 mt-1 ${isSelf ? 'justify-end' : ''}`}>
                        <span className="text-[9px] text-slate-400">{msg.time} {msg.edited && '(edited)'}</span>
                        {/* Reaction badges */}
                        {msg.reactions.map((emoji, i) => (
                          <span key={i} className="text-xs bg-slate-100 px-1 rounded-full border border-slate-200 dark:bg-slate-800 dark:border-slate-700">{emoji}</span>
                        ))}
                        {/* React button */}
                        <div className="relative group/react inline-block">
                          <button className="text-[10px] text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5"><Smile className="h-3.5 w-3.5" /></button>
                          {/* Emoji popup selector */}
                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden group-hover/react:flex gap-1 bg-white border border-slate-100 p-1.5 rounded-full shadow-xl z-30 dark:bg-slate-950 dark:border-slate-800">
                            {['👍', '🙌', '❤️', '💡'].map(emoji => (
                              <button 
                                key={emoji} 
                                onClick={() => reactToMessage(activeTab === 'dm' ? selectedUserId : selectedRoomId, activeTab, msg.id, emoji)}
                                className="hover:scale-125 transition-transform"
                              >
                                {emoji}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Edit and Delete message action controls */}
                        {isSelf && editingMessageId !== msg.id && (
                          <div className="flex items-center gap-1 opacity-0 group-hover/msg:opacity-100 transition-opacity ml-2 text-[10px]">
                            <button 
                              onClick={() => {
                                setEditingMessageId(msg.id);
                                setEditingText(msg.text);
                              }}
                              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-semibold"
                            >
                              Edit
                            </button>
                            <span className="text-slate-300">|</span>
                            <button 
                              onClick={() => deleteMessage(activeTab === 'dm' ? selectedUserId : selectedRoomId, activeTab, msg.id)}
                              className="text-rose-400 hover:text-rose-600 font-semibold"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {filteredMessages.length === 0 && (
                <div className="text-center p-12 text-slate-400">
                  <MessageSquare className="h-10 w-10 text-slate-300 mx-auto mb-2" />
                  <p className="text-xs font-semibold">No messages found. Start communicating!</p>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
          )}

          {/* AI Chatbot Assistant tab */}
          {activeTab === 'ai' && (
            <div className="space-y-4">
              {aiChat.map((msg, i) => {
                const isAI = msg.sender === 'ai';
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-start gap-3 ${isAI ? '' : 'justify-end'}`}
                  >
                    {isAI && (
                      <div className="h-8 w-8 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 dark:bg-slate-800 shrink-0">
                        <Bot className="h-4.5 w-4.5 animate-pulse" />
                      </div>
                    )}

                    <div className={`max-w-[75%] rounded-3xl p-4 text-xs leading-relaxed ${
                      isAI 
                        ? 'bg-gradient-to-br from-indigo-50 to-indigo-100/40 text-slate-800 dark:from-slate-800 dark:to-slate-800/80 dark:text-slate-200 border border-indigo-100/50 dark:border-slate-800 rounded-tl-none' 
                        : 'bg-blue-600 text-white rounded-tr-none shadow-md shadow-blue-500/10'
                    }`}>
                      {isAI && <p className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 mb-1 flex items-center gap-1"><Sparkles className="h-3 w-3 animate-spin" /> AI Tutor Assistant</p>}
                      <p className="whitespace-pre-line">{msg.text}</p>
                    </div>
                  </motion.div>
                );
              })}

              {/* AI Quick Suggestion Chips */}
              <div className="pt-4 space-y-2 border-t border-slate-100 dark:border-slate-800">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Suggested doubts solver</p>
                <div className="flex flex-wrap gap-2">
                  {aiSuggestions.map(suggest => (
                    <button
                      key={suggest}
                      onClick={() => handleSuggestionClick(suggest)}
                      className="rounded-full border border-indigo-100 bg-indigo-50/50 px-3 py-1.5 text-[10px] font-semibold text-indigo-600 hover:bg-indigo-100 dark:border-slate-800 dark:bg-slate-800 dark:text-indigo-400 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      {suggest}
                    </button>
                  ))}
                </div>
              </div>
              <div ref={aiChatEndRef} />
            </div>
          )}

          {/* Bulletin Announcements Board */}
          {activeTab === 'announcements' && (
            <div className="space-y-4">
              
              {/* If logged-in user is Principal or Teacher, let them POST announcements */}
              {(user?.role === 'principal' || user?.role === 'teacher') && (
                <Card className="p-4 md:p-6 space-y-4">
                  <h4 className="text-xs font-black uppercase text-slate-400">Publish Broadcast Notice</h4>
                  <form onSubmit={handleBroadcastAnnouncement} className="space-y-3">
                    <input 
                      type="text" 
                      placeholder="Announcement Title..."
                      value={announcementTitle}
                      onChange={e => setAnnouncementTitle(e.target.value)}
                      required
                      className="w-full rounded-xl border border-slate-200 p-2.5 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                    />
                    <textarea 
                      rows="3"
                      placeholder="Write broadcast details here..."
                      value={announcementContent}
                      onChange={e => setAnnouncementContent(e.target.value)}
                      required
                      className="w-full rounded-xl border border-slate-200 p-2.5 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                    />
                    <div className="flex items-center justify-between">
                      <select 
                        value={announcementPriority}
                        onChange={e => setAnnouncementPriority(e.target.value)}
                        className="rounded-xl border border-slate-200 bg-white p-2 text-xs outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                      >
                        <option value="high">High Priority (Pin)</option>
                        <option value="medium">Medium Priority</option>
                        <option value="low">Low Priority</option>
                      </select>
                      <Button type="submit" size="sm">Publish Notice</Button>
                    </div>
                  </form>
                </Card>
              )}

              {/* Announcement Card List */}
              {announcements.map(item => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <Card className="p-5 md:p-6 relative overflow-hidden flex flex-col justify-between border border-slate-100 hover:shadow-md transition-shadow dark:border-slate-800/80">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-black uppercase ${getPriorityStyle(item.priority)}`}>
                            {item.priority} Priority
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold">{item.date}</span>
                      </div>

                      <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        {item.pinned && <Pin className="h-3.5 w-3.5 text-rose-500 shrink-0" />} {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.content}</p>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-50 pt-3 mt-4 dark:border-slate-800">
                      <span className="text-[10px] text-slate-400 font-bold">Issued by: {item.author} ({item.role})</span>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          {/* Shared study files resource tab */}
          {activeTab === 'files' && (
            <div className="space-y-4">
              
              {/* Drag and Drop File box simulator */}
              <Card className="p-6 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl text-center bg-slate-50/20">
                <label className="flex flex-col items-center justify-center cursor-pointer">
                  <Paperclip className="h-8 w-8 text-slate-300 mb-2 animate-bounce" />
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Drag & Drop new study material files</span>
                  <span className="text-[10px] text-slate-400 mt-1">PDF, ZIP, Slides (Max 25MB)</span>
                  <input type="file" className="hidden" onChange={handleSharedFileSubmit} />
                </label>
              </Card>

              {/* Upload loading skeleton */}
              {isUploading && (
                <Card className="p-4 flex items-center justify-between bg-indigo-50 border border-indigo-100 dark:bg-slate-800 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <FolderOpen className="h-5 w-5 text-indigo-500 animate-spin" />
                    <span className="text-xs text-indigo-700 dark:text-indigo-400 font-bold">Sharing note file to the study vault...</span>
                  </div>
                </Card>
              )}

              {/* Shared files catalog */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sharedFiles.map((file, i) => (
                  <Card key={i} className="p-4 border border-slate-100 hover:shadow-md transition-shadow dark:border-slate-800/80 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600 shrink-0">
                        <FolderOpen className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[150px]">{file.name}</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">{file.size} • Uploader: {file.uploader}</p>
                      </div>
                    </div>

                    <button 
                      onClick={() => toast.success('Mock download triggered!')}
                      className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl dark:hover:bg-slate-800"
                    >
                      <Download className="h-4.5 w-4.5" />
                    </button>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Chat Input Bar Footer (Only active on chat/AI tabs) */}
        {(activeTab === 'dm' || activeTab === 'channel' || activeTab === 'ai') && (
          <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-900/50 shrink-0">
            {activeTab === 'ai' ? (
              <form onSubmit={handleSendAIQuestion} className="flex gap-2 relative">
                <input 
                  type="text" 
                  value={aiInputText}
                  onChange={e => setAiInputText(e.target.value)}
                  placeholder="Ask AI Study Assistant doubts about algebra, electromagnetism, chemical equations..."
                  className="w-full rounded-2xl border border-slate-200 p-3 pr-12 text-xs outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />
                <button 
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleSendMessage} className="flex gap-2 relative">
                {/* Voice Record Toggle Button */}
                <button
                  type="button"
                  onClick={handleToggleVoiceRecord}
                  className={`p-3 rounded-2xl transition-colors shrink-0 flex items-center justify-center ${
                    isRecording 
                      ? 'bg-rose-500 text-white animate-pulse' 
                      : 'bg-slate-50 text-slate-400 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <Mic className="h-4.5 w-4.5" />
                </button>

                <input 
                  type="text" 
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  placeholder={activeTab === 'dm' ? `Send message to ${activeUser?.name}...` : `Message in channel #${activeRoom?.name}...`}
                  className="w-full rounded-2xl border border-slate-200 p-3 pr-12 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />
                <button 
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SchoolChatHub;
