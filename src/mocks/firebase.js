// Mock Firebase Auth for development
export const auth = {
  currentUser: null,
  onAuthStateChanged: (callback) => {
    // Simulate a logged-in user for demo
    const mockUser = {
      uid: 'demo-user',
      displayName: 'Demo Student',
      email: 'demo@student.com',
      photoURL: 'https://via.placeholder.com/40',
      getIdToken: () => Promise.resolve('mock-token')
    };
    
    setTimeout(() => {
      auth.currentUser = mockUser;
      callback(mockUser);
    }, 1000);
    
    return () => {}; // unsubscribe function
  }
};

export const GoogleAuthProvider = class {
  constructor() {
    this.scopes = [];
  }
  
  addScope(scope) {
    this.scopes.push(scope);
  }
};

export const signInWithPopup = async (auth, provider) => {
  // Simulate successful login
  const mockUser = {
    uid: 'demo-user',
    displayName: 'Demo Student',
    email: 'demo@student.com',
    photoURL: 'https://via.placeholder.com/40',
    getIdToken: () => Promise.resolve('mock-token')
  };
  
  auth.currentUser = mockUser;
  return { user: mockUser };
};

export const signOut = async (auth) => {
  auth.currentUser = null;
  return Promise.resolve();
};
