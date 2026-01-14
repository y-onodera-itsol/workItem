export interface WorkItem {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

const API_BASE_URL = 'http://localhost:3001/api';

export class WorkItemService {
  async getAll(): Promise<WorkItem[]> {
    const response = await fetch(`${API_BASE_URL}/workitems`);
    if (!response.ok) {
      throw new Error('Failed to fetch work items');
    }
    return response.json();
  }

  async getById(id: string): Promise<WorkItem> {
    const response = await fetch(`${API_BASE_URL}/workitems/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch work item');
    }
    return response.json();
  }

  async create(title: string, description: string): Promise<WorkItem> {
    const response = await fetch(`${API_BASE_URL}/workitems`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, description }),
    });
    if (!response.ok) {
      throw new Error('Failed to create work item');
    }
    return response.json();
  }

  async update(id: string, title: string, description: string): Promise<WorkItem> {
    const response = await fetch(`${API_BASE_URL}/workitems/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, description }),
    });
    if (!response.ok) {
      throw new Error('Failed to update work item');
    }
    return response.json();
  }

  async delete(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/workitems/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete work item');
    }
  }
}


