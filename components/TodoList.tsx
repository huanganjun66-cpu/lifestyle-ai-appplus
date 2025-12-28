
import React from 'react';
import { type Todo } from '../types';
import SquareIcon from './icons/SquareIcon';
import CheckIcon from './icons/CheckIcon';
import Sapling from './Sapling';

interface TodoListProps {
  todos: Todo[];
  onToggleTodo: (id: number) => void;
  loading: boolean;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggleTodo, loading }) => {

  const completedCount = todos.filter(todo => todo.completed).length;

  const renderSkeleton = () => (
    <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="flex items-center space-x-4 p-4 bg-neutral-200/50 rounded-lg animate-pulse">
            <div className="w-6 h-6 bg-neutral-300 rounded"></div>
            <div className="h-4 bg-neutral-300 rounded w-3/4"></div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="p-4 md:p-6 bg-neutral-100/60 rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-medium text-neutral-700">今日执行</h2>
        <Sapling growthStage={completedCount} />
      </div>
      {loading ? renderSkeleton() : (
        <div className="space-y-3">
          {todos.map((todo) => (
            <div
              key={todo.id}
              onClick={() => onToggleTodo(todo.id)}
              className="flex items-center p-3.5 bg-white/70 rounded-lg cursor-pointer hover:bg-white transition-colors"
            >
              <div className="w-6 h-6 mr-4 text-neutral-400">
                {todo.completed ? <CheckIcon /> : <SquareIcon />}
              </div>
              <span
                className={`text-lg ${
                  todo.completed ? 'text-neutral-400 line-through' : 'text-neutral-800'
                }`}
              >
                {todo.text}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TodoList;
