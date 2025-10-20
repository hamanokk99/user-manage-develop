import { rest } from "msw";
import user001 from "../json/user.json";
import userList from "../json/users.json";

export const user = [
  rest.post("/users/entry", (req, res, ctx) =>
    res(ctx.status(200), ctx.json("0002"))
  ),
  rest.patch("/users/0001", (req, res, ctx) =>
    res(ctx.status(200), ctx.json("0001"))
  ),
  rest.delete("/users/0001", (req, res, ctx) =>
    res(ctx.status(200), ctx.json("0001"))
  ),
  rest.get("/users/0001", (req, res, ctx) =>
    res(ctx.status(200), ctx.json(user001))
  ),
  rest.post("/users", (req, res, ctx) =>
    res(ctx.status(200), ctx.json(userList))
  ),
];
