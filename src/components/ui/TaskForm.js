import React, { useState } from 'react';

const TaskForm = ({ task, onSave, onClose, mode = 'add' }) => {
  // Initialize the form state based on the task prop if in edit mode
  const [formData, setFormData] = useState({
    title: mode === 'edit' && task ? task.title || '' : '',
    description: mode === 'edit' && task ? task.description || '' : '',
    status: mode === 'edit' && task ? task.status || 'todo' : 'todo'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData, mode);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-auto bg-black bg-opacity-30 flex items-center justify-center animate-fadeIn">
      <div className="bg-surface rounded-2xl shadow-lg max-w-md w-full p-6 transform transition-all ease-in-out duration-300 animate-scaleIn">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-medium text-text-primary">
            {mode === 'add' ? 'Yeni Görev Ekle' : 'Görevi Düzenle'}
          </h2>
          <button 
            className="text-gray-400 hover:text-gray-600"
            onClick={onClose}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1" htmlFor="title">
              Başlık
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder="Görev başlığı"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1" htmlFor="description">
              Açıklama
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary min-h-[100px]"
              placeholder="Görev açıklaması"
            ></textarea>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1" htmlFor="status">
              Durum
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            >
              <option value="todo">Yapılacak</option>
              <option value="inProgress">Devam Ediyor</option>
              <option value="completed">Tamamlandı</option>
            </select>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-200 text-sm font-medium"
              onClick={onClose}
            >
              İptal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary hover:bg-secondary transition-colors duration-200 text-white rounded-lg text-sm font-medium"
            >
              {mode === 'add' ? 'Ekle' : 'Kaydet'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;