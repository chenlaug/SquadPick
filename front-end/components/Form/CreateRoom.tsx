"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import postRoom from "@/lib/Api/Room/postRoom";
import { Platform } from "@/lib/types/Game";
import {
  Form,
  Field as FormischField,
  setErrors,
  useForm,
} from "@formisch/react";
import { useState, type ReactNode } from "react";
import * as v from "valibot";

import { Button } from "@/components/ui/button";
import type { SubmitHandler } from "@formisch/react";

const platformItems = [
  { value: Platform.PC, label: "PC" },
  { value: Platform.PLAYSTATION, label: "PlayStation" },
  { value: Platform.XBOX, label: "Xbox" },
  { value: Platform.SWITCH, label: "Switch" },
  { value: Platform.MOBILE, label: "Mobile" },
];

const createRoomSchema = v.object({
  playerCount: v.pipe(
    v.string(),
    v.nonEmpty("Enter the number of players."),
    v.toNumber("Enter a valid number."),
    v.integer("The number of players must be a whole number."),
    v.minValue(1, "At least 1 player is required."),
    v.maxValue(20, "A room can have at most 20 players."),
  ),
  platform: v.enum(Platform, "Select a platform."),
  maxPrice: v.pipe(
    v.string(),
    v.nonEmpty("Enter a maximum price."),
    v.toNumber("Enter a valid price."),
    v.minValue(0, "The price cannot be negative."),
  ),
  genres: v.pipe(
    v.string(),
    v.transform((input) =>
      input
        .split(",")
        .map((genre) => genre.trim())
        .filter((genre) => genre !== ""),
    ),
  ),
});

type FormRowProps = {
  id: string;
  label: string;
  errors: readonly string[] | null;
  children: ReactNode;
};

function FormRow({ id, label, errors, children }: FormRowProps) {
  return (
    <Field data-invalid={errors !== null}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {children}
      <FieldError errors={errors?.map((message) => ({ message }))} />
    </Field>
  );
}

export default function CreateRoom() {
  const [roomCode, setRoomCode] = useState<string | null>(null);
  const roomForm = useForm({
    schema: createRoomSchema,
    initialInput: {
      playerCount: "",
      platform: undefined,
      maxPrice: "",
      genres: "",
    },
  });

  const handleSubmit: SubmitHandler<typeof createRoomSchema> = async (
    room,
  ) => {
    setRoomCode(null);
    try {
      const { code } = await postRoom(room);
      setRoomCode(code);
    } catch (error) {
      console.error("Erreur dans postRoom :", error);
      setErrors(roomForm, {
        errors: ["The room could not be created. Please try again."],
      });
    }
  };

  return (
    <Form of={roomForm} onSubmit={handleSubmit}>
      <FieldGroup>
        <FormischField of={roomForm} path={["playerCount"]}>
          {(field) => (
            <FormRow
              id="room-player-count"
              label="Number of players"
              errors={field.errors}
            >
              <Input
                {...field.props}
                id="room-player-count"
                value={field.input}
                aria-invalid={field.errors !== null}
                type="number"
                placeholder="Number of players"
                min={1}
                max={20}
              />
            </FormRow>
          )}
        </FormischField>

        <FormischField of={roomForm} path={["maxPrice"]}>
          {(field) => (
            <FormRow
              id="room-max-price"
              label="Maximum price"
              errors={field.errors}
            >
              <Input
                {...field.props}
                id="room-max-price"
                value={field.input}
                aria-invalid={field.errors !== null}
                type="number"
                min={0}
                placeholder="Price"
                step="0.01"
              />
            </FormRow>
          )}
        </FormischField>

        <FormischField of={roomForm} path={["genres"]}>
          {(field) => (
            <FormRow id="room-genres" label="Genres" errors={field.errors}>
              <Input
                {...field.props}
                id="room-genres"
                value={field.input}
                aria-invalid={field.errors !== null}
                type="text"
                placeholder="Action, Adventure"
              />
            </FormRow>
          )}
        </FormischField>

        <FormischField of={roomForm} path={["platform"]}>
          {(field) => (
            <FormRow id="room-platform" label="Platform" errors={field.errors}>
              <Select
                items={platformItems}
                value={field.input ?? null}
                onValueChange={(value) => {
                  if (value !== null) field.onChange(value);
                }}
              >
                <SelectTrigger
                  id="room-platform"
                  aria-invalid={field.errors !== null}
                >
                  <SelectValue placeholder="Select a platform" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {platformItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormRow>
          )}
        </FormischField>

        <FieldError
          errors={roomForm.errors?.map((message) => ({ message }))}
        />
        {roomCode && <p role="status">Room created! Code: {roomCode}</p>}

        <Button type="submit" disabled={roomForm.isSubmitting}>
          Create Room
        </Button>
      </FieldGroup>
    </Form>
  );
}
