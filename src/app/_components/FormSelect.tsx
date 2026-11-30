"use client";
import { Controller, useFormContext } from "react-hook-form";
import { MenuItem, TextField } from "@mui/material";

type Props = {
  name: string;
  label: string;
  options: string[];
  onChange?: (value: string) => void; // 選択が変わったときの処理（省略可）
};

export const FormSelect = ({ name, label, options, onChange }: Props) => {
  // FormProvider で渡したフォームの情報を取得
  const { control } = useFormContext();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        // select を指定すると TextField がセレクトボックスになる
        <TextField
          {...field}
          select
          label={label}
          size="small"
          sx={{ width: "220px" }}
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
          onChange={(e) => {
            field.onChange(e);
            onChange?.(e.target.value);
          }}
        >
          <MenuItem value="">未選択</MenuItem>
          {options.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      )}
    />
  );
};
