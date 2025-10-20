"use client"
import { AppBar, Toolbar, Grid, Button } from "@mui/material";

export const Header = () => {
  // ストアからログインユーザーの情報を取得

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: 1251,
        height: "50px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Toolbar>
        <Grid container sx={{width:"100%"}}>
          <Grid size={5} sx={{ display: "flex", alignItems: "center" }}>
            社員管理システム v0.0.1
          </Grid>
          <Grid
            size={5}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "right",
            }}
          >
            <div>
            <span>{'部署を表示'}</span>
            &nbsp;
            <span>{'課を表示'}</span>
            &nbsp;
            <span>{'名前を表示'}</span>
            </div>
          </Grid>
          <Grid size={2} sx={{ textAlign: "right" }}>
            <Button variant="outlined" color="inherit" onClick={() => {}}>
              ログアウト
            </Button>
          </Grid>
        </Grid>
      </Toolbar>
    </AppBar>
  );
};
