import { ReactNode } from "react";

type FormRowProps = {
  id: string;
  label: string;
  errors: readonly string[] | null;
  children: ReactNode;
};

export type { FormRowProps };
