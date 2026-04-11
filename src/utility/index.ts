export const timeAgo = (date: Date) => {
  return date.toISOString();
};

export const formatDate = (date: Date, format: string) => {
  return date.toDateString();
};

export enum roleEnum {
  admin = 'officer',
  user = 'user',
}
