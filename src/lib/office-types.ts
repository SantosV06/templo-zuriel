export type OfficeUser = {
  id: number;
  username: string;
  email: string;
  role: "admin" | "staff";
  totpEnabled: boolean;
};

export type StaffRow = OfficeUser & {
  status: string;
  createdAt: string;
};
