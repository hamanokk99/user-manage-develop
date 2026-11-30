"use client";
import { z } from "zod";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useRouter } from "next/navigation";
import { Button, Stack, Typography } from "@mui/material";
import { FormSelect } from "@/app/_components/FormSelect";
import { FormTextField } from "@/app/_components/FormTextField";
import { schema } from "@/app/_schemas/regist.schema";
import { allSections, depts } from "@/app/_constants/dept";
import { buttonStyle } from "@/app/_styles/form";

type FormValues = z.infer<typeof schema>;

/**
 * 社員更新画面
 */
export default function UpdatePage() {
  // URL からユーザーIDを取得
  const { userId } = useParams<{ userId: string }>();
  console.log(userId);
  // 画面遷移用
  const router = useRouter();

  // TODO: ユーザー情報取得API定義

  // フォーム定義
  const methods = useForm<FormValues>({
    resolver: zodResolver(schema),
    // TODO: 取得したユーザー情報を初期値に設定
    values: {
      dept: "",
      section: "",
      username: "",
      email: "",
    },
  });

  // TODO: 選択中の部署の課だけを選択肢にする
  const sections = allSections;

  // TODO: 更新API定義（完了したら完了メッセージを表示し、検索画面に戻る）

  // 更新ボタン押下
  const onSubmit = (data: FormValues) => {
    console.log(data);
    // TODO: 更新API呼び出し
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <Stack spacing={2} sx={{ width: "450px" }}>
          <Typography variant="h4">社員更新画面</Typography>
          <FormSelect name="dept" label="部署" options={depts} />
          <FormSelect name="section" label="課" options={sections} />
          <FormTextField name="username" label="名前" />
          <FormTextField name="email" label="メール" />
          <Stack direction="row" spacing={1}>
            <Button variant="contained" type="submit" sx={buttonStyle}>
              更新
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
