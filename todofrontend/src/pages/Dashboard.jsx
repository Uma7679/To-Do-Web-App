import React, { useEffect, useState } from "react";
import { Layout, Plus, Trash2, Edit2, ChevronRight } from "lucide-react";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import apiService from "../services/apiService";

const Dashboard = ({ onSelectBoard }) => {
    const [boards, setBoards] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editBoard, setEditBoard] = useState(null);
    const [form, setForm] = useState({ name: "" });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadBoards = async () => {
            try {
                await fetchBoards();
            } catch (err) {
                console.error(err);
            }
        };

        void loadBoards();
    }, []);



    const fetchBoards = async () => {
        setLoading(true);
        try {
            const data = await apiService.getBoards();
            setBoards(data);
        } catch (e) {
            console.error("Failed to fetch boards");
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            if (editBoard) {
                // optional: update board API
            } else {
                await apiService.createBoard(form.name);
            }
            await fetchBoards();
            closeModal();
        } catch (e) {
            alert("Failed to save board");
        }
    };

    const deleteBoard = async (e, boardId) => {
        e.stopPropagation();
        try {
            setBoards(boards.filter(b => b.id !== boardId));
        } catch {
            alert("Delete failed");
        }
    };

    const startEdit = (e, board) => {
        e.stopPropagation();
        setEditBoard(board);
        setForm({ name: board.name });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditBoard(null);
        setForm({ name: "" });
    };

    if (loading) {
        return <p className="text-center">Loading boards...</p>;
    }

    return (
        <div>
            <div className="flex justify-between mb-8">
                <div>
                    <h2 className="text-3xl font-black">Your Boards</h2>
                    <p className="text-slate-500">Manage your workspaces</p>
                </div>
                <Button icon={Plus} onClick={() => setIsModalOpen(true)}>
                    New Board
                </Button>
            </div>

            {boards.length === 0 ? (
                <p className="text-center text-slate-400">No boards yet</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {boards.map(board => (
                        <div
                            key={board.id}
                            onClick={() => onSelectBoard(board.id)}
                            className="bg-white p-6 rounded-2xl border hover:shadow cursor-pointer"
                        >
                            <div className="flex justify-between">
                                <Layout />
                                <div className="flex gap-2">
                                    <Edit2 onClick={(e) => startEdit(e, board)} />
                                    <Trash2 onClick={(e) => deleteBoard(e, board.id)} />
                                </div>
                            </div>
                            <h4 className="mt-4 font-bold">{board.name}</h4>
                            <div className="flex justify-end mt-4">
                                <ChevronRight />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <Modal isOpen={isModalOpen} onClose={closeModal} title="Create Board">
                <form onSubmit={handleSave} className="space-y-4">
                    <input
                        required
                        placeholder="Board name"
                        className="w-full border px-4 py-2 rounded"
                        value={form.name}
                        onChange={(e) => setForm({ name: e.target.value })}
                    />
                    <Button type="submit" className="w-full">
                        Save Board
                    </Button>
                </form>
            </Modal>
        </div>
    );
};

export default Dashboard;
