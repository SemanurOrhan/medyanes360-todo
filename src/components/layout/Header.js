import React from 'react';

const Header = () => {
  return (
    <header className="bg-surface border-b border-gray-100 py-6 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h1 className="text-xl md:text-2xl font-medium text-text-primary">Görevlerim</h1>
        </div>
        
        <button 
          className="flex items-center px-4 py-2 bg-primary hover:bg-secondary transition-colors duration-200 text-white rounded-lg font-medium text-sm"
          onClick={() => window.dispatchEvent(new CustomEvent('openTaskModal', { detail: { mode: 'add' } }))}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Yeni Görev Ekle
        </button>
      </div>
    </header>
  );
}

export default Header;