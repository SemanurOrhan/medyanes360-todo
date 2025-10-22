import React from 'react';

const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-800';
    case 'inProgress':
      return 'bg-blue-100 text-blue-800';
    default:
      return 'bg-yellow-100 text-yellow-800';
  }
}

const getStatusText = (status) => {
  switch (status) {
    case 'completed':
      return 'Tamamlandı';
    case 'inProgress':
      return 'Devam Ediyor';
    default:
      return 'Yapılacak';
  }
}

const TaskCard = ({ task, onEdit, onDelete }) => {
  const { id, title, description, status, createdAt } = task;
  
  // Format date
  const formattedDate = new Date(createdAt).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long'
  });
  
  return (
    <div className="bg-surface rounded-xl shadow-card border border-gray-100 p-4 hover:shadow-md transition-all duration-200 hover:translate-y-[-2px]">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-medium text-text-primary">{title}</h3>
        <div className="flex space-x-1">
          <button 
            className="text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-50"
            onClick={() => onEdit(id)}
            aria-label="Düzenle"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button 
            className="text-gray-400 hover:text-red-500 p-1 rounded-md hover:bg-gray-50"
            onClick={() => onDelete(id)}
            aria-label="Sil"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
      
      <p className="text-text-secondary text-sm mb-4 line-clamp-2">{description}</p>
      
      <div className="flex items-center justify-between">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeClass(status)}`}>
          {getStatusText(status)}
        </span>
        <span className="text-xs text-text-muted">{formattedDate}</span>
      </div>
    </div>
  );
}

export default TaskCard;