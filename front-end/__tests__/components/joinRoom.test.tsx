import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import JoinRoom from "@/components/Form/JoinRoom";
import joinRoom from "@/lib/Api/Room/joinRoom";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("@/lib/Api/Room/joinRoom", () => ({ default: vi.fn() }));

const code = "5F54C957AB807EBE";

const submitForm = (codeRoom: string, pseudo: string) => {
  render(<JoinRoom />);
  fireEvent.change(screen.getByLabelText("Room code"), {
    target: { value: codeRoom },
  });
  fireEvent.change(screen.getByLabelText("Your pseudo"), {
    target: { value: pseudo },
  });
  // Soumet le formulaire directement pour tester la validation du schéma,
  // sans passer par la validation native du navigateur.
  fireEvent.submit(
    screen.getByRole("button", { name: "Join room" }).closest("form")!,
  );
};

describe("JoinRoom", () => {
  beforeEach(() => {
    push.mockReset();
    vi.mocked(joinRoom).mockReset();
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("rejoint la room puis redirige vers sa page", async () => {
    vi.mocked(joinRoom).mockResolvedValue(code);

    submitForm(code, "Bob");

    await waitFor(() => expect(push).toHaveBeenCalledWith(`/room/${code}`));
    expect(joinRoom).toHaveBeenCalledWith(code, "Bob");
  });

  it("retire les espaces autour du code et du pseudo", async () => {
    vi.mocked(joinRoom).mockResolvedValue(code);

    submitForm(` ${code} `, " Bob ");

    await waitFor(() => expect(joinRoom).toHaveBeenCalledWith(code, "Bob"));
  });

  it.each([
    ["un code vide", "", "Bob", "Enter the Code Room."],
    ["un code trop court", "ABC", "Bob", "The code must be exactly 16 characters."],
    ["un pseudo vide", code, "", "Enter a username."],
    ["un pseudo trop court", code, "B", "Username must be at least 2 characters long."],
    ["un pseudo trop long", code, "B".repeat(21), "Username must not exceed 20 characters."],
  ])("refuse %s", async (_, codeRoom, pseudo, message) => {
    submitForm(codeRoom, pseudo);

    expect(await screen.findByText(message, { exact: false })).toBeDefined();
    expect(joinRoom).not.toHaveBeenCalled();
    expect(push).not.toHaveBeenCalled();
  });

  it("affiche une erreur sans rediriger si la room est pleine", async () => {
    vi.mocked(joinRoom).mockRejectedValue(new Error("Erreur HTTP : 409"));

    submitForm(code, "Bob");

    expect(await screen.findByText(/couldn't join the room/)).toBeDefined();
    expect(push).not.toHaveBeenCalled();
  });

  it("affiche une erreur sans rediriger si la room n'existe pas", async () => {
    vi.mocked(joinRoom).mockRejectedValue(new Error("Erreur HTTP : 404"));

    submitForm(code, "Bob");

    expect(await screen.findByText(/couldn't join the room/)).toBeDefined();
    expect(push).not.toHaveBeenCalled();
  });
});
