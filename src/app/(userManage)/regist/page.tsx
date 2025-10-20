"use client"
import { z } from "zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod/dist/zod.js";
import { useRouter } from "next/navigation";
import { Stack, Typography, Button, Snackbar, Alert, AlertTitle, IconButton } from "@mui/material";
import { FormContainer, TextFieldElement, SelectElement } from "react-hook-form-mui";
import { useMutation } from "@tanstack/react-query";
import { useModalStore } from "@/stores/useModalStore";
import { schema } from "@/schema/regist.schema";
import { styles } from "../../../../public/css/registPage";
import CloseIcon from "@mui/icons-material/Close";

/**
 * 登録画面
 */
export default function RegistPage() {
  // 画面遷移用
  const router = useRouter();

  // モーダル制御
  const { isOpen, setContent, toggleModal } = useModalStore();

  // 部署・課データ
  const deptSections = [
    { dept: '管理部', sections: ['管理課'] },
    { dept: '技術部', sections: ['開発1課', '開発2課'] },
    { dept: '営業部', sections: ['営業1課', '営業2課', '営業3課'] },
  ]

  // 登録API定義
  const insMutation = useMutation({
    mutationFn: async (value: FormValues): Promise<string> => {
      const res = await fetch(
        "/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(value)
      });
      return res.json();
    },
    onSuccess: (response) => {
      toggleModal(isOpen);
      router.push("/search");
    },
    onError: (error) => {
      console.log(JSON.stringify(error));
    }
  });

  useEffect(() => {
    // モーダルの内容を設定
    setContent(
      <Snackbar open onClose={() => toggleModal(isOpen)}>
        <Alert
          severity="success"
          action={
            <IconButton color="inherit" size="small">
              <CloseIcon fontSize="inherit" />
            </IconButton>
          }
          onClick={() => toggleModal(isOpen)}
        >
          <AlertTitle>success</AlertTitle>
          <div>登録が完了しました</div>
        </Alert>
      </Snackbar>
    );
  },[]);

  // Form定義
  type FormValues = z.infer<typeof schema>;
  const formContext = useForm<FormValues>({
    resolver: zodResolver(schema),
    values: {
      dept: "",
      section: "",
      username: "",
      email: ""
    },
  });

  // 登録ボタン押下
  const onSubmit = (data: FormValues) => {
    insMutation.mutate({
      ...data
    });
  };

  return (
    <FormContainer formContext={formContext} onSuccess={onSubmit}>
      <Stack spacing={2}>
        <Typography variant="h4">{`社員登録画面`}</Typography>
        <Stack spacing={2}>
          <SelectElement
            name="dept"
            size="small"
            sx={styles.SelectBase}
            options={[
              { id: '管理部', label: '管理部' },
              { id: '技術部', label: '技術部' },
              { id: '営業', label: '経営企画部' }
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
            登録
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