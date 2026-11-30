"use client";
import { useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  IconButton,
  Paper,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { UserInfo } from "@/app/_types/userType";

// 一覧の見出しのスタイル
const headerStyle = { background: "#3f51b5", color: "#FFF" };

type Props = {
  users: UserInfo[];
};

export const SearchResult = ({ users }: Props) => {
  // 削除確認ダイアログの開閉状態
  const [open, setOpen] = useState<boolean>(false);
  // 削除完了メッセージの開閉状態
  const [openResult, setOpenResult] = useState<boolean>(false);
  // 削除するユーザーのID
  const [deleteId, setDeleteId] = useState<number>();

  // TODO: 削除API定義

  return (
    <>
      <TableContainer component={Paper} sx={{ width: "700px" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={headerStyle}>部署</TableCell>
              <TableCell sx={headerStyle}>課</TableCell>
              <TableCell sx={headerStyle}>名前</TableCell>
              <TableCell sx={headerStyle}>メール</TableCell>
              <TableCell sx={headerStyle}>編集</TableCell>
              <TableCell sx={headerStyle}>削除</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.dept}</TableCell>
                <TableCell>{user.section}</TableCell>
                <TableCell>{user.username}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <IconButton
                    aria-label="編集"
                    onClick={() => {
                      // TODO: 編集画面への遷移
                    }}
                  >
                    <EditIcon />
                  </IconButton>
                </TableCell>
                <TableCell>
                  <IconButton
                    aria-label="削除"
                    onClick={() => {
                      // TODO: 削除対象ユーザーIDのセット
                      // TODO: 削除確認ダイアログを開く
                    }}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* 削除確認ダイアログ */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <div style={{ margin: "25px" }}>削除してもよろしいですか？</div>
        <Button
          variant="contained"
          size="small"
          sx={{ margin: "0 25px 25px 25px" }}
          onClick={() => {
            // TODO: 削除API呼び出し
          }}
        >
          OK
        </Button>
      </Dialog>

      {/* 削除完了メッセージ */}
      <Snackbar
        open={openResult}
        autoHideDuration={3000}
        onClose={() => setOpenResult(false)}
      >
        <Alert severity="success" onClose={() => setOpenResult(false)}>
          削除が完了しました
        </Alert>
      </Snackbar>
    </>
  );
};
