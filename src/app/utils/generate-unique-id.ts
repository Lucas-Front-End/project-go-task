export const generateId = (): string => {
  const timestamp = new Date().getTime().toString(36);
  const randonPart = Math.random().toString(36).substring(2, 9);
  return `${timestamp}-${randonPart}`;
};
