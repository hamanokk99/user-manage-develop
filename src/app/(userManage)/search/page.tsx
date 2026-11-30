"use client";
import { useState } from "react";
import { z } from "zod";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { Button, Divider, Stack, Typography } from "@mui/material";
import { FormSelect } from "@/app/_components/FormSelect";
import { FormTextField } from "@/app/_components/FormTextField";
import { SearchResult } from "@/app/_components/SearchResult";
import { schema } from "@/app/_schemas/search.schema";
import { allSections, depts } from "@/app/_constants/dept";
import { UserInfo } from "@/app/_types/userType";
import { buttonStyle } from "@/app/_styles/form";

type FormValues = z.infer<typeof schema>;

/**
 * 社員検索画面
 */
export default function SearchPage() {
  // 検索ボタンを押したときの検索条件
  const [condition, setCondition] = useState<FormValues | null>(null);

  // 検索API定義（検索条件が変わると実行される）
  const { data } = useQuery({
    queryKey: ["users", condition],
    queryFn: async (): Promise<UserInfo[]> => {
      // 入力された条件だけを URL のパラメータにする
      const params = new URLSearchParams();
      if (condition?.dept) params.append("dept", condition.dept);
      if (condition?.section) params.append("section", condition.section);
      if (condition?.username) params.append("username_like", condition.username);
      if (condition?.email) params.append("email_like", condition.email);
      const res = await fetch(`http://localhost:3001/users?${params}`);
      return res.json();
    },
    enabled: condition !== null, // 検索ボタンを押すまでは実行しない
  });

  // フォーム定義
  const methods = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { dept: "", section: "", username: "", email: "" },
  });

  // 検索ボタン押下
  const onSubmit = (data: FormValues) => {
    setCondition(data);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          <Typography variant="h4">社員検索画面</Typography>
          <Stack direction="row" spacing={2}>
            <FormSelect name="dept" label="部署" options={depts} />
            <FormSelect name="section" label="課" options={allSections} />
          </Stack>
          <Stack direction="row" spacing={2}>
            <FormTextField name="username" label="名前" />
            <FormTextField name="email" label="メール" />
          </Stack>
          <Button variant="contained" type="submit" sx={buttonStyle}>
            検索
          </Button>
          <Divider />
          {data && data.length > 0 && <SearchResult users={data} />}
          {data?.length === 0 && <div>検索条件に一致するデータはありません</div>}
          <Button
            variant="contained"
            sx={buttonStyle}
            onClick={() => {
              // TODO: 登録画面への遷移
            }}
          >
            新規登録
          </Button>
        </Stack>
      </form>
    </FormProvider>
  );
}
