'use client';

import { useState } from 'react';
import type { Category } from '@mobcover/shared';
import { Button, Card, Field, Input } from '@/components/ui';
import {
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
  useGetCategoriesQuery,
  useUpdateCategoryMutation,
} from '@/store/api/adminApi';

const empty = { name: '', description: '', imageUrl: '' };

export default function CategoriesPage() {
  const { data } = useGetCategoriesQuery();
  const [createCategory, { isLoading: creating }] = useCreateCategoryMutation();
  const [updateCategory, { isLoading: updating }] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);

  const categories = data?.items ?? [];

  function startEdit(c: Category) {
    setEditingId(c.id);
    setForm({ name: c.name, description: c.description ?? '', imageUrl: c.imageUrl ?? '' });
    setError(null);
  }
  function reset() {
    setEditingId(null);
    setForm(empty);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const body = {
      name: form.name.trim(),
      description: form.description.trim() || null,
      imageUrl: form.imageUrl.trim() || null,
    };
    if (!body.name) return setError('Name is required');
    try {
      if (editingId) await updateCategory({ id: editingId, ...body }).unwrap();
      else await createCategory(body).unwrap();
      reset();
    } catch (err) {
      setError((err as { data?: { message?: string } })?.data?.message ?? 'Failed to save');
    }
  }

  async function onDelete(id: string, name: string) {
    if (!confirm(`Delete category “${name}”?`)) return;
    try {
      await deleteCategory(id).unwrap();
    } catch (err) {
      alert((err as { data?: { message?: string } })?.data?.message ?? 'Failed to delete');
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Categories</h1>

      <div className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
        <Card className="h-fit space-y-4 p-6">
          <h2 className="font-semibold text-ink">{editingId ? 'Edit category' : 'New category'}</h2>
          <form onSubmit={onSubmit} className="space-y-4">
            {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
            <Field label="Name"><Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required /></Field>
            <Field label="Description"><Input value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} /></Field>
            <Field label="Image URL"><Input value={form.imageUrl} onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))} /></Field>
            <div className="flex gap-2">
              <Button type="submit" disabled={creating || updating}>{editingId ? 'Update' : 'Create'}</Button>
              {editingId && <Button type="button" variant="outline" onClick={reset}>Cancel</Button>}
            </div>
          </form>
        </Card>

        <Card className="divide-y divide-slate-100">
          {categories.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-ink-muted">No categories yet.</p>
          ) : (
            categories.map((c) => (
              <div key={c.id} className="flex items-center justify-between gap-3 px-5 py-4">
                <div>
                  <p className="font-medium text-ink">{c.name}</p>
                  <p className="text-xs text-ink-muted">{c.productCount ?? 0} products · /{c.slug}</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => startEdit(c)} className="text-sm font-medium text-brand-700 hover:underline">Edit</button>
                  <button onClick={() => onDelete(c.id, c.name)} className="text-sm font-medium text-red-600 hover:underline">Delete</button>
                </div>
              </div>
            ))
          )}
        </Card>
      </div>
    </div>
  );
}
