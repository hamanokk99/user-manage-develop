"use client";
import { Controller, useFormContext } from "react-hook-form";
import { TextField } from "@mui/material";

type Props = {
  name: string;
  label: string;
  type?: "text" | "number" | "password";
};

export const FormTextField = ({
  name,
  label,
  type = "text",
}: Props) => {
  // FormProvider で渡したフォームの情報を取得
  const { control } = useFormContext();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          {...field}
          value={field.value ?? ""}
          // 数値の項目は、入力値（文字列）を数値に変換して RHF に渡す
          onChange={(e) =>
            field.onChange(
              type === "number" && e.target.value !== ""
                ? Number(e.target.value)
                : e.target.value
            )
          }
          type={type}
          label={label}
          size="small"
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
        />
      )}
    />
  );
};
