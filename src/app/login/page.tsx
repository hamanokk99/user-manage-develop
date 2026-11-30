"use client";
import { z } from "zod";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Box, Button, FormHelperText, Stack } from "@mui/material";
import { FormTextField } from "@/app/_components/FormTextField";
import { schema } from "@/app/_schemas/login.schema";
import { LoginUser } from "@/app/_types/userType";
import { buttonStyle, loginStyle } from "@/app/_styles/form";

type FormValues = z.infer<typeof schema>;

/**
 * ログイン画面
 */
export default function LoginPage() {
  // フォーム定義
  const methods = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { userId: "", passwd: "" },
  });

  // ログインAPI定義
  const mutation = useMutation({
    mutationFn: async (data: FormValues): Promise<LoginUser> => {
      const params = new URLSearchParams(data);
      const res = await fetch(`http://localhost:3001/accounts?${params}`);
      const users: LoginUser[] = await res.json();
      // 一致するユーザーがいなければ認証エラー
      if (users.length === 0) {
        throw new Error("ユーザーIDまたはパスワードが違います");
      }
      return users[0];
    },
    onSuccess: (data) => {
      console.log(data);
      // TODO: ユーザー情報の保存
      // TODO: トップ画面への遷移
    },
  });

  // ログインボタン押下
  const onSubmit = (data: FormValues) => {
    mutation.mutate(data);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <Box sx={loginStyle}>
          <Stack spacing={2} sx={buttonStyle}>
            <FormTextField name="userId" label="ユーザーID" />
            <FormTextField name="passwd" label="パスワード" type="password" />
            <Button variant="contained" type="submit">
              ログイン
            </Button>
            {mutation.isError && (
              <FormHelperText error>{mutation.error.message}</FormHelperText>
            )}
          </Stack>
        </Box>
      </form>
    </FormProvider>
  );
}
