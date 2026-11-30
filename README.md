# 社員管理システム（実技演習）

React 研修の実技演習で使うサンプルプロジェクトです。

## 起動方法

ターミナルを 2 つ開き、それぞれで以下を実行します。

```bash
npm install          # 最初の 1 回だけ
npm run mock         # モック API（json-server）を http://localhost:3001 で起動
```

```bash
npm run dev          # 画面を http://localhost:3000 で起動
```

## ログイン用のユーザー

| ユーザーID | パスワード |
|---|---|
| user01 | password01 |

## API（json-server）

データは src/mocks/db.json に保存されます。登録・更新・削除をすると、このファイルの内容が書き換わります。

| 処理 | メソッド | URL |
|---|---|---|
| ログイン認証 | GET | http://localhost:3001/accounts?userId={ユーザーID}&passwd={パスワード} |
| 社員情報検索 | GET | http://localhost:3001/users?dept={部署}&section={課}&username_like={名前}&email_like={メール} |
| 社員情報取得 | GET | http://localhost:3001/users/{id} |
| 社員情報登録 | POST | http://localhost:3001/users |
| 社員情報更新 | PATCH | http://localhost:3001/users/{id} |
| 社員情報削除 | DELETE | http://localhost:3001/users/{id} |
