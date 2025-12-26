import React from 'react';
import { WorkItem } from '../services/WorkItemService';
import { WorkItemCard } from './WorkItemCard';

interface WorkItemListProps {
  workItems: WorkItem[];
  onEdit: (workItem: WorkItem) => void;
  onDelete: (id: string) => void;
}

export const WorkItemList: React.FC<WorkItemListProps> = ({
  workItems,
  onEdit,
  onDelete,
}) => {
  if (workItems.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '40px',
        color: '#999',
      }}>
        タスクがありません。新しいタスクを作成してください。
      </div>
    );
  }

  return (
    <div>
      {workItems.map((workItem) => (
        <WorkItemCard
          key={workItem.id}
          workItem={workItem}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};


