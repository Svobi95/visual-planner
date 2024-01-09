import { type DefaultSession, type DefaultUser } from "next-auth";

interface IUser extends DefaultUser {
  accessToken: string;

  /*
    Token is recreated every hour (or whatever is defined in env.NEXTAUTH_RECREATE_TOKEN_AFTER_SECONDS) 
    and this holds the last create/recreate timestamp. 
    Token is also refreshed automatically everytime the authenticated user touches the API.
    The ExpiresAt time is pushed forward as well when token is refreshed or recreated.
    */

  accessTokenExpiresAt: number;
  accessTokenCreatedAt: number;
  accessTokenRefreshedAt: number;
}

interface ISession extends DefaultSession {
  user: IUser;
}

declare module "next-auth" {
  // eslint-disable-next-line @typescript-eslint/no-empty-interface
  interface User extends IUser {}
  interface Session {
    user: IUser;
  }
}
declare module "next-auth/jwt" {
  // eslint-disable-next-line @typescript-eslint/no-empty-interface
  interface JWT extends IUser {}
}
