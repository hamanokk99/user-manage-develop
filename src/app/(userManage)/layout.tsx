"use client"

import { useEffect } from "react";
import { Sidebar } from "../_components/Sidebar";
import { Header } from "../_components/Header";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/stores/userUserStore";
import { useModalStore } from "@/stores/useModalStore";
import { styles } from "../../../public/css/mainlayout";

export default function CustomLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  
  // モーダル制御
  const { isOpen, content } = useModalStore();

  // ログインしていない場合はログイン画面に飛ばす
  const loginUser = useUserStore((state) => state.loginUser);
  useEffect(() => {
    loginUser ?? router.push("../login");
  });

  return (
    <>
      <div css={styles.container}>
        <div css={styles.nav}>
          <Sidebar />
        </div>
        <div css={styles.main}>
          <Header />
          <div css={styles.contents}>
          {children}
          </div>
        </div>
      </div>
      {isOpen && <div>{content}</div>}
    </>
  );
}
