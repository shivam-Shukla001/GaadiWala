import { FolderSearch } from 'lucide-react';
import { Link } from 'react-router-dom';

const EmptyState = ({ 
  title = "No results found", 
  message = "We couldn't find any items matching your criteria.",
  actionText = "Clear filters",
  onAction,
  actionLink
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50">
      <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-zinc-400 mb-5 shadow-sm border border-zinc-100">
        <FolderSearch size={32} strokeWidth={1.5} />
      </div>
      <h3 className="text-xl font-bold text-zinc-900 mb-2">{title}</h3>
      <p className="text-zinc-500 max-w-md mx-auto mb-6">
        {message}
      </p>
      
      {actionLink ? (
        <Link 
          to={actionLink}
          className="px-6 py-2.5 bg-zinc-900 text-white rounded-xl font-medium hover:bg-zinc-800 transition-colors shadow-sm"
        >
          {actionText}
        </Link>
      ) : onAction ? (
        <button 
          onClick={onAction}
          className="px-6 py-2.5 bg-zinc-900 text-white rounded-xl font-medium hover:bg-zinc-800 transition-colors shadow-sm"
        >
          {actionText}
        </button>
      ) : null}
    </div>
  );
};

export default EmptyState;
