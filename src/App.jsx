import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import AppRoutes from './routes/AppRoutes';
import { AssignmentProvider } from './context/AssignmentContext';
import { AttendanceProvider } from './context/AttendanceContext';
import { ChatProvider } from './context/ChatContext';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AssignmentProvider>
            <AttendanceProvider>
              <ChatProvider>
                <AppRoutes />
                <Toaster 
                position="top-right"
                toastOptions={{
                  duration: 3000,
                  style: {
                    background: '#fff',
                    color: '#363636',
                    borderRadius: '12px',
                    fontSize: '14px',
                  },
                }}
              />
              </ChatProvider>
            </AttendanceProvider>
          </AssignmentProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
