"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Alert, Box, Snackbar } from "@mui/material";
import { Sidebar } from "@/app/_components/Sidebar";
import { Header } from "@/app/_components/Header";
import { useUserStore } from "@/app/_stores/useUserStore";
import { useMessageStore } from "@/app/_stores/useMessageStore";
import { layoutStyle } from "@/app/_styles/layout";

/**
 * ログイン後の画面（ホーム・検索・登録・更新）の共通レイアウト
 */
export default function UserManageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const loginUser = useUserStore((state) => state.loginUser);

  // 完了メッセージ
  const isOpen = useMessageStore((state) => state.isOpen);
  const message = useMessageStore((state) => state.message);
  const closeMessage = useMessageStore((state) => state.closeMessage);

  // ログインしていない場合はログイン画面に移動する
  useEffect(() => {
    if (!loginUser) {
      router.push("/login");
    }
  }, [loginUser, router]);

  return (
    <>
      <Box sx={layoutStyle.container}>
        <Box sx={layoutStyle.nav}>
          <Sidebar />
        </Box>
        <Header />
        <Box sx={layoutStyle.contents}>{children}</Box>
      </Box>
      <Snackbar open={isOpen} autoHideDuration={3000} onClose={closeMessage}>
        <Alert severity="success" onClose={closeMessage}>
          {message}
        </Alert>
      </Snackbar>
    </>
  );
}
