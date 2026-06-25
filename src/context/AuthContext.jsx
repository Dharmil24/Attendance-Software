import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  loginWithEmailAndPassword,
  signInWithGoogle,
  logoutUser,
  detectRoleFromEmail
} from '../services/authService';
import { 
  auth, 
  isRealFirebase, 
  onAuthStateChanged 
} from '../firebase/firebaseConfig';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Sync session and auth state listener
  useEffect(() => {
    let unsubscribe = () => {};

    // 1. If real Firebase is initialized, listen to Firebase auth changes
    if (isRealFirebase && auth) {
      unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          const role = detectRoleFromEmail(firebaseUser.email);
          
          if (role) {
            const token = await firebaseUser.getIdToken();
            const userData = {
              uid: firebaseUser.uid,
              name: firebaseUser.displayName || 'Google School User',
              email: firebaseUser.email,
              avatar: firebaseUser.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${firebaseUser.uid}`,
              role: role,
              loginTimestamp: new Date().toISOString(),
              loginMethod: 'google',
              isRealAuth: true,
              authToken: token
            };

            setUser(userData);
            // Default Google sessions to persistent storage
            localStorage.setItem('school_erp_user', JSON.stringify(userData));
          } else {
            // Google account is unauthorized, clear sessions and log out immediately
            setUser(null);
            localStorage.removeItem('school_erp_user');
            sessionStorage.removeItem('school_erp_user');
            try {
              await logoutUser();
            } catch (err) {
              console.error('Logout cleanup exception:', err);
            }
          }
        } else {
          // Check for active local manual session persistence
          const savedSession = localStorage.getItem('school_erp_user') || sessionStorage.getItem('school_erp_user');
          if (savedSession) {
            const parsed = JSON.parse(savedSession);
            if (parsed.loginMethod === 'manual') {
              setUser(parsed);
            } else {
              // Clear legacy Google sessions if Firebase indicates no active user
              setUser(null);
              localStorage.removeItem('school_erp_user');
              sessionStorage.removeItem('school_erp_user');
            }
          } else {
            setUser(null);
          }
        }
        setLoading(false);
      });
    } else {
      // 2. Local Fallback Sandbox Persistence Restore
      const savedSession = localStorage.getItem('school_erp_user') || sessionStorage.getItem('school_erp_user');
      if (savedSession) {
        setUser(JSON.parse(savedSession));
      }
      setLoading(false);
    }

    return () => unsubscribe();
  }, []);

  /**
   * Manual email/password login
   */
  const loginWithEmail = async (email, password, rememberMe = false) => {
    setLoading(true);
    setError(null);
    try {
      const userData = await loginWithEmailAndPassword(email, password);
      setUser(userData);
      
      if (rememberMe) {
        localStorage.setItem('school_erp_user', JSON.stringify(userData));
        sessionStorage.removeItem('school_erp_user');
      } else {
        sessionStorage.setItem('school_erp_user', JSON.stringify(userData));
        localStorage.removeItem('school_erp_user');
      }
      
      toast.success(`Access Granted! Welcome to ${userData.role.toUpperCase()} Portal.`);
      return userData;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Google popup login (Real Firebase flow)
   */
  const loginWithGoogleReal = async () => {
    setLoading(true);
    setError(null);
    try {
      const userData = await signInWithGoogle();
      setUser(userData);
      localStorage.setItem('school_erp_user', JSON.stringify(userData));
      toast.success(`Welcome ${userData.name}! Logged in as ${userData.role.toUpperCase()}`);
      return userData;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Google mock login (Simulated secure interactive popup)
   */
  const loginWithGoogleMock = async (email) => {
    setLoading(true);
    setError(null);
    
    // Simulate secure network authorization
    await new Promise((resolve) => setTimeout(resolve, 950));
    
    const role = detectRoleFromEmail(email);
    if (!role) {
      setError('access-denied');
      setLoading(false);
      throw new Error('access-denied');
    }

    let name = 'Alex Johnson';
    let avatar = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex';
    let uid = `google_mock_uid_${Date.now()}`;

    if (role === 'principal') {
      name = 'Dr. Sarah Wilson';
      avatar = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah';
    } else if (role === 'teacher') {
      name = 'Prof. James Miller';
      avatar = 'https://api.dicebear.com/7.x/avataaars/svg?seed=James';
    }

    const userData = {
      uid,
      name,
      email: email.toLowerCase().trim(),
      avatar,
      role,
      loginTimestamp: new Date().toISOString(),
      loginMethod: 'google',
      isRealAuth: false,
      authToken: `mock_google_jwt_token_${role}_${Date.now()}`
    };

    setUser(userData);
    localStorage.setItem('school_erp_user', JSON.stringify(userData));
    toast.success(`Welcome ${name}! Logged in as ${role.toUpperCase()}`);
    setLoading(false);
    return userData;
  };

  /**
   * Clean up sessions and log out
   */
  const logout = async () => {
    setLoading(true);
    try {
      await logoutUser();
    } catch (err) {
      console.error('Logout cleanup exception:', err);
    } finally {
      setUser(null);
      localStorage.removeItem('school_erp_user');
      sessionStorage.removeItem('school_erp_user');
      toast.success('Successfully logged out');
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      userRole: user?.role || null,
      isAuthenticated: !!user,
      loading, 
      error,
      loginWithEmail,
      loginWithGoogleReal,
      loginWithGoogleMock,
      logout,
      isRealFirebase,
      sessionStatus: user ? 'active' : 'inactive',
      userAvatar: user?.avatar || null,
      authToken: user?.authToken || null
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
