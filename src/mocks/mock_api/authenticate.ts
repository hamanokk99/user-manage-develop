import { rest } from "msw";
import authResponse from "../json/user.json";

export const authenticate = [
  rest.post("/authenticate", (req, res, ctx) =>
    res(ctx.status(200), ctx.json(authResponse))
  ),
];
