"use client"
import React from "react";
import { useEffect } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod/dist/zod.js";
import { useRouter } from "next/navigation";
import { Stack, Typography, Button, Snackbar, Alert, AlertTitle, IconButton } from "@mui/material";
import { FormContainer, TextFieldElement, SelectElement } from "react-hook-form-mui";
import { schema } from "@/schema/regist.schema";
import { styles } from "../../../../../public/css/registPage";

type RegistPageProps = {
  params: Promise<{ userId: string }>;
}

/**
 * 更新画面
 */
export default function RegistPage({params}: RegistPageProps) {

  // ユーザーID取得
  const { userId } = React.use(params);

  // 画面遷移用
  const router = useRouter();

  // TODO：ユーザー情報取得API定義

  // TODO：更新API定義

  useEffect(() => {
    // TODO：更新完了アラートの内容を設定
  },[]);

  // Form定義
  type FormValues = z.infer<typeof schema>;
  const formContext = useForm<FormValues>({
    resolver: zodResolver(schema),
    // TODO: 取得したユーザー情報を初期値に設定
    values: {
      dept: "",
      section: "",
      username: "",
      email: ""
    },
  });

  // 更新ボタン押下
  const onSubmit = (data: FormValues) => {
    // TODO：更新API呼び出し
  };

  return (
    <FormContainer formContext={formContext} onSuccess={onSubmit}>
      <Stack spacing={2}>
        <Typography variant="h4">{`社員更新画面`}</Typography>
        <Stack spacing={2}>
          <SelectElement
            name="dept"
            size="small"
            sx={styles.SelectBase}
            options={[
              { id: '管理部', label: '管理部' },
              { id: '技術部', label: '技術部' },
              { id: '経営企画部', label: '経営企画部' }
            ]}
          />
          <SelectElement
            name="section"
            size="small"
            sx={styles.SelectBase}
            options={[
              { id: '1課', label: '1課' },
              { id: '2課', label: '2課' },
              { id: '3課', label: '3課' }
            ]}
          />
          <TextFieldElement
            name="username"
            size="small"
            sx={{ width: "170px" }}
          />
          <TextFieldElement
            name="email"
            size="small"
            sx={{ width: "170px" }}
          />
        </Stack>
        <Stack direction="row" spacing={1}>
          <Button variant="contained" type="submit" sx={styles.ButtonBase}>
            更新
          </Button>
          <Button
            variant="contained"
            sx={styles.ButtonBase}
            onClick={() => router.push("../search")}
          >
            戻る
          </Button>
        </Stack>
      </Stack>
    </FormContainer>
  );
};
