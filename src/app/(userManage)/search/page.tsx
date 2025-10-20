"use client"
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod/dist/zod.js";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useMutation } from '@tanstack/react-query';
import { Typography, Divider, Stack, Button } from "@mui/material";
import { FormContainer, TextFieldElement, SelectElement } from "react-hook-form-mui";
import { SearchResult } from "@/app/_components/SearchResult";
import { UserInfo } from "@/types/userType";
import { schema } from "@/schema/search.schema";
import { styles } from "../../../../public/css/searchPage"

/**
 * 検索画面
 */
export default function SearchPage() {

  // 画面遷移用
  const router = useRouter();

  // 検索API定義
  const mutation = useMutation({
    mutationFn: async (data: FormValues): Promise<UserInfo[]> => {
      const res = await fetch(
        "/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
      });
      return res.json();
    },
    onError: (error) => {
      console.error('エラー内容:', error.message);
    },
  });

  // 検索ボタン押下
  const onSubmit = (data: FormValues) => {
    // 検索API呼び出し
    mutation.mutate({
        ...data
    })
  };

  // Form定義
  type FormValues = z.infer<typeof schema>;
  const formContext = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      dept: "",
      section: "",
      username: "",
      email: "",
    },
  });

  return (
    <FormContainer formContext={formContext} onSuccess={onSubmit}>
      <Stack spacing={2}>
        <Typography variant="h4">社員検索画面</Typography>
        <Stack direction="row" spacing={2}>
          <SelectElement
            name="dept"
            size="small"
            label="部署"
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
            label="課"
            sx={styles.SelectBase}
            options={[
              { id: '1課', label: '1課' },
              { id: '2課', label: '2課' },
              { id: '3課', label: '3課' }
            ]}
          />
        </Stack>
        <Stack direction="row" spacing={2}>
          <TextFieldElement
            name="username"
            size="small"
            label="ユーザー名"
            sx={{ width: "170px" }}
          />
          <TextFieldElement
            name="email"
            size="small"
            label="Eメール"
            sx={{ width: "170px" }}
          />
        </Stack>
        <div>
          <Button variant="contained" type="submit" sx={{ width: "220px" }}>
            検索
          </Button>
        </div>
        <Divider />
        <SearchResult users={mutation.data || []} />
        <div>{mutation.data?.length === 0 && `検索条件に一致するデータはありません`}</div>
        <Button
          variant="contained"
          sx={styles.AddButton}
          onClick={() => {
            // TODO: 登録画面への遷移
          }}
        >
          新規登録
        </Button>
      </Stack>
    </FormContainer>
  );
};
