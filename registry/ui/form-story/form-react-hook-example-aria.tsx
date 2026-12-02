"use client";

import { useId } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/bases/aria/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/bases/aria/components/ui/field";
import { Input } from "@/bases/aria/components/ui/input";

const formSchema = z.object({
  username: z.string().min(6, {
    message: "Username must be at least 6 characters.",
  }),
});

type ProfileFormValues = z.infer<typeof formSchema>;

export function ReactHookFormProfileForm({
  onSave,
}: {
  onSave?: (values: ProfileFormValues) => void;
}) {
  const usernameId = useId();
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
    },
  });
  return (
    <form
      onSubmit={form.handleSubmit((values) => onSave?.(values))}
      className="space-y-8"
    >
      <FieldGroup>
        <Controller
          control={form.control}
          name="username"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={usernameId}>Username</FieldLabel>
              <Input
                id={usernameId}
                placeholder="username"
                aria-invalid={fieldState.invalid}
                {...field}
              />
              <FieldDescription>
                This is your public display name.
              </FieldDescription>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>
      <Button type="submit">Submit</Button>
    </form>
  );
}
