export const userId = (user) => String(user?.id ?? user?._id ?? '');
export function canViewTicket(ticket, user) {
  const id = userId(user);
  const owner = typeof ticket?.createdBy === 'object' ? userId(ticket.createdBy) : String(ticket?.createdBy ?? '');
  return Boolean(ticket && id && (user.role === 'admin' || owner === id));
}
export function profileChanges(form) {
  const name = form.name.trim(), email = form.email.trim();
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) throw new Error('Enter a name and valid email.');
  if (form.password && form.password.length < 6) throw new Error('Password must be at least 6 characters.');
  if ((form.password || '') !== (form.confirm || '')) throw new Error('Passwords do not match.');
  return { name, email, ...(form.password ? { password: form.password } : {}) };
}
