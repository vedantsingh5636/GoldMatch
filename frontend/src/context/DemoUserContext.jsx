import { createContext, useContext, useEffect, useState } from 'react';
import { DEMO_USER_ID, fetchUserById } from '../services/api';

const DemoUserContext = createContext(null);

export const DemoUserProvider = ({ children }) => {
  const [demoUser, setDemoUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const loadDemoUser = async () => {
    try {
      setLoadingUser(true);
      const { data } = await fetchUserById(DEMO_USER_ID);
      setDemoUser(data);
    } catch {
      setDemoUser(null);
    } finally {
      setLoadingUser(false);
    }
  };

  useEffect(() => {
    loadDemoUser();
  }, []);

  return (
    <DemoUserContext.Provider
      value={{
        demoUserId: DEMO_USER_ID,
        demoUser,
        setDemoUser,
        loadingUser,
        refreshDemoUser: loadDemoUser
      }}
    >
      {children}
    </DemoUserContext.Provider>
  );
};

export const useDemoUser = () => useContext(DemoUserContext);
