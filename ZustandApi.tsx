import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const API = 'https://jsonplaceholder.typicode.com';
type Id = string | number; type Product = { id: Id; name: string; price: number; [key: string]: any }; type CartItem = { product: Product; quantity: number };
type User = { id: Id; apiId?: number; name: string; username?: string; email?: string; address?: { city?: string; [key: string]: any }; [key: string]: any };
type Post = { id: number; title: string; body: string; userId?: number }; type Reservation = { id: number; createdAt: string; items: CartItem[] };
interface Store {
  cartItems: CartItem[]; favorites: Id[]; reservations: Reservation[]; lastReservation: Reservation | null; cartOpen: boolean; favoritesOnly: boolean; activeBenefit: string | null;
  users: User[]; usersLoaded: boolean; usersLoading: boolean; usersError: string; addUserLoading: boolean; addUserError: string; addUserMessage: string;
  userActionBusyId: Id | null; userActionError: string; userActionMessage: string; createdUserCount: number;
  post: Post | null; postLoading: boolean; postUpdating: boolean; postDeleting: boolean; postError: string; postMessage: string; [key: string]: any;
}
const request = async <T = any>(path: string, options: RequestInit = {}): Promise<T> => {
  const res = await fetch(`${API}${path}`, options);
  if (!res.ok) throw new Error(`Request failed (${res.status}). Please try again.`);
  return res.status === 204 ? null as T : res.json();
}, json = <T = any>(path: string, method: string, data: unknown) => request<T>(path, { method, body: JSON.stringify(data), headers: { 'Content-type': 'application/json; charset=UTF-8' } });
const errorText = (e: unknown) => e instanceof Error ? e.message : 'Request failed. Please try again.';
async function run(set: any, { busy, error, request: send, success, messageKey, busyValue = true, idleValue = false, clear = {} }: any) {
  set({ ...clear, [busy]: busyValue, [error]: '', ...(messageKey ? { [messageKey]: '' } : {}) });
  try { const data = await send(); if (success) set(success(data)); return { ok: true, data }; }
  catch (e) { set({ [error]: errorText(e) }); return { ok: false, data: null }; }
  finally { set({ [busy]: idleValue }); }
}
export const useZustandApi = create<Store>()(persist((set, get) => ({
  cartItems: [], favorites: [], reservations: [], lastReservation: null, cartOpen: false, favoritesOnly: false, activeBenefit: null,
  users: [], usersLoaded: false, usersLoading: false, usersError: '', addUserLoading: false, addUserError: '', addUserMessage: '',
  userActionBusyId: null, userActionError: '', userActionMessage: '', createdUserCount: 0,
  post: null, postLoading: false, postUpdating: false, postDeleting: false, postError: '', postMessage: '',
  addToCart: (product) => set((s) => {
    const item = s.cartItems.find((x) => x.product.id === product.id);
    return { cartItems: item ? s.cartItems.map((x) => x.product.id === product.id ? { ...x, quantity: x.quantity + 1 } : x) : [...s.cartItems, { product, quantity: 1 }], cartOpen: true };
  }),
  incrementCartItem: (id) => set((s) => ({ cartItems: s.cartItems.map((x) => x.product.id === id ? { ...x, quantity: x.quantity + 1 } : x) })),
  decrementCartItem: (id) => set((s) => ({ cartItems: s.cartItems.map((x) => x.product.id === id ? { ...x, quantity: x.quantity - 1 } : x).filter((x) => x.product.id !== id || x.quantity > 0) })),
  removeCartItem: (id) => set((s) => ({ cartItems: s.cartItems.filter((x) => x.product.id !== id) })), clearCart: () => set({ cartItems: [] }),
  reserveCart: () => {
    const { cartItems, reservations } = get(); if (!cartItems.length) return false;
    const reservation = { id: Date.now(), createdAt: new Date().toISOString(), items: cartItems.map((x) => ({ ...x })) };
    set({ reservations: [reservation, ...reservations], lastReservation: reservation, cartItems: [] }); return true;
  },
  openCart: () => set({ cartOpen: true }), closeCart: () => set({ cartOpen: false }), openBenefit: (id) => set({ activeBenefit: id }), closeBenefit: () => set({ activeBenefit: null }),
  toggleFavoritesOnly: () => set((s) => ({ favoritesOnly: !s.favoritesOnly })),
  toggleFavorite: (id) => set((s) => ({ favorites: s.favorites.includes(id) ? s.favorites.filter((x) => x !== id) : [...s.favorites, id] })),
  loadUsers: () => run(set, { busy: 'usersLoading', error: 'usersError', clear: { addUserError: '', userActionError: '' }, request: () => request<User[]>('/users'), success: (users: User[]) => ({ users: Array.isArray(users) ? users : [], usersLoaded: true }) }),
  addUser: () => {
    if (!get().usersLoaded) return; const n = get().createdUserCount + 1;
    return run(set, { busy: 'addUserLoading', error: 'addUserError', messageKey: 'addUserMessage', clear: { userActionError: '', userActionMessage: '' },
      request: () => json<User>('/users', 'POST', { name: `New Demo User ${n}`, username: `new-demo-user-${n}`, email: 'new.user@example.com', address: { city: 'Cairo' } }),
      success: (data: User) => ({ users: [{ ...data, apiId: data.id, id: `demo-${Date.now()}-${n}` }, ...get().users], createdUserCount: n, addUserMessage: 'User added. JSONPlaceholder simulates this request and does not save it on a server.' }) });
  },
  updateUser: async (user: User, fields: any) => {
    const updated = { ...user, ...fields, address: { ...(user.address || {}), city: fields.city } };
    const result = await run(set, { busy: 'userActionBusyId', busyValue: user.id, idleValue: null, error: 'userActionError', messageKey: 'userActionMessage', request: () => json<User>(`/users/${user.apiId ?? user.id}`, 'PUT', updated),
      success: (data: User) => ({ users: get().users.map((x: User) => x.id === user.id ? { ...updated, ...data, address: { ...updated.address, ...(data?.address || {}) } } : x), userActionMessage: 'User updated. JSONPlaceholder simulates updates and does not save them on a server.' }) });
    return result.ok;
  },
  deleteUser: async (user: User) => {
    const result = await run(set, { busy: 'userActionBusyId', busyValue: user.id, idleValue: null, error: 'userActionError', messageKey: 'userActionMessage', request: () => request(`/users/${user.apiId ?? user.id}`, { method: 'DELETE' }),
      success: () => ({ users: get().users.filter((x: User) => x.id !== user.id), userActionMessage: 'User deleted from this page. JSONPlaceholder does not save deletions on a server.' }) }); return result.ok;
  },
  loadPost: async () => { const r = await run(set, { busy: 'postLoading', error: 'postError', messageKey: 'postMessage', request: () => request<Post>('/posts/1'), success: (post: Post) => ({ post }) }); return r.ok ? r.data : null; },
  updatePost: async (fields: any) => {
    const post = get().post; if (!post) return false;
    const r = await run(set, { busy: 'postUpdating', error: 'postError', messageKey: 'postMessage', request: () => json<Post>(`/posts/${post.id}`, 'PUT', { ...post, ...fields }), success: (data: Post) => ({ post: { ...post, ...data }, postMessage: 'Post updated. JSONPlaceholder simulates this request and does not save changes on a server.' }) }); return r.ok;
  },
  deletePost: async () => {
    const post = get().post; if (!post) return false;
    const r = await run(set, { busy: 'postDeleting', error: 'postError', messageKey: 'postMessage', request: () => request(`/posts/${post.id}`, { method: 'DELETE' }), success: () => ({ post: null, postMessage: 'Post deleted from this page. JSONPlaceholder does not save deletions on a server.' }) }); return r.ok;
  },
}), { name: 'mustafa-store-state', partialize: (s) => ({ cartItems: s.cartItems, favorites: s.favorites, reservations: s.reservations, lastReservation: s.lastReservation }) }));
export default useZustandApi;
