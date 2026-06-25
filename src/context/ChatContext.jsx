import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const ChatContext = createContext();

// Mock Initial Users and status
const mockUsers = [
  { id: 'u_principal', name: 'Dr. Sarah Wilson', role: 'principal', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', status: 'online' },
  { id: 'u_teacher', name: 'Prof. James Miller', role: 'teacher', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James', status: 'online' },
  { id: 'u_alex', name: 'Alex Johnson', role: 'student', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', status: 'online' },
  { id: 'u_emma', name: 'Emma Wilson', role: 'student', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma', status: 'online' },
  { id: 'u_noah', name: 'Noah Brown', role: 'student', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Noah', status: 'offline' },
  { id: 'u_sophia', name: 'Sophia Smith', role: 'student', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia', status: 'away' }
];

// Initial preloaded chat threads
const mockDirectMessages = {
  'u_teacher': [
    { id: 1, senderId: 'u_principal', senderName: 'Dr. Sarah Wilson', text: 'Good morning Prof. Miller, did you review the science curriculum revisions?', time: '09:12 AM', reactions: [] },
    { id: 2, senderId: 'u_teacher', senderName: 'Prof. James Miller', text: 'Yes Dr. Sarah, the curriculum updates are excellent. I added some calculus exercises.', time: '09:15 AM', reactions: ['👍'] },
    { id: 3, senderId: 'u_principal', senderName: 'Dr. Sarah Wilson', text: 'Perfect. Let\'s schedule a brief staff sync today.', time: '09:20 AM', reactions: [] }
  ],
  'u_alex': [
    { id: 1, senderId: 'u_teacher', senderName: 'Prof. James Miller', text: 'Alex, your organic chemistry draft was excellent. Just refine the experiment timing.', time: '08:45 AM', reactions: [] },
    { id: 2, senderId: 'u_alex', senderName: 'Alex Johnson', text: 'Thank you Prof. Miller! I will update the experiment tables tonight.', time: '08:48 AM', reactions: ['🙌'] }
  ],
  'u_emma': [
    { id: 1, senderId: 'u_alex', senderName: 'Alex Johnson', text: 'Hey Emma, do you have the physics seminar notes?', time: 'Yesterday', reactions: [] },
    { id: 2, senderId: 'u_emma', senderName: 'Emma Wilson', text: 'Yes Alex! I will upload them in the Physics study room right now.', time: 'Yesterday', reactions: ['💡'] }
  ]
};

// Subject discussion channels & study rooms
const mockStudyRooms = [
  { id: 'ch_math', name: 'Mathematics', desc: 'Calculus, Geometry & Algebra doubts solving', unread: 2, messages: [
    { id: 1, senderId: 'u_teacher', senderName: 'Prof. James Miller', text: 'Welcome to the Mathematics discussion room. Feel free to ask any doubt related to limits!', time: '10:00 AM', reactions: [] },
    { id: 2, senderId: 'u_alex', senderName: 'Alex Johnson', text: 'Can anyone help explain the difference between continuous and differentiable limits?', time: '10:05 AM', reactions: [] }
  ] },
  { id: 'ch_physics', name: 'Physics', desc: 'Mechanics, Electromagnetism doubts solving', unread: 0, messages: [
    { id: 1, senderId: 'u_emma', senderName: 'Emma Wilson', text: 'Here are the formulas for electromagnetic induction seminar.', time: '09:40 AM', reactions: ['👍', '❤️'] }
  ] },
  { id: 'ch_chemistry', name: 'Chemistry', desc: 'Organic structures and Lab experiments logs', unread: 1, messages: [
    { id: 1, senderId: 'u_noah', senderName: 'Noah Brown', text: 'Does anyone know the balance equation for hydrogen combustion?', time: '08:30 AM', reactions: [] }
  ] }
];

// Preloaded announcements
const mockAnnouncements = [
  { id: 1, author: 'Dr. Sarah Wilson', role: 'Principal', title: 'Annual Science Fair 2026', content: 'The Annual Science Fair will be hosted on June 15th. Students should prepare project synopsis drafts by next Friday.', priority: 'high', date: 'May 18, 2026', pinned: true },
  { id: 2, author: 'Prof. James Miller', role: 'Physics Lead', title: 'Physics Lab Quiz Postponement', content: 'Please note the Physics lab quiz scheduled for Tuesday is postponed to Friday due to term revision schedules.', priority: 'medium', date: 'May 17, 2026', pinned: false }
];

// Preloaded shared resource files
const mockSharedFiles = [
  { name: 'Calculus_Workbook_Part1.pdf', size: '4.2 MB', uploader: 'Prof. James Miller', date: 'May 15, 2026', type: 'PDF' },
  { name: 'Lab_Safety_Guidelines.pdf', size: '1.8 MB', uploader: 'Dr. Sarah Wilson', date: 'May 12, 2026', type: 'PDF' },
  { name: 'Physics_Seminar_Slide.jpg', size: '2.5 MB', uploader: 'Emma Wilson', date: 'May 10, 2026', type: 'Image' }
];

// Preloaded AI Assistant suggestions
const mockAISuggestions = [
  "Solve a Mathematics calculus limits question",
  "Explain electromagnetic induction laws in Physics",
  "How to balance chemical equations in Organic Chemistry",
  "Tips for upcoming semester exam preparation"
];

export const ChatProvider = ({ children }) => {
  const [users, setUsers] = useState(mockUsers);
  const [directMessages, setDirectMessages] = useState(() => {
    const saved = localStorage.getItem('school_erp_direct_messages');
    return saved ? JSON.parse(saved) : mockDirectMessages;
  });
  const [studyRooms, setStudyRooms] = useState(() => {
    const saved = localStorage.getItem('school_erp_study_rooms');
    return saved ? JSON.parse(saved) : mockStudyRooms;
  });
  const [announcements, setAnnouncements] = useState(() => {
    const saved = localStorage.getItem('school_erp_announcements');
    return saved ? JSON.parse(saved) : mockAnnouncements;
  });
  const [sharedFiles, setSharedFiles] = useState(() => {
    const saved = localStorage.getItem('school_erp_shared_files');
    return saved ? JSON.parse(saved) : mockSharedFiles;
  });
  const [aiChat, setAiChat] = useState([
    { sender: 'ai', text: 'Hello! I am your AI Study Assistant. Ask me any doubts about your homework, subjects, timetable, or exam preparation tips!', time: 'Now' }
  ]);

  const [aiSuggestions, setAiSuggestions] = useState(mockAISuggestions);

  useEffect(() => {
    localStorage.setItem('school_erp_direct_messages', JSON.stringify(directMessages));
  }, [directMessages]);

  useEffect(() => {
    localStorage.setItem('school_erp_study_rooms', JSON.stringify(studyRooms));
  }, [studyRooms]);

  useEffect(() => {
    localStorage.setItem('school_erp_announcements', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('school_erp_shared_files', JSON.stringify(sharedFiles));
  }, [sharedFiles]);

  // Direct Message actions
  const sendDirectMessage = (recipientId, text, senderId = 'u_alex', senderName = 'Alex Johnson') => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMessage = {
      id: Date.now(),
      senderId,
      senderName,
      text,
      time,
      reactions: []
    };

    setDirectMessages(prev => {
      const thread = prev[recipientId] || [];
      return {
        ...prev,
        [recipientId]: [...thread, newMessage]
      };
    });

    // Simulated Real-Time Echo Response
    if (recipientId === 'u_teacher') {
      setTimeout(() => {
        simulateTeacherResponse();
      }, 1500);
    }
  };

  const simulateTeacherResponse = () => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const responseMessage = {
      id: Date.now() + 1,
      senderId: 'u_teacher',
      senderName: 'Prof. James Miller',
      text: 'Understood. Let me know if you hit any road block!',
      time,
      reactions: []
    };

    setDirectMessages(prev => {
      const thread = prev['u_teacher'] || [];
      return {
        ...prev,
        'u_teacher': [...thread, responseMessage]
      };
    });

    toast('New message from Prof. Miller', { icon: '💬' });
  };

  // Study room / channel actions
  const sendRoomMessage = (roomId, text, senderId = 'u_alex', senderName = 'Alex Johnson') => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMessage = {
      id: Date.now(),
      senderId,
      senderName,
      text,
      time,
      reactions: []
    };

    setStudyRooms(prev => prev.map(room => {
      if (room.id === roomId) {
        return {
          ...room,
          messages: [...room.messages, newMessage]
        };
      }
      return room;
    }));
  };

  // Pinned/Shared files upload
  const uploadSharedFile = (name, size, uploader = 'Alex Johnson') => {
    const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const newFile = {
      name,
      size,
      uploader,
      date,
      type: name.split('.').pop().toUpperCase()
    };
    setSharedFiles(prev => [newFile, ...prev]);
    toast.success('Study file shared successfully!');
  };

  // Announcements posting
  const addAnnouncement = (title, content, priority = 'medium', author = 'Dr. Sarah Wilson', role = 'Principal') => {
    const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const newAnnouncement = {
      id: Date.now(),
      author,
      role,
      title,
      content,
      priority,
      date,
      pinned: priority === 'high'
    };
    setAnnouncements(prev => [newAnnouncement, ...prev]);
    toast.success('Announcement broadcasted!');
  };

  // AI Assistant Chat logic
  const askAIAssistant = (question) => {
    const newChat = [...aiChat, { sender: 'user', text: question, time: 'Now' }];
    setAiChat(newChat);

    // Simulate AI response logic
    setTimeout(() => {
      let aiText = '';
      const qLower = question.toLowerCase();

      if (qLower.includes('limits') || qLower.includes('math')) {
        aiText = 'In calculus, a limit represents the value that a function approaches as the input approaches some value. Continuous limits mean f(x) has no gaps, while differentiability requires a smooth limit from both left and right directions (no sharp corners).';
      } else if (qLower.includes('induction') || qLower.includes('physics')) {
        aiText = 'Electromagnetic induction is the production of an electromotive force (EMF) across an electrical conductor in a changing magnetic field. Faraday\'s Law states EMF magnitude is proportional to the rate of change of magnetic flux.';
      } else if (qLower.includes('chemistry') || qLower.includes('organic')) {
        aiText = 'To balance chemical equations, balance elements that appear only once on both sides first, then balance free elements. E.g., for hydrogen combustion: 2H₂ + O₂ → 2H₂O.';
      } else {
        aiText = 'Excellent question! Focus on breaking down the curriculum into clear weekly milestones. Prepare structured flashcards for key terms, solve past exam worksheets twice, and take brief active recall rests.';
      }

      setAiChat(prev => [...prev, { sender: 'ai', text: aiText, time: 'Now' }]);
    }, 1200);
  };

  // React emoji reaction to messages
  const reactToMessage = (chatId, type, messageId, emoji) => {
    if (type === 'direct' || type === 'dm') {
      setDirectMessages(prev => {
        const thread = prev[chatId] || [];
        const updated = thread.map(msg => {
          if (msg.id === messageId) {
            const hasEmoji = msg.reactions.includes(emoji);
            return {
              ...msg,
              reactions: hasEmoji ? msg.reactions.filter(e => e !== emoji) : [...msg.reactions, emoji]
            };
          }
          return msg;
        });
        return { ...prev, [chatId]: updated };
      });
    } else {
      setStudyRooms(prev => prev.map(room => {
        if (room.id === chatId) {
          const updated = room.messages.map(msg => {
            if (msg.id === messageId) {
              const hasEmoji = msg.reactions.includes(emoji);
              return {
                ...msg,
                reactions: hasEmoji ? msg.reactions.filter(e => e !== emoji) : [...msg.reactions, emoji]
              };
            }
            return msg;
          });
          return { ...room, messages: updated };
        }
        return room;
      }));
    }
  };

  // Delete message
  const deleteMessage = (chatId, type, messageId) => {
    if (type === 'direct' || type === 'dm') {
      setDirectMessages(prev => {
        const thread = prev[chatId] || [];
        return {
          ...prev,
          [chatId]: thread.filter(msg => msg.id !== messageId)
        };
      });
    } else {
      setStudyRooms(prev => prev.map(room => {
        if (room.id === chatId) {
          return {
            ...room,
            messages: room.messages.filter(msg => msg.id !== messageId)
          };
        }
        return room;
      }));
    }
    toast.success('Message deleted.');
  };

  // Edit message
  const editMessage = (chatId, type, messageId, newText) => {
    if (type === 'direct' || type === 'dm') {
      setDirectMessages(prev => {
        const thread = prev[chatId] || [];
        return {
          ...prev,
          [chatId]: thread.map(msg => msg.id === messageId ? { ...msg, text: newText, edited: true } : msg)
        };
      });
    } else {
      setStudyRooms(prev => prev.map(room => {
        if (room.id === chatId) {
          return {
            ...room,
            messages: room.messages.map(msg => msg.id === messageId ? { ...msg, text: newText, edited: true } : msg)
          };
        }
        return room;
      }));
    }
    toast.success('Message updated.');
  };

  // Clear chat history
  const clearChatHistory = (chatId, type) => {
    if (type === 'direct' || type === 'dm') {
      setDirectMessages(prev => ({
        ...prev,
        [chatId]: []
      }));
    } else {
      setStudyRooms(prev => prev.map(room => {
        if (room.id === chatId) {
          return {
            ...room,
            messages: []
          };
        }
        return room;
      }));
    }
    toast.success('All messages deleted.');
  };

  return (
    <ChatContext.Provider value={{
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
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);
