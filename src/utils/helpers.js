import { DEPARTMENTS } from './constants';

export const mapUser = (user, index = 0) => {
  const parts = user.name.split(' ');
  const firstName = parts[0] || '';
  const lastName = parts.slice(1).join(' ') || '';
  const department = DEPARTMENTS[index % DEPARTMENTS.length];
  return { id: user.id, firstName, lastName, email: user.email, department };
};
