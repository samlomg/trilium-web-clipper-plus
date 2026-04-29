import { createContext, useContext, useState } from 'react';

const ConnectionContext = createContext(null);

export const ConnectionProvider = ({ children }) => {
  const [status, setStatus] = useState('unknown');
  const [isConnected, setIsConnected] = useState(false);
  const [port, setPort] = useState(null);
  const [url, setUrl] = useState(null);

  const setConnectionStatus = (newStatus, connectionData = {}) => {
    setStatus(newStatus);
    setIsConnected(['found-desktop', 'found-server'].includes(newStatus));

    if (typeof connectionData === 'number') {
      setPort(connectionData);
    } else {
      if (connectionData.port) {
        setPort(connectionData.port);
      }
      if (connectionData.url) {
        setUrl(connectionData.url);
      }
    }
  };

  const value = {
    status,
    isConnected,
    port,
    url,
    setConnectionStatus
  };

  return (
    <ConnectionContext.Provider value={value}>
      {children}
    </ConnectionContext.Provider>
  );
};

export const useConnectionContext = () => {
  const context = useContext(ConnectionContext);
  if (!context) {
    throw new Error('useConnectionContext must be used within ConnectionProvider');
  }
  return context;
};