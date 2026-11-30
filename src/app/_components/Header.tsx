"use client";
import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";

export const Header = () => {
  // TODO: ストアからログインユーザーの情報を取得

  return (
    <AppBar position="fixed" sx={{ zIndex: 1300 }}>
      <Toolbar variant="dense">
        <Typography sx={{ flexGrow: 1 }}>社員管理システム v0.0.1</Typography>
        <Box sx={{ marginRight: "20px" }}>
          {/* TODO: 部署・課・名前を表示 */}
          部署 課 名前
        </Box>
        <Button
          variant="outlined"
          color="inherit"
          onClick={() => {
            // TODO: ログアウト（ストアのユーザー情報を削除）
          }}
        >
          ログアウト
        </Button>
      </Toolbar>
    </AppBar>
  );
};
