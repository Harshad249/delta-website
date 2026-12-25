import type { Access } from "payload";

export const anyone: Access = () => true;
export const loggedIn: Access = ({ req }) => Boolean(req.user);
/** Form submissions are created by the site's own form handlers (Local API), never directly through the REST API. */
export const nobody: Access = () => false;
