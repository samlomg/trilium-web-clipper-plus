import { useState, useCallback } from 'react';

export const useBrowserStorage = (key, defaultValue) => {
  const [value, setValue] = useState(defaultValue);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const result = await browser.storage.sync.get(key);
      setValue(result[key] !== undefined ? result[key] : defaultValue);
    } catch (error) {
      console.error(`Failed to load ${key}:`, error);
    } finally {
      setLoading(false);
    }
  }, [key, defaultValue]);

  const save = useCallback(async (newValue) => {
    try {
      await browser.storage.sync.set({ [key]: newValue });
      setValue(newValue);
    } catch (error) {
      console.error(`Failed to save ${key}:`, error);
      throw error;
    }
  }, [key]);

  return { value, loading, load, save };
};