import { useContext, useEffect, useState } from "react";
import { Authcontext } from "../context/Authcontext";
import { deletetask, fetchtask, createtask, edittask } from "@/services/taskService";
import { useTheme } from "../context/ThemeContext";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Trash2, Edit2, Save, X, LogOut, Loader2, CheckCircle2, Clock, Moon, Sun } from "lucide-react";

const Tasks = () => {
    const { user, logout } = useContext(Authcontext);
    const { isDark, toggleTheme } = useTheme();
    
    const [tasks, settasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [taskname, settaskname] = useState('');
    
    // Edit State
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState("");

    const formatDate = (dateString) => {
        if (!dateString) return "Just now";
        return new Date(dateString).toLocaleString('en-US', {
            month: 'short', 
            day: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit'
        });
    };

    // Load Tasks
    useEffect(() => {
        if (!user || !user.token) return;
        const loadTasks = async () => {
            try {
                const data = await fetchtask(user.token);
                settasks(data);
            } catch (error) {
                toast.error("Failed to load tasks");
            } finally {
                setLoading(false);
            }
        };
        loadTasks();
    }, [user]);

    // Handlers
    const handleadd = async (e) => {
        e.preventDefault();
        if (!taskname.trim()) {
            toast.warning("Task name cannot be empty");
            return;
        }
        try {
            const newTask = await createtask(taskname, user.token);
            // Ensure createdAt exists for optimistic update if backend doesn't send it immediately
            if (!newTask.createdAt) newTask.createdAt = new Date().toISOString();
            
            settasks((prev) => [...prev, newTask]);
            settaskname("");
            toast.success("Task added successfully");
        } catch (error) {
            console.error(error);
            toast.error("Could not add task");
        }
    };

    const handledel = async (id) => {
        try {
            await deletetask(id, user.token);
            settasks((prev) => prev.filter((t) => t._id !== id));
            toast.info("Task deleted");
        } catch (error) {
            toast.error("Could not delete task");
        }
    };

    const startEdit = (task) => {
        setEditingId(task._id);
        setEditText(task.taskname);
    };

    const handleUpdate = async (id) => {
        if (!editText.trim()) {
            toast.warning("Task name cannot be empty");
            return;
        }
        try {
            const updatedTask = await edittask(id, editText, user.token);
            settasks(prev => prev.map(t => (t._id === id ? { ...updatedTask, createdAt: t.createdAt } : t)));
            setEditingId(null);
            setEditText("");
            toast.success("Task updated");
        } catch (error) {
            toast.error("Could not update task");
        }
    };

    if (loading) {
        return (
            <div className={`min-h-screen flex items-center justify-center transition-all duration-500 ${
                isDark ? "bg-slate-950" : "bg-blue-50"
            }`}>
                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
            </div>
        );
    }

    return (
        <div className={`min-h-screen transition-all duration-500 ${
            isDark 
                ? "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" 
                : "bg-gradient-to-br from-blue-50 via-white to-purple-50"
        }`}>
            {/* Decorative Elements - Hidden on mobile for better performance */}
            <div className="hidden sm:block absolute inset-0 overflow-hidden pointer-events-none">
                <div className={`absolute top-20 right-20 w-96 h-96 rounded-full blur-3xl opacity-10 ${
                    isDark ? "bg-blue-500" : "bg-blue-300"
                }`} />
                <div className={`absolute bottom-20 left-20 w-96 h-96 rounded-full blur-3xl opacity-10 ${
                    isDark ? "bg-purple-500" : "bg-purple-300"
                }`} />
            </div>

            {/* Mobile-Optimized Header */}
            <div className={`relative backdrop-blur-sm border-b ${
                isDark ? "bg-slate-900/50 border-slate-800/50" : "bg-white/50 border-slate-200/50"
            }`}>
                <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`p-2 sm:p-3 rounded-lg sm:rounded-xl ${
                                isDark 
                                    ? "bg-gradient-to-br from-blue-600 to-blue-500" 
                                    : "bg-gradient-to-br from-blue-600 to-purple-600"
                            }`}>
                                <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={2} />
                            </div>
                            <div>
                                <h1 className={`text-lg sm:text-2xl font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                                    TaskFlow
                                </h1>
                                <p className={`text-xs sm:text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                                    {user.name}
                                </p>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                            <button
                                onClick={toggleTheme}
                                className={`p-2 sm:p-3 rounded-lg sm:rounded-xl transition-all duration-300 ${
                                    isDark
                                        ? "bg-slate-800 hover:bg-slate-700 text-yellow-400 border border-slate-700"
                                        : "bg-white hover:bg-gray-50 text-slate-700 shadow-sm border border-slate-200"
                                }`}
                            >
                                {isDark ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
                            </button>
                            
                            <Button
                                onClick={logout}
                                variant="outline"
                                size="sm"
                                className={`gap-1.5 sm:gap-2 rounded-lg sm:rounded-xl text-xs sm:text-sm h-8 sm:h-10 px-3 sm:px-4 ${
                                    isDark
                                        ? "border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200"
                                        : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                                }`}
                            >
                                <LogOut className="w-3 h-3 sm:w-4 sm:h-4" />
                                <span className="hidden sm:inline">Logout</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
                <Card className={`backdrop-blur-xl transition-all duration-500 border-0 overflow-hidden ${
                    isDark
                        ? "bg-slate-900/40 shadow-2xl shadow-blue-500/5"
                        : "bg-white/70 shadow-2xl shadow-purple-500/10"
                }`}>
                    <div className={`absolute inset-0 rounded-lg ${
                        isDark 
                            ? "bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5" 
                            : "bg-gradient-to-br from-blue-400/5 via-transparent to-purple-400/5"
                    } pointer-events-none`} />

                    <CardContent className="relative p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8">
                        {/* Add Task Form - Mobile Optimized */}
                        <form onSubmit={handleadd} className="flex flex-col sm:flex-row gap-3">
                            <Input 
                                type="text" 
                                placeholder="What needs to be done?" 
                                value={taskname}
                                onChange={(e)=>settaskname(e.target.value)}
                                className={`flex-1 h-11 sm:h-12 rounded-xl transition-all text-base ${
                                    isDark 
                                        ? "bg-slate-800/50 border-slate-700/50 text-slate-100 placeholder:text-slate-500 focus:border-blue-500/50 focus:ring-blue-500/20" 
                                        : "bg-white/50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500/20"
                                }`}
                            />
                            <Button 
                                type="submit" 
                                className={`h-11 sm:h-12 px-6 rounded-xl font-medium transition-all duration-300 w-full sm:w-auto ${
                                    isDark
                                        ? "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white shadow-lg shadow-blue-500/30"
                                        : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-purple-500/30"
                                }`}
                            >
                                <Plus className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                                Add Task
                            </Button>
                        </form>

                        {/* Task Count */}
                        <div className={`flex items-center justify-between px-1 sm:px-2 ${
                            isDark ? "text-slate-400" : "text-slate-600"
                        }`}>
                            <span className="text-sm font-medium">
                                {tasks.length === 0 ? "No tasks" : `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'}`}
                            </span>
                        </div>

                        {/* Task List - Mobile Optimized */}
                        <div className="space-y-3">
                            {tasks.length === 0 ? (
                                <div className="text-center py-12 sm:py-16">
                                    <div className={`inline-flex p-3 sm:p-4 rounded-2xl mb-4 ${
                                        isDark ? "bg-slate-800/50" : "bg-slate-100/50"
                                    }`}>
                                        <CheckCircle2 className={`w-10 h-10 sm:w-12 sm:h-12 ${
                                            isDark ? "text-slate-600" : "text-slate-300"
                                        }`} strokeWidth={1.5} />
                                    </div>
                                    <p className={`text-base sm:text-lg font-medium ${
                                        isDark ? "text-slate-400" : "text-slate-500"
                                    }`}>
                                        No tasks yet
                                    </p>
                                    <p className={`text-sm mt-1 px-4 ${
                                        isDark ? "text-slate-500" : "text-slate-400"
                                    }`}>
                                        Add your first task above to get started
                                    </p>
                                </div>
                            ) : (
                                tasks.map(task => (
                                    <div 
                                        key={task._id} 
                                        className={`group p-4 sm:p-5 rounded-xl border transition-all duration-200 ${
                                            isDark 
                                                ? "bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/50 hover:border-slate-600/50" 
                                                : "bg-white/50 border-slate-200/50 hover:bg-white/80 hover:border-slate-300/50 hover:shadow-md"
                                        }`}
                                    >
                                        {editingId === task._id ? (
                                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
                                                <Input
                                                    value={editText}
                                                    onChange={(e) => setEditText(e.target.value)}
                                                    className={`flex-1 h-10 rounded-lg text-base ${
                                                        isDark 
                                                            ? "bg-slate-900/50 border-slate-600/50" 
                                                            : "bg-white border-slate-200"
                                                    }`}
                                                    autoFocus
                                                />
                                                <div className="flex gap-2">
                                                    <Button 
                                                        size="sm" 
                                                        onClick={() => handleUpdate(task._id)}
                                                        className="flex-1 sm:flex-none h-10 px-4 rounded-lg bg-green-600 hover:bg-green-700 text-white"
                                                    >
                                                        <Save className="w-4 h-4 mr-1.5" />
                                                        Save
                                                    </Button>
                                                    <Button 
                                                        size="sm" 
                                                        variant="ghost" 
                                                        onClick={() => setEditingId(null)}
                                                        className={`flex-1 sm:flex-none h-10 px-4 rounded-lg ${
                                                            isDark ? "hover:bg-slate-700" : "hover:bg-slate-100"
                                                        }`}
                                                    >
                                                        <X className="w-4 h-4 mr-1.5" />
                                                        Cancel
                                                    </Button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex items-start sm:items-center justify-between gap-3 sm:gap-4">
                                                <div className="flex-1 space-y-1 min-w-0">
                                                    <p className={`text-base sm:text-lg font-medium break-words ${
                                                        isDark ? "text-slate-100" : "text-slate-900"
                                                    }`}>
                                                        {task.taskname}
                                                    </p>
                                                    <div className={`flex items-center gap-1.5 text-xs ${
                                                        isDark ? "text-slate-500" : "text-slate-400"
                                                    }`}>
                                                        <Clock className="w-3 h-3 flex-shrink-0" />
                                                        <span className="truncate">{formatDate(task.createdAt)}</span>
                                                    </div>
                                                </div>
                                                <div className="flex sm:opacity-100 sm:group-hover:opacity-100 items-center gap-1.5 sm:gap-2 flex-shrink-0">
                                                    <Button 
                                                        size="sm" 
                                                        variant="ghost" 
                                                        onClick={() => startEdit(task)}
                                                        className={`h-9 w-9 p-0 rounded-lg ${
                                                            isDark 
                                                                ? "hover:bg-slate-700 hover:text-blue-400" 
                                                                : "hover:bg-blue-50 hover:text-blue-600"
                                                        }`}
                                                    >
                                                        <Edit2 className="w-4 h-4" />
                                                    </Button>
                                                    <Button 
                                                        size="sm" 
                                                        variant="ghost" 
                                                        onClick={() => handledel(task._id)}
                                                        className={`h-9 w-9 p-0 rounded-lg ${
                                                            isDark 
                                                                ? "hover:bg-slate-700 hover:text-red-400" 
                                                                : "hover:bg-red-50 hover:text-red-600"
                                                        }`}
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Tasks;