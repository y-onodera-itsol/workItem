import React from 'react';
import { WorkItem } from '../services/WorkItemService';

interface WorkItemCardProps {
  workItem: WorkItem;
  onEdit: (workItem: WorkItem) => void;
  onDelete: (id: string) => void;
}

export const WorkItemCard: React.FC<WorkItemCardProps> = ({
  workItem,
  onEdit,
  onDelete,
}) => {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '12px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    }}>
      <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>
        {workItem.title}
      </h3>
      <p style={{ margin: '0 0 12px 0', color: '#666', fontSize: '14px' }}>
        {workItem.description || '説明なし'}
      </p>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        fontSize: '12px',
        color: '#999',
        marginBottom: '12px'
      }}>
        <span>作成: {new Date(workItem.createdAt).toLocaleString('ja-JP')}</span>
        <span>更新: {new Date(workItem.updatedAt).toLocaleString('ja-JP')}</span>
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={() => onEdit(workItem)}
          style={{
            padding: '6px 12px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          編集
        </button>
        <button
          onClick={() => onDelete(workItem.id)}
          style={{
            padding: '6px 12px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          削除
        </button>
      </div>
    </div>
  );
};


