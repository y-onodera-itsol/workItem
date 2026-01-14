import React, { useState, useEffect } from 'react';
import { WorkItemService, WorkItem } from './services/WorkItemService';
import { WorkItemList } from './components/WorkItemList';
import { WorkItemForm } from './components/WorkItemForm';

const workItemService = new WorkItemService();

function App() {
  const [workItems, setWorkItems] = useState<WorkItem[]>([]);
  const [editingWorkItem, setEditingWorkItem] = useState<WorkItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadWorkItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const items = await workItemService.getAll();
      setWorkItems(items);
    } catch (err) {
      setError('タスクの読み込みに失敗しました');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorkItems();
  }, []);

  const handleCreate = async (title: string, description: string) => {
    try {
      setError(null);
      await workItemService.create(title, description);
      await loadWorkItems();
    } catch (err) {
      setError('タスクの作成に失敗しました');
      console.error(err);
    }
  };

  const handleUpdate = async (title: string, description: string) => {
    if (!editingWorkItem) return;
    try {
      setError(null);
      await workItemService.update(editingWorkItem.id, title, description);
      setEditingWorkItem(null);
      await loadWorkItems();
    } catch (err) {
      setError('タスクの更新に失敗しました');
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('このタスクを削除しますか？')) {
      return;
    }
    try {
      setError(null);
      await workItemService.delete(id);
      await loadWorkItems();
    } catch (err) {
      setError('タスクの削除に失敗しました');
      console.error(err);
    }
  };

  const handleEdit = (workItem: WorkItem) => {
    setEditingWorkItem(workItem);
  };

  const handleCancelEdit = () => {
    setEditingWorkItem(null);
  };

  const handleSubmit = (title: string, description: string) => {
    if (editingWorkItem) {
      handleUpdate(title, description);
    } else {
      handleCreate(title, description);
    }
  };

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      <h1 style={{
        textAlign: 'center',
        color: '#333',
        marginBottom: '30px',
      }}>
        タスク管理
      </h1>

      {error && (
        <div style={{
          backgroundColor: '#f8d7da',
          color: '#721c24',
          padding: '12px',
          borderRadius: '4px',
          marginBottom: '20px',
          border: '1px solid #f5c6cb',
        }}>
          {error}
        </div>
      )}

      <WorkItemForm
        workItem={editingWorkItem}
        onSubmit={handleSubmit}
        onCancel={handleCancelEdit}
      />

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
          読み込み中...
        </div>
      ) : (
        <WorkItemList
          workItems={workItems}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default App;


