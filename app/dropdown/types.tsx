export type dropdownProps = {
  titleValue: string;
  contentValue: string;
  isOpen: boolean;
  onToggle: () => void;
};

export type titleDivProps = {
  value: string;
  phase: "closed" | "opening" | "open" | "closing";
  setPhase: React.Dispatch<
    React.SetStateAction<"closed" | "opening" | "open" | "closing">
  >;
  onToggle: () => void;
};

export type contentDivProps = {
  value: string;
  phase: "closed" | "opening" | "open" | "closing";
  setPhase: React.Dispatch<
    React.SetStateAction<"closed" | "opening" | "open" | "closing">
  >;
};
