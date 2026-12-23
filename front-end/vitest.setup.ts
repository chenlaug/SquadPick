import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Vide le DOM entre deux tests pour qu'ils restent indépendants.
afterEach(() => {
  cleanup();
});
