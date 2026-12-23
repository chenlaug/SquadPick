import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Page from "@/app/page";
import getGame from "@/lib/Api/Game/getGame";
import { createGame } from "../fixtures/game";

vi.mock("@/lib/Api/Game/getGame", () => ({ default: vi.fn() }));

// Page est un Server Component async : on l'attend avant de rendre son résultat.
const renderPage = async () => render(await Page());

describe("Page", () => {
  it("affiche une carte par jeu", async () => {
    vi.mocked(getGame).mockResolvedValue([
      createGame({ id: "1", name: "Overcooked" }),
      createGame({ id: "2", name: "Among Us" }),
    ]);

    await renderPage();

    expect(
      screen.getByRole("heading", { level: 1, name: "Game Library" }),
    ).toBeDefined();
    expect(screen.getAllByRole("img")).toHaveLength(2);
    expect(screen.getByText("Name: Overcooked")).toBeDefined();
    expect(screen.getByText("Name: Among Us")).toBeDefined();
    expect(screen.queryByText("No games available.")).toBeNull();
  });

  it("affiche un message si la liste est vide", async () => {
    vi.mocked(getGame).mockResolvedValue([]);

    await renderPage();

    expect(screen.getByText("No games available.")).toBeDefined();
    expect(screen.queryAllByRole("img")).toHaveLength(0);
  });

  it("affiche le titre sans planter si l'API est indisponible", async () => {
    vi.mocked(getGame).mockResolvedValue(null);

    await renderPage();

    expect(screen.getByRole("heading", { name: "Game Library" })).toBeDefined();
    expect(screen.queryAllByRole("img")).toHaveLength(0);
  });
});
