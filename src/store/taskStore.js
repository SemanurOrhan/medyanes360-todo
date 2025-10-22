import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

// UUID paketini kullanacağız, basit ID oluşturucuya ihtiyaç yok

const useTaskStore = create((set) => ({
  tasks: [],
  isLoading: false,
  error: null,
  
  // Toast bildirimleri için state yönetimi
  toasts: [],
  addToast: (message, type = 'info') => set((state) => ({
    toasts: [...state.toasts, { 
      id: uuidv4(),
      message, 
      type 
    }]
  })),
  removeToast: (id) => set((state) => ({
    toasts: state.toasts.filter(toast => toast.id !== id)
  })),
  
  // Modal yönetimi
  modal: {
    isOpen: false,
    mode: 'add', // 'add' | 'edit'
    currentTask: null
  },
  openModal: (mode = 'add', task = null) => set({
    modal: {
      isOpen: true,
      mode,
      currentTask: task
    }
  }),
  closeModal: () => set({
    modal: {
      isOpen: false,
      mode: 'add',
      currentTask: null
    }
  }),

  // Task CRUD işlemleri
  fetchTasks: async () => {
    set({ isLoading: true, error: null });
    try {
      // Gerçek uygulamada burada API'den veri çekeceksiniz
      // Örnek olarak localStorage'dan alabilirsiniz:
      const savedTasks = localStorage.getItem('tasks');
      const tasks = savedTasks ? JSON.parse(savedTasks) : [];
      
      // Simüle edilmiş bir gecikme
      await new Promise(resolve => setTimeout(resolve, 500));
      
      set({ tasks, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
      console.error("Tasks fetching error:", error);
    }
  },
  
  addTask: async (taskData) => {
    set({ isLoading: true, error: null });
    try {
      const newTask = {
        id: uuidv4(),
        ...taskData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      // API çağrısı yerine direkt state güncellemesi
      set(state => {
        const updatedTasks = [...state.tasks, newTask];
        
        // localStorage'a kaydetme (opsiyonel)
        localStorage.setItem('tasks', JSON.stringify(updatedTasks));
        
        return { 
          tasks: updatedTasks, 
          isLoading: false,
          modal: {
            ...state.modal,
            isOpen: false
          }
        };
      });
      
      // Başarı bildirimi ekle
      set(state => ({ 
        toasts: [...state.toasts, {
          id: uuidv4(),
          message: 'Görev başarıyla eklendi.',
          type: 'success'
        }]
      }));
    } catch (error) {
      set({ error: error.message, isLoading: false });
      console.error("Task adding error:", error);
      
      // Hata bildirimi ekle
      set(state => ({ 
        toasts: [...state.toasts, {
          id: uuidv4(),
          message: 'Görev eklenirken bir hata oluştu.',
          type: 'error'
        }]
      }));
    }
  },
  
  updateTask: async (id, taskData) => {
    set({ isLoading: true, error: null });
    try {
      set(state => {
        const updatedTasks = state.tasks.map(task => 
          task.id === id 
            ? { 
                ...task, 
                ...taskData, 
                updatedAt: new Date().toISOString() 
              } 
            : task
        );
        
        // localStorage'a kaydetme (opsiyonel)
        localStorage.setItem('tasks', JSON.stringify(updatedTasks));
        
        return { 
          tasks: updatedTasks, 
          isLoading: false,
          modal: {
            ...state.modal,
            isOpen: false
          }
        };
      });
      
      // Başarı bildirimi ekle
      set(state => ({ 
        toasts: [...state.toasts, {
          id: uuidv4(),
          message: 'Görev başarıyla güncellendi.',
          type: 'success'
        }]
      }));
    } catch (error) {
      set({ error: error.message, isLoading: false });
      console.error("Task updating error:", error);
      
      // Hata bildirimi ekle
      set(state => ({ 
        toasts: [...state.toasts, {
          id: uuidv4(),
          message: 'Görev güncellenirken bir hata oluştu.',
          type: 'error'
        }]
      }));
    }
  },
  
  deleteTask: async (id) => {
    set({ isLoading: true, error: null });
    try {
      set(state => {
        const updatedTasks = state.tasks.filter(task => task.id !== id);
        
        // localStorage'a kaydetme (opsiyonel)
        localStorage.setItem('tasks', JSON.stringify(updatedTasks));
        
        return { 
          tasks: updatedTasks, 
          isLoading: false 
        };
      });
      
      // Başarı bildirimi ekle
      set(state => ({ 
        toasts: [...state.toasts, {
          id: uuidv4(),
          message: 'Görev başarıyla silindi.',
          type: 'success'
        }]
      }));
    } catch (error) {
      set({ error: error.message, isLoading: false });
      console.error("Task deleting error:", error);
      
      // Hata bildirimi ekle
      set(state => ({ 
        toasts: [...state.toasts, {
          id: uuidv4(),
          message: 'Görev silinirken bir hata oluştu.',
          type: 'error'
        }]
      }));
    }
  }
}));

export default useTaskStore;