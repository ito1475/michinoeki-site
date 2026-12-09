export interface EventItem {
  id: string;
  title: string;
  date: string;
  image?: {
    url: string;
    height: number;
    width: number;
  };
  description: string;
  isFinished?: boolean;
}
