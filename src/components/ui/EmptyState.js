import React from 'react';

const EmptyState = ({ onAddTask }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-32 h-32 mb-6 text-gray-300">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      </div>
      <h3 className="text-xl font-medium text-text-primary mb-2">Henüz göreviniz yok</h3>
      <p className="text-text-secondary mb-6 max-w-sm">Yeni bir görev ekleyerek planlamanıza başlayabilirsiniz.</p>
      <button 
        className="flex items-center px-4 py-2 bg-primary hover:bg-secondary transition-colors duration-200 text-white rounded-lg font-medium text-sm"
        onClick={onAddTask}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        Görev Ekle
      </button>
    </div>
  );
}

export default EmptyState;