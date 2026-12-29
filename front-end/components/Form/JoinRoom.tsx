"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import joinRoom from "@/lib/Api/Room/joinRoom";
import type { SubmitHandler } from "@formisch/react";
import {
  Form,
  Field as FormischField,
  setErrors,
  useForm,
} from "@formisch/react";
import { useRouter } from "next/navigation";
import * as v from "valibot";
import { FormRowProps } from "./type/form";

const joinRoomSchema = v.object({
  codeRoom: v.pipe(
    v.string(),
    v.trim(),
    v.nonEmpty("Enter the Code Room."),
    v.length(16, "The code must be exactly 16 characters."),
  ),
  pseudo: v.pipe(
    v.string(),
    v.trim(),
    v.nonEmpty("Enter a username."),
    v.minLength(2, "Username must be at least 2 characters long."),
    v.maxLength(20, "Username must not exceed 20 characters."),
  ),
});

function FormRow({ id, label, errors, children }: FormRowProps) {
  return (
    <Field data-invalid={errors !== null}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {children}
      <FieldError errors={errors?.map((message) => ({ message }))} />
    </Field>
  );
}
export default function JoinRoom() {
  const router = useRouter();
  const joinRoomForm = useForm({
    schema: joinRoomSchema,
    initialInput: {
      codeRoom: "",
      pseudo: "",
    },
  });

  const handleSubmit: SubmitHandler<typeof joinRoomSchema> = async (info) => {
    try {
      const code = await joinRoom(info.codeRoom, info.pseudo);
      console.log(code);

      router.push(`/room/${code}`);
    } catch (error) {
      console.error("Erreur dans JoinRoom :", error);
      setErrors(joinRoomForm, {
        errors: ["ou couldn't join the room. Please try again."],
      });
    }
  };

  return (
    <Form of={joinRoomForm} onSubmit={handleSubmit}>
      <FieldGroup>
        <FormischField of={joinRoomForm} path={["codeRoom"]}>
          {(field) => (
            <FormRow
              id="room-code-room"
              label="Room code"
              errors={field.errors}
            >
              <Input
                {...field.props}
                id="room-code-room"
                value={field.input}
                aria-invalid={field.errors !== null}
                type="text"
                placeholder="Enter room code"
                minLength={16}
                maxLength={16}
              />
            </FormRow>
          )}
        </FormischField>

        <FormischField of={joinRoomForm} path={["pseudo"]}>
          {(field) => (
            <FormRow id="room-pseudo" label="Your pseudo" errors={field.errors}>
              <Input
                {...field.props}
                id="room-pseudo"
                value={field.input}
                aria-invalid={field.errors !== null}
                type="text"
                min={0}
                placeholder="Pseudo"
              />
            </FormRow>
          )}
        </FormischField>

        <FieldError
          errors={joinRoomForm.errors?.map((message) => ({ message }))}
        />

        <Button type="submit" disabled={joinRoomForm.isSubmitting}>
          Join room
        </Button>
      </FieldGroup>
    </Form>
  );
}
