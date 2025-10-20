import { authenticate } from "./mock_api/authenticate";
import { user } from "./mock_api/user";
export const handlers = [...authenticate, ...user];
