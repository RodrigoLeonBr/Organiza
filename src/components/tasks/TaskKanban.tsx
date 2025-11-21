import React, { useEffect } from 'react';
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    useDroppable,
} from '@dnd-kit/core';
import type {
    DragStartEvent,
    DragEndEvent,
    DragOverEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useTaskStore } from '../../store/taskStore';
import { TaskCard } from './TaskCard';
import { Plus } from 'lucide-react';
import type { Task } from '../../types';

interface ColumnProps {
    id: string;
    title: string;
    tasks: Task[];
    onAddTask?: () => void;
}

const Column: React.FC<ColumnProps> = ({ id, title, tasks, onAddTask }) => {
    const { setNodeRef, isOver } = useDroppable({
        id,
    });

    return (
        <div
            ref={setNodeRef}
            className={`flex flex-col h-full min-w-[300px] bg-slate-50/50 rounded-xl p-4 border border-slate-200/60 transition-colors ${
                isOver ? 'bg-blue-50 border-blue-300' : ''
            }`}
        >
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-700">{title}</h3>
                    <span className="bg-slate-200 text-slate-600 text-xs px-2 py-0.5 rounded-full font-medium">
                        {tasks.length}
                    </span>
                </div>
                {onAddTask && (
                    <button
                        onClick={onAddTask}
                        className="text-slate-400 hover:text-slate-600 hover:bg-slate-200 p-1 rounded transition-colors"
                    >
                        <Plus size={18} />
                    </button>
                )}
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-slate-200">
                <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
                    {tasks.map((task) => (
                        <SortableTaskCard key={task.id} task={task} />
                    ))}
                </SortableContext>
                {tasks.length === 0 && (
                    <div className="h-24 border-2 border-dashed border-slate-200 rounded-lg flex items-center justify-center text-slate-400 text-sm">
                        Solte tarefas aqui
                    </div>
                )}
            </div>
        </div>
    );
};

interface SortableTaskCardProps {
    task: Task;
}

const SortableTaskCard: React.FC<SortableTaskCardProps> = ({ task }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
            <TaskCard task={task} />
        </div>
    );
};

interface TaskKanbanProps {
    onAddTask?: (status: Task['status']) => void;
    onEditTask?: (task: Task) => void;
}

export const TaskKanban: React.FC<TaskKanbanProps> = ({ onAddTask }) => {
    const { tasks, fetchTasks, updateTaskStatus, reorderTasks } = useTaskStore();
    const [activeId, setActiveId] = React.useState<string | null>(null);
    const [columns, setColumns] = React.useState<Record<string, Task[]>>({
        pending: [],
        in_progress: [],
        completed: [],
    });

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    useEffect(() => {
        setColumns({
            pending: tasks.filter((t) => t.status === 'pending'),
            in_progress: tasks.filter((t) => t.status === 'in_progress'),
            completed: tasks.filter((t) => t.status === 'completed'),
        });
    }, [tasks]);

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragOver = (_event: DragOverEvent) => {
        // Visual feedback is handled by useDroppable isOver
        // Status update will happen on drag end
    };

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveId(null);

        if (!over) return;

        const activeId = active.id as string;
        const overId = over.id as string;

        const activeTask = tasks.find((t) => t.id === activeId);
        if (!activeTask) return;

        // Check if dropped on a column
        const columnStatuses: Task['status'][] = ['pending', 'in_progress', 'completed'];
        
        if (columnStatuses.includes(overId as Task['status'])) {
            // Dropped on a column - update status
            const newStatus = overId as Task['status'];
            if (activeTask.status !== newStatus) {
                await updateTaskStatus(activeId, newStatus);
            }
        } else {
            // Reorder within same column
            const overTask = tasks.find((t) => t.id === overId);
            if (overTask && activeTask.status === overTask.status) {
                const columnTasks = columns[activeTask.status] || [];
                const oldIndex = columnTasks.findIndex((t) => t.id === activeId);
                const newIndex = columnTasks.findIndex((t) => t.id === overId);

                if (oldIndex !== newIndex && oldIndex !== -1 && newIndex !== -1) {
                    const newTasks = arrayMove(columnTasks, oldIndex, newIndex);
                    const reorderedTasks = newTasks.map((task, index) => ({
                        id: task.id,
                        position: index,
                    }));
                    await reorderTasks(reorderedTasks);
                }
            }
        }
    };

    const activeTask = activeId ? tasks.find((t) => t.id === activeId) : null;

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
        >
            <div className="flex-1 overflow-x-auto">
                <div className="flex gap-6 h-full pb-4 min-w-max">
                    <Column
                        id="pending"
                        title="A Fazer"
                        tasks={columns.pending}
                        onAddTask={() => onAddTask?.('pending')}
                    />
                    <Column
                        id="in_progress"
                        title="Em Progresso"
                        tasks={columns.in_progress}
                        onAddTask={() => onAddTask?.('in_progress')}
                    />
                    <Column
                        id="completed"
                        title="Concluído"
                        tasks={columns.completed}
                        onAddTask={() => onAddTask?.('completed')}
                    />
                </div>
            </div>

            <DragOverlay>
                {activeTask ? (
                    <div style={{ opacity: 0.8 }}>
                        <TaskCard task={activeTask} />
                    </div>
                ) : null}
            </DragOverlay>
        </DndContext>
    );
};

