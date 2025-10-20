"use client"
import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  TableContainer,
  Paper,
  IconButton,
  Button,
  Dialog,
  Snackbar,
  Alert,
  AlertTitle,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { css } from "@emotion/react";
import { UserInfo } from "@/types/userType";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CloseIcon from "@mui/icons-material/Close";

const styles = {
  Header: css`
    background-color: #3f51b5;
  `,
  HeaderText: css`
    color: #fff;
  `,
};

// Props定義
interface PropsType {
  users: UserInfo[];
}

export const SearchResult = (props: PropsType) => {
  const router = useRouter();

  // 検索結果一覧
  const [results, setResults] = useState<UserInfo[]>([]);
  // 削除確認ダイアログ開閉状態管理
  const [open, setOpen] = useState<boolean>(false);
  // 削除完了アラート開閉状態管理
  const [openResult, setOpenResult] = useState<boolean>(false);
  // 削除対象ユーザーID
  const [deleteId, setDeleteId] = useState<string>("");

  // TODO: 削除API定義

  useEffect(() => {
    setResults(props.users);
  },[props])

  return (
    <>
      <TableContainer component={Paper} sx={{ width: "650px" }}>
        <Table sx={{ minWidth: "650px" }}>
          <TableHead sx={styles.Header}>
            <TableRow>
              <TableCell sx={styles.HeaderText}>部署</TableCell>
              <TableCell sx={styles.HeaderText}>課</TableCell>
              <TableCell sx={styles.HeaderText}>名前</TableCell>
              <TableCell sx={styles.HeaderText}>メール</TableCell>
              <TableCell sx={styles.HeaderText}>編集</TableCell>
              <TableCell sx={styles.HeaderText}>削除</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {results?.map((row) => (
              <TableRow key={row.username}>
                <TableCell>
                  {row.dept}
                </TableCell>
                <TableCell>
                  {row.section}
                </TableCell>
                <TableCell>{row.username}</TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>
                  <IconButton
                    onClick={() => {
                      // TODO: 編集画面への遷移
                    }}
                  >
                    <EditIcon />
                  </IconButton>
                </TableCell>
                <TableCell>
                  <IconButton
                    onClick={() => {
                      // TODO: 削除確認ダイアログ呼び出し
                      // TODO: 削除対象ユーザーIDセット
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
      <Dialog open={open} onClose={() => setOpen(false)}>
        <div style={{ margin: "25px" }}>削除してもよろしいですか？</div>
        <Button
          variant="contained"
          size="small"
          sx={{ margin: "0 25px 25px 25px" }}
          onClick={() => {
            // TODO: 削除処理実行
          }}
        >
          OK
        </Button>
      </Dialog>
      {openResult && (
        <Snackbar open onClose={() => setOpenResult(false)}>
          <Alert
            severity="success"
            action={
              <IconButton color="inherit" size="small">
                <CloseIcon fontSize="inherit" />
              </IconButton>
            }
            onClick={() => setOpenResult(false)}
          >
            <AlertTitle>success</AlertTitle>
            <div>削除が完了しました</div>
          </Alert>
        </Snackbar>
      )}
    </>
  );
};
