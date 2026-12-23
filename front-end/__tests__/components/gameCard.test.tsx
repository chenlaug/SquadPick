import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import GameCard from "@/components/Card/gameCard";
import { createGame } from "../fixtures/game";

// next/image réécrit src en /_next/image?url=<image d'origine>&w=...
const getImageUrl = (name: string) => {
  const src = screen.getByRole("img", { name }).getAttribute("src") ?? "";
  return new URL(src, "http://localhost").searchParams.get("url");
};

describe("GameCard", () => {
  it("affiche les informations du jeu", () => {
    render(<GameCard game={createGame()} />);

    // getByText lève une erreur si le texte est absent.
    expect(screen.getByText("Name: Overcooked")).toBeDefined();
    expect(screen.getByText("player range: 1 - 4")).toBeDefined();
    expect(screen.getByText("Platforms: PC, SWITCH")).toBeDefined();
    expect(screen.getByText("Genres: Coop, Party")).toBeDefined();
  });

  it.each([
    [1999, "Price: $19.99"],
    [500, "Price: $5.00"],
    [5, "Price: $0.05"],
    [0, "Price: $0.00"],
  ])("convertit %i centimes en « %s »", (priceCents, expected) => {
    render(<GameCard game={createGame({ priceCents })} />);

    expect(screen.getByText(expected)).toBeDefined();
  });

  it("affiche l'image du jeu avec son nom en texte alternatif", () => {
    render(<GameCard game={createGame()} />);

    expect(getImageUrl("Overcooked")).toBe("/overcooked.png");
  });

  it("utilise l'image par défaut si le jeu n'en a pas", () => {
    render(<GameCard game={createGame({ imageUrl: null })} />);

    expect(getImageUrl("Overcooked")).toBe("/default-image.jpg");
  });
});
