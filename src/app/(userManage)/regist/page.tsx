"use client";
import { z } from "zod";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Button, Stack, Typography } from "@mui/material";
import { FormSelect } from "@/app/_components/FormSelect";
import { FormTextField } from "@/app/_components/FormTextField";
import { schema } from "@/app/_schemas/regist.schema";
import { useMessageStore } from "@/app/_stores/useMessageStore";
import { allSections, depts } from "@/app/_constants/dept";
import { buttonStyle } from "@/app/_styles/form";

type FormValues = z.infer<typeof schema>;

/**
 * 社員登録画面
 */
export default function RegistPage() {
  // 画面遷移用
  const router = useRouter();
  // 完了メッセージの表示
  const showMessage = useMessageStore((state) => state.showMessage);

  // フォーム定義
  const methods = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { dept: "", section: "", username: "", email: "" },
  });

  // TODO: 選択中の部署の課だけを選択肢にする
  const sections = allSections;

  // 登録API定義
  const mutation = useMutation({
    mutationFn: async (value: FormValues) => {
      const res = await fetch("http://localhost:3001/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(value),
      });
      return res.json();
    },
    onSuccess: () => {
      showMessage("登録が完了しました");
      router.push("/search");
    },
  });

  // 登録ボタン押下
  const onSubmit = (data: FormValues) => {
    mutation.mutate(data);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <Stack spacing={2} sx={{ width: "450px" }}>
          <Typography variant="h4">社員登録画面</Typography>
          <FormSelect name="dept" label="部署" options={depts} />
          <FormSelect name="section" label="課" options={sections} />
          <FormTextField name="username" label="名前" />
          <FormTextField name="email" label="メール" />
          <Stack direction="row" spacing={1}>
            <Button variant="contained" type="submit" sx={buttonStyle}>
              登録
            </Button>
            <Button
              variant="contained"
              sx={buttonStyle}
              onClick={() => router.push("/search")}
            >
              戻る
            </Button>
          </Stack>
        </Stack>
      </form>
    </FormProvider>
  );
}
