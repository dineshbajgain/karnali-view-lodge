export interface AdminSession {
  userId: string;
  email: string;
}

export interface RoomOption {
  slug: string;
  name: string;
}

export interface ActionState {
  status: "idle" | "success" | "error";
  message?: string;
}
