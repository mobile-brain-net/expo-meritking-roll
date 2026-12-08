export type RollName = {
  id: string;
  label: string;
};

export const ROLL_NAMES: readonly RollName[] = [
  { id: "sera-holt", label: "Sera Holt" },
  { id: "nils-keene", label: "Nils Keene" },
  { id: "cora-voss", label: "Cora Voss" },
  { id: "ivo-pell", label: "Ivo Pell" },
  { id: "leda-quinn", label: "Leda Quinn" },
  { id: "bram-sol", label: "Bram Sol" },
];

export const ROLL_NAME_IDS: readonly string[] = ROLL_NAMES.map((name) => name.id);
