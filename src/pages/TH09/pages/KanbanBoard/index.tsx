/* eslint-disable no-param-reassign */
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Card, Tag } from 'antd';
import React, { useState } from 'react';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import type { DropResult } from 'react-beautiful-dnd';
import { useTasks } from '../../hooks/useTasks';
import type { Task } from '../../hooks/useTasks';
import TaskForm from '../TaskList/components/TaskForm';

const columns = {
  todo: { id: 'todo', title: 'Cần làm', color: '#faad14' },
  'in-progress': { id: 'in-progress', title: 'Đang làm', color: '#722ed1' },
  completed: { id: 'completed', title: 'Hoàn thành', color: '#52c41a' },
};

const KanbanBoard: React.FC = () => {
  const { tasks, updateTask, addTask, deleteTask, moveTask } = useTasks();
  const [formVisible, setFormVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const tasksByStatus = {
    todo: tasks.filter((t) => t.status === 'todo'),
    'in-progress': tasks.filter((t) => t.status === 'in-progress'),
    completed: tasks.filter((t) => t.status === 'completed'),
  };

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }
    moveTask(draggableId, destination.droppableId as Task['status']);
  };

  const handleAddTask = (task: Omit<Task, 'id' | 'status'>) => {
    if (editingTask) {
      updateTask(editingTask.id, task);
    } else {
      addTask(task);
    }
    setFormVisible(false);
    setEditingTask(null);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setFormVisible(true);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case ' Cao':
        return 'red';
      case 'Trung bình':
        return 'orange';
      case 'Thấp':
        return 'green';
      default:
        return 'default';
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 16, textAlign: 'right' }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingTask(null);
            setFormVisible(true);
          }}
        >
          Thêm task
        </Button>
      </div>
      <DragDropContext onDragEnd={handleDragEnd}>
        <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 16 }}>
          {(Object.keys(columns) as (keyof typeof columns)[]).map((columnId) => (
            <div
              key={columnId}
              style={{
                minWidth: 300,
                flex: 1,
                background: '#f5f5f5',
                borderRadius: 8,
                padding: 16,
              }}
            >
              <h3
                style={{
                  marginBottom: 16,
                  color: columns[columnId].color,
                  fontWeight: 'bold',
                }}
              >
                {columns[columnId].title} ({tasksByStatus[columnId].length})
              </h3>
              <Droppable droppableId={columnId}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    style={{ minHeight: 400 }}
                  >
                    {tasksByStatus[columnId].map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(dragProvided) => (
                          <div
                            ref={dragProvided.innerRef}
                            {...dragProvided.draggableProps}
                            {...dragProvided.dragHandleProps}
                            style={{
                              marginBottom: 8,
                              ...dragProvided.draggableProps.style,
                            }}
                          >
                            <Card
                              size="small"
                              actions={[
                                <EditOutlined
                                  key="edit"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEditTask(task);
                                  }}
                                />,
                                <DeleteOutlined
                                  key="delete"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    deleteTask(task.id);
                                  }}
                                />,
                              ]}
                            >
                              <div style={{ fontWeight: 'bold' }}>{task.title}</div>
                              <div style={{ color: '#888', fontSize: 12, marginTop: 4 }}>
                                {task.description}
                              </div>
                              <div style={{ marginTop: 8 }}>
                                <Tag color={getPriorityColor(task.priority)}>
                                  {task.priority}
                                </Tag>
                              </div>
                              <div style={{ marginTop: 4, fontSize: 12, color: '#888' }}>
                                Deadline: {task.deadline}
                              </div>
                            </Card>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
      <TaskForm
        visible={formVisible}
        onCancel={() => {
          setFormVisible(false);
          setEditingTask(null);
        }}
        onSubmit={handleAddTask}
        task={editingTask}
      />
    </div>
  );
};

export default KanbanBoard;