import React, { useEffect, useState } from "react";
// Inline Tailwind-styled SVG icons (no external icon library)
const Icon = ({ className, children, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);

const Search = (props) => (
  <Icon {...props}>
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </Icon>
);

const Plus = (props) => (
  <Icon {...props}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </Icon>
);

const X = (props) => (
  <Icon {...props}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </Icon>
);

const Check = (props) => (
  <Icon {...props}>
    <polyline points="20 6 9 17 4 12" />
  </Icon>
);

// Simple spinner icon
const Spinner = ({ className }) => (
  <svg className={`animate-spin ${className}`} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
    <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
  </svg>
);

const Sparkles = ({ className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <polygon points="12 3 13.8 8.2 19 10 13.8 11.8 12 17 10.2 11.8 5 10 10.2 8.2 12 3" />
    <polygon points="5 4 5.8 6.6 8.5 7.5 5.8 8.4 5 11 4.2 8.4 1.5 7.5 4.2 6.6 5 4" />
    <polygon points="19 13 19.7 15.1 21.8 15.8 19.7 16.5 19 18.6 18.3 16.5 16.2 15.8 18.3 15.1 19 13" />
  </svg>
);

const Zap = ({ className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10" />
  </svg>
);

const Clock = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="9" />
    <line x1="12" y1="7" x2="12" y2="12" />
    <line x1="12" y1="12" x2="16" y2="14" />
  </Icon>
);
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { listTodos, createTodo, updateTodo, deleteTodo as apiDeleteTodo } from "@/lib/api/todos";

export default function TaskManagerDashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [toast, setToast] = useState(null);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({ title: "", description: "", status: "todo" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingIds, setDeletingIds] = useState(new Set());
  const [filterStatus, setFilterStatus] = useState("all");

  // Load from API
  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const items = await listTodos();
        if (mounted) setTasks(items);
      } catch (e) {
        showToast(e.message || "Görevler yüklenemedi", "error");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    let active = true;
    const handle = setTimeout(async () => {
      setLoading(true);
      try {
        const items = await listTodos({ q: searchQuery || undefined, status: filterStatus === 'all' ? undefined : filterStatus });
        if (active) setTasks(items);
      } catch (e) {
        if (active) showToast(e.message || "Görevler yüklenemedi", "error");
      } finally {
        if (active) setLoading(false);
      }
    }, 300);
    return () => { active = false; clearTimeout(handle); };
  }, [searchQuery, filterStatus]);
  const filteredTasks = tasks; // Sunucu tarafında filtreleme kullanılıyor

  const openModal = (task) => {
    if (task) {
      setEditingTask(task);
      setFormData({ title: task.title, description: task.description, status: task.status });
    } else {
      setEditingTask(null);
      setFormData({ title: "", description: "", status: "todo" });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
    setFormData({ title: "", description: "", status: "todo" });
  };

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!formData.title.trim()) nextErrors.title = "Bu alanı doldurun";
    if (!formData.status) nextErrors.status = "Bu alanı doldurun";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    try {
      if (editingTask) {
        const updated = await updateTodo(editingTask.id, formData);
        setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
        showToast("Görev başarıyla güncellendi", "success");
      } else {
        const created = await createTodo(formData);
        setTasks((prev) => [created, ...prev]);
        showToast("Görev başarıyla oluşturuldu", "success");
      }
    } catch (e) {
      showToast(e.message || "İşlem başarısız", "error");
      return; // modal açık kalsın ki kullanıcı düzeltsin
    }
    closeModal();
  };

  const deleteTask = (id) => {
    // Optimistic remove
    const prev = tasks;
    setTasks((p) => p.filter((t) => t.id !== id));
    setDeletingIds((s) => new Set([...s, id]));
    apiDeleteTodo(id)
      .then(() => showToast("Görev silindi", "success"))
      .catch((e) => {
        setTasks(prev); // rollback
        showToast(e.message || "Silme başarısız", "error");
      })
      .finally(() => setDeletingIds((s) => { const n = new Set(s); n.delete(id); return n; }));
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-background via-accent/20 to-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-card/80 backdrop-blur-xl supports-backdrop-filter:bg-card/60">
        <div className="container mx-auto flex h-16 items-center px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="animate-gradient glow-effect flex h-10 w-10 items-center justify-center rounded-2xl bg-linear-to-br from-primary via-secondary to-primary text-primary shadow-lg shadow-primary/30">
            </div>
            <h1 className="bg-linear-to-r from-primary via-secondary to-primary bg-clip-text text-xl font-bold tracking-tight text-transparent">
              Medyanes 360 – Todo APP
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Search and Action Bar */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/60" />
            <Input
              type="text"
              placeholder="Görev ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-11 rounded-2xl border-primary/20 bg-card pl-10 shadow-md shadow-primary/5 transition-all focus-visible:border-primary/40 focus-visible:shadow-lg focus-visible:shadow-primary/10"
            />
          </div>
          <div className="sm:w-56">
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger id="filter-status" className="rounded-2xl border-primary/20 shadow-md">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Hepsi</SelectItem>
                <SelectItem value="todo">Yapılacak</SelectItem>
                <SelectItem value="in-progress">Devam ediyor</SelectItem>
                <SelectItem value="completed">Tamamlandı</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={() => openModal()} className="animate-gradient h-11 gap-2 rounded-2xl bg-linear-to-r from-primary via-secondary to-primary px-6 font-semibold shadow-xl shadow-primary/40 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary/50">
            <Plus className="h-4 w-4" />
            Yeni Görev
          </Button>
        </div>

        {/* Task Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading && tasks.length === 0 && (
            <div className="col-span-full rounded-2xl border border-border/50 bg-card p-8 text-sm text-muted-foreground">Yükleniyor...</div>
          )}
          {filteredTasks.map((task) => (
            <div key={task.id} className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-6 shadow-lg shadow-primary/5 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/20">
              <div className="absolute left-0 right-0 top-0 h-1 bg-linear-to-r from-primary via-secondary to-primary opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="mb-4 flex items-start justify-between gap-3">
                <h3 className="text-balance text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                  {task.title}
                </h3>
                <button onClick={() => deleteTask(task.id)} disabled={deletingIds.has(task.id)} className="rounded-lg p-1 opacity-0 transition-all hover:bg-destructive/10 group-hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-60" aria-label="Delete task">
                  {deletingIds.has(task.id) ? <Spinner className="h-4 w-4 text-muted-foreground" /> : <X className="h-4 w-4 text-muted-foreground hover:text-destructive" />}
                </button>
              </div>

              <p className="mb-4 text-pretty text-sm leading-relaxed text-muted-foreground">{task.description}</p>

              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold shadow-sm transition-all ${
                    task.status === "todo"
                      ? "bg-linear-to-r from-muted to-muted/80 text-muted-foreground"
                      : task.status === "in-progress"
                      ? "bg-linear-to-r from-primary/15 to-secondary/15 text-primary shadow-primary/20"
                      : "bg-linear-to-r from-success/15 to-success/10 text-success shadow-success/20"
                  }`}
                >
                  {task.status === "todo" && <Clock className="h-3 w-3" />}
                  {task.status === "in-progress" && <Zap className="h-3 w-3" />}
                  {task.status === "completed" && <Check className="h-3 w-3" />}
                </span>
                <Button variant="ghost" size="sm" onClick={() => openModal(task)} className="h-8 rounded-xl text-xs font-semibold text-primary hover:bg-linear-to-r hover:from-primary/10 hover:to-secondary/10">
                  Düzenle
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredTasks.length === 0 && (
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-dashed border-primary/30 bg-linear-to-br from-accent/30 via-muted/30 to-accent/30 p-8">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-primary/20 to-secondary/20 shadow-lg shadow-primary/10">
              <Search className="h-8 w-8 text-primary" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-foreground">Görev bulunamadı</h3>
            <p className="text-sm text-muted-foreground">{searchQuery ? "Aramanızı değiştirin" : "Başlamak için ilk görevinizi oluşturun"}</p>
          </div>
        )}
      </main>

      {/* Task Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="rounded-2xl border-primary/20 shadow-2xl">
          <DialogHeader className="space-y-3">
            <DialogTitle className="bg-linear-to-r from-primary to-secondary bg-clip-text text-xl font-bold text-transparent">
              {editingTask ? "Görevi Düzenle" : "Yeni Görev Oluştur"}
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              {editingTask ? "Görev detaylarını aşağıdan güncelleyin" : "Yeni görev oluşturmak için detayları doldurun"}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-5 pt-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-semibold text-foreground">Başlık</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => { setFormData({ ...formData, title: e.target.value }); setErrors((p) => ({ ...p, title: undefined })); }}
                placeholder="Görev başlığı girin"
                className={`rounded-xl shadow-sm ${errors.title ? "border-destructive/60 ring-2 ring-destructive/10 focus-visible:border-destructive" : "border-primary/20 focus-visible:border-primary/40 focus-visible:shadow-md focus-visible:shadow-primary/10"}`}
                aria-invalid={!!errors.title}
              />
              {errors.title && <p className="text-xs font-medium text-destructive">{errors.title}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-sm font-semibold text-foreground">Açıklama</Label>
              <Textarea id="description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Görev açıklaması girin" className="min-h-[100px] rounded-xl border-primary/20 shadow-sm focus-visible:border-primary/40 focus-visible:shadow-md focus-visible:shadow-primary/10" rows={4} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="text-sm font-semibold text-foreground">Durum</Label>
              <Select value={formData.status} onValueChange={(value) => { setFormData({ ...formData, status: value }); setErrors((p) => ({ ...p, status: undefined })); }}>
                <SelectTrigger id="status" aria-invalid={!!errors.status} className={`rounded-xl shadow-sm ${errors.status ? "border-destructive/60 ring-2 ring-destructive/10 focus-visible:border-destructive" : "border-primary/20 focus-visible:border-primary/40 focus-visible:shadow-md focus-visible:shadow-primary/10"}`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todo">Yapılacak</SelectItem>
                  <SelectItem value="in-progress">Devam ediyor</SelectItem>
                  <SelectItem value="completed">Tamamlandı</SelectItem>
                </SelectContent>
              </Select>
              {errors.status && <p className="text-xs font-medium text-destructive">{errors.status}</p>}
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" onClick={closeModal} className="flex-1 rounded-xl border-primary/20 bg-transparent font-semibold hover:bg-muted" disabled={isSubmitting}>İptal</Button>
              <Button type="submit" disabled={isSubmitting} className="animate-gradient flex-1 rounded-xl bg-linear-to-r from-primary via-secondary to-primary font-semibold shadow-lg shadow-primary/30 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/40 disabled:opacity-70 disabled:hover:scale-100">
                {isSubmitting ? (
                  <span className="inline-flex items-center gap-2"><Spinner className="h-4 w-4" /> Kaydediliyor...</span>
                ) : (
                  editingTask ? "Güncelle" : "Görevi Oluştur"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50">
          <div className={`flex items-center gap-3 rounded-2xl px-6 py-4 font-semibold shadow-2xl ${toast.type === "success" ? "bg-linear-to-r from-success to-success/90 text-white shadow-success/30" : "bg-linear-to-r from-destructive to-destructive/90 text-white shadow-destructive/30"}`}>
            {toast.type === "success" ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />}
            <p>{toast.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}