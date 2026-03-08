// LocalStorage Management
export const StorageService = {
  saveState: (state) => {
    try {
      localStorage.setItem('savdo_state', JSON.stringify(state));
    } catch (error) {
      console.error('Storage error:', error);
    }
  },

  loadState: () => {
    try {
      const state = localStorage.getItem('savdo_state');
      return state ? JSON.parse(state) : null;
    } catch (error) {
      console.error('Load error:', error);
      return null;
    }
  },

  clearState: () => {
    try {
      localStorage.removeItem('savdo_state');
    } catch (error) {
      console.error('Clear error:', error);
    }
  },

  backupState: (state, filename = `backup_${new Date().toISOString().split('T')[0]}.json`) => {
    try {
      const dataStr = JSON.stringify(state, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Backup error:', error);
    }
  },

  restoreState: (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const state = JSON.parse(e.target.result);
          resolve(state);
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = reject;
      reader.readAsText(file);
    });
  },
};
