export type ClientToServerEvents = {
  join_queue: (payload: { userId: string; eloScore: number; interests: string[] }) => void;
};
export type ServerToClientEvents = {
  online_count: (payload: { count: number }) => void;
  queue_position: (payload: { position: number; eta: number; userId: string }) => void;
};
