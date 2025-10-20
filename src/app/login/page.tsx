"use client"
import { z } from "zod";
import { useForm } from "react-hook-form";
import { FormContainer, TextFieldElement } from "react-hook-form-mui";
import { useMutation } from '@tanstack/react-query';
import { zodResolver } from "@hookform/resolvers/zod/dist/zod.js";
import { Stack, Box, Button, FormHelperText } from "@mui/material";
import { UserInfo } from "@/types/userType";
import { schema } from "@/schema/login.schema";
import { styles } from "../../../public/css/common";

/**
 * ログイン画面
 */
export default function LoginPage() {

  // Form定義
  type FormValues = z.infer<typeof schema>;
  const formContext = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { userId: "", passwd: "" },
  });

  // ログインAPI定義
  const mutation = useMutation({
    mutationFn: async (data: FormValues): Promise<UserInfo> => {

      const res = await fetch(
        "/authenticate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
      });
      return res.json();
    },
    onSuccess: (data: UserInfo) => {
      // TODO: ユーザー情報の保存
      // TODO: トップ画面への遷移
    },
    onError: (error) => {
      console.log(JSON.stringify(error));
    }
  });

  // ログインボタン押下
  const onSubmit = (data: FormValues) => {
    mutation.mutate({
        userId: data.userId,
        passwd: data.passwd
    })
  };

  return (
    <FormContainer formContext={formContext} onSuccess={onSubmit}>
      <Box sx={styles.Container}>
        <Stack spacing={1} sx={{ width: "200px" }}>
          <TextFieldElement
            size="small"
            name="userId"
            label="ユーザーID"
          />
          <TextFieldElement
            size="small"
            name="passwd"
            label="パスワード"
            type="password"
          />
          <Button variant="contained" type="submit" sx={styles.ButtonBase}>
            ログイン
          </Button>
          {mutation.isError && (
            <div>
              <FormHelperText error>{mutation.error.message}</FormHelperText>
            </div>
          )}
        </Stack>
      </Box>
    </FormContainer>
  );
};
