import { useCallback } from 'react';

export const useMessage = () => {
  const sendMessage = useCallback(async (message) => {
    try {
      return await browser.runtime.sendMessage(message);
    } catch (error) {
      console.error('Failed to send message:', error);
      throw error;
    }
  }, []);

  const onMessage = useCallback((callback) => {
    const listener = (request, sender, sendResponse) => {
      callback(request, sender, sendResponse);
    };

    browser.runtime.onMessage.addListener(listener);

    return () => {
      browser.runtime.onMessage.removeListener(listener);
    };
  }, []);

  return { sendMessage, onMessage };
};