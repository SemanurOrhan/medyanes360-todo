export async function listTodos(params = {}) {
  const usp = new URLSearchParams();
  if (params.q) usp.set("q", params.q);
  if (params.status) usp.set("status", params.status);
  const res = await fetch(`/api/todos${usp.toString() ? `?${usp.toString()}` : ''}`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || 'İstek başarısız');
  return data.data || [];
}

export async function createTodo(payload) {
  const res = await fetch('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || 'Oluşturma başarısız');
  return data.data;
}

export async function updateTodo(id, payload) {
  const res = await fetch(`/api/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || 'Güncelleme başarısız');
  return data.data;
}

export async function deleteTodo(id) {
  const res = await fetch(`/api/todos/${id}`, { method: 'DELETE' });
  if (!res.ok && res.status !== 204) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data?.message || 'Silme başarısız');
  }
  return true;
}
