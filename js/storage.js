// Storage Manager - LocalStorage 进度管理
const StorageManager = {
  KEYS: {
    PROGRESS: 'wudai_progress',
    MASTERY: 'wudai_mastery',
    LAST_VISIT: 'wudai_last_visit'
  },
  
  // 保存学习进度
  saveProgress: function(itemId) {
    try {
      const progress = this.getProgress();
      if (!progress.visited.includes(itemId)) {
        progress.visited.push(itemId);
        progress.lastVisit = Date.now();
        localStorage.setItem(this.KEYS.PROGRESS, JSON.stringify(progress));
      }
    } catch (e) {
      console.error('Failed to save progress:', e);
    }
  },
  
  // 获取学习进度
  getProgress: function() {
    try {
      const data = localStorage.getItem(this.KEYS.PROGRESS);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error('Failed to get progress:', e);
    }
    return { visited: [], lastVisit: null };
  },
  
  // 获取已访问的知识点的数量
  getVisitedCount: function() {
    return this.getProgress().visited.length;
  },
  
  // 切换掌握状态
  toggleMastery: function(itemId) {
    try {
      const mastery = this.getMastery();
      const index = mastery.mastered.indexOf(itemId);
      if (index > -1) {
        mastery.mastered.splice(index, 1);
      } else {
        mastery.mastered.push(itemId);
      }
      localStorage.setItem(this.KEYS.MASTERY, JSON.stringify(mastery));
    } catch (e) {
      console.error('Failed to toggle mastery:', e);
    }
  },
  
  // 获取掌握状态
  getMastery: function() {
    try {
      const data = localStorage.getItem(this.KEYS.MASTERY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error('Failed to get mastery:', e);
    }
    return { mastered: [] };
  },
  
  // 检查是否已掌握
  isMastered: function(itemId) {
    const mastery = this.getMastery();
    return mastery.mastered.includes(itemId);
  },
  
  // 获取已掌握的 ID 列表
  getMasteredIds: function() {
    return this.getMastery().mastered;
  },
  
  // 获取已掌握的数量
  getMasteredCount: function() {
    return this.getMastery().mastered.length;
  },
  
  // 获取掌握率
  getMasteryRate: function() {
    const mastered = this.getMasteredCount();
    const total = typeof WordRoots !== 'undefined' ? WordRoots.length : 0;
    return total > 0 ? Math.round((mastered / total) * 100) : 0;
  },
  
  // 重置所有进度
  resetAll: function() {
    try {
      localStorage.removeItem(this.KEYS.PROGRESS);
      localStorage.removeItem(this.KEYS.MASTERY);
      localStorage.removeItem(this.KEYS.LAST_VISIT);
    } catch (e) {
      console.error('Failed to reset progress:', e);
    }
  },
  
  // 导出进度数据
  exportData: function() {
    return {
      progress: this.getProgress(),
      mastery: this.getMastery(),
      exportDate: new Date().toISOString()
    };
  },
  
  // 导入进度数据
  importData: function(data) {
    try {
      if (data.progress) {
        localStorage.setItem(this.KEYS.PROGRESS, JSON.stringify(data.progress));
      }
      if (data.mastery) {
        localStorage.setItem(this.KEYS.MASTERY, JSON.stringify(data.mastery));
      }
    } catch (e) {
      console.error('Failed to import data:', e);
      return false;
    }
    return true;
  }
};

// 初始化最后访问时间
try {
  const lastVisit = localStorage.getItem(StorageManager.KEYS.LAST_VISIT);
  if (!lastVisit) {
    localStorage.setItem(StorageManager.KEYS.LAST_VISIT, Date.now().toString());
  }
} catch (e) {
  console.error('Failed to initialize last visit:', e);
}
