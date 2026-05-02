import { createContext, useContext, useState, useEffect } from 'react';
import { useMessage } from '../hooks/useMessage';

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

  const { sendMessage, onMessage } = useMessage();

  useEffect(() => {
    const unsubscribe = onMessage((request) => {
      if (request.name === 'trilium-search-status') {
        const { triliumSearch } = request;

        if (triliumSearch.status === 'not-found') {
          setConnectionStatus('not-found');
        } else if (triliumSearch.status === 'version-mismatch') {
          setConnectionStatus('version-mismatch');
        } else if (triliumSearch.status === 'found-desktop') {
          setConnectionStatus('found-desktop', { port: triliumSearch.port, url: triliumSearch.url });
        } else if (triliumSearch.status === 'found-server') {
          setConnectionStatus('found-server', { url: triliumSearch.url });
        }
      }
    });

    sendMessage({ name: 'send-trilium-search-status' });

    return unsubscribe;
  }, []);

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