import React, { useEffect, useState } from "react";
import { Plus, Trash2, Edit2, CheckCircle2, Circle } from "lucide-react";
import Modal from "../components/common/Modal";
import Button from "../components/common/Button";
import apiService from "../services/apiService";

const BoardDetail = ({ boardId }) => {
    const [todos, setTodos] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editTodo, setEditTodo] = useState(null);
    const [taskTitle, setTaskTitle] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadTodos = async () => {
            try {
                await fetchTodos();
            } catch (e) {
                console.error(e);
            }
        };

        void loadTodos();
    }, [boardId]);

    const fetchTodos = async () => {
        setLoading(true);
        try {
            const data = await apiService.getTodos(boardId);
            setTodos(data);
        } catch {
            alert("Failed to load tasks");
        } finally {
            setLoading(false);
        }
    };

    const handleSaveTask = async (e) => {
        e.preventDefault();
        try {
            if (editTodo) {
                // optional: update todo API
            } else {
                await apiService.createTodo(boardId, taskTitle);
            }
            await fetchTodos();
            closeModal();
        } catch {
            alert("Failed to save task");
        }
    };

    const toggleTodo = async (todo) => {
        try {
            setTodos(todos.map(t =>
                t.id === todo.id ? { ...t, completed: !t.completed } : t
            ));
        } catch {
            alert("Update failed");
        }
    };

    const deleteTodo = async (todoId) => {
        try {
            setTodos(todos.filter(t => t.id !== todoId));
        } catch {
            alert("Delete failed");
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditTodo(null);
        setTaskTitle("");
    };

    if (loading) return <p className="text-center">Loading tasks...</p>;

    return (
        <div className="max-w-3xl mx-auto">
            <div className="flex justify-between mb-8">
                <h2 className="text-3xl font-black">Tasks</h2>
                <Button icon={Plus} onClick={() => setIsModalOpen(true)}>
                    Add Task
                </Button>
            </div>

            {todos.length === 0 ? (
                <p className="text-center text-slate-400">No tasks yet</p>
            ) : (
                <div className="space-y-3">
                    {todos.map(todo => (
                        <div
                            key={todo.id}
                            className="flex items-center gap-4 bg-white p-4 rounded-xl border"
                        >
                            <button onClick={() => toggleTodo(todo)}>
                                {todo.completed
                                    ? <CheckCircle2 className="text-green-500" />
                                    : <Circle className="text-slate-300" />}
                            </button>

                            <span className={todo.completed ? "line-through text-slate-400" : ""}>
                                {todo.title}
                            </span>

                            <div className="ml-auto flex gap-2">
                                <Edit2 onClick={() => {
                                    setEditTodo(todo);
                                    setTaskTitle(todo.title);
                                    setIsModalOpen(true);
                                }} />
                                <Trash2 onClick={() => deleteTodo(todo.id)} />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                title={editTodo ? "Edit Task" : "Add Task"}
            >
                <form onSubmit={handleSaveTask} className="space-y-4">
                    <input
                        required
                        className="w-full border px-4 py-2 rounded"
                        value={taskTitle}
                        onChange={(e) => setTaskTitle(e.target.value)}
                        placeholder="Task title"
                    />
                    <Button type="submit" className="w-full">
                        Save
                    </Button>
                </form>
            </Modal>
        </div>
    );
};

export default BoardDetail;
