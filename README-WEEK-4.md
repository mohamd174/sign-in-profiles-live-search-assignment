# Weekly Assignment — Sign-In, Profiles and Live Search

This ZIP is a frontend patch based on the supplied App Shell and Communities Directory ZIP, plus the existing Week 3 NestJS auth API. It preserves the `apps/web/src` layout.

## Included
- `useDebounce` (300 ms) and live community search. Each effect owns an `AbortController`; cleanup cancels the previous request and stale results are ignored.
- `AuthProvider` / `useAuth`: register, login, logout, startup refresh-cookie restore, in-memory access token, and `refreshMe`.
- Login and registration pages; header sign-in/sign-out links.
- `RequireAuth` and protected `/profile` controlled form.
- `JoinButton` on the community detail page.

## Install / merge
1. Copy `apps/web/src` into your repository's `apps/web/src` (or compare/merge if you have local changes).
2. Ensure the web app has `react`, `react-dom`, `react-router-dom`, `vite`, TypeScript and the usual React Vite setup. React Router is already listed in `package.dependencies.json`.
3. Keep the Vite `/api` proxy pointed at `http://localhost:3000`. Do not put JWT secrets or database credentials in frontend environment variables.
4. Start the NestJS API and Vite frontend using your existing workspace scripts.

## API contract used by this frontend
- `POST /api/auth/register` and `POST /api/auth/login` return `{ user, accessToken }` and set the refresh cookie.
- `POST /api/auth/refresh` uses the httpOnly refresh cookie and returns `{ accessToken }`.
- `POST /api/auth/logout` clears the refresh cookie.
- `GET /api/users/me` returns the current authenticated user.
- `PATCH /api/users/me` updates `{ name, profile: { bio, location }, skills }`.
- `POST /api/communities/:id/members` joins the authenticated user. The inherited Week 3 API currently accepts `{ userId }`; the frontend sends the signed-in user's ID to match that API. For production, change this endpoint to derive the user ID from `@CurrentUser()` rather than trusting a body field.

## Backend integration required
The Week 3 ZIP did not yet provide `GET /api/users/me` or `PATCH /api/users/me`. The `backend-patch/` folder contains the controller method snippet, DTO, and service implementation guide. In `users.controller.ts`, import `Body`, `Patch`, `CurrentUser`, `AuthenticatedUser`, and `UpdateMeDto`; add the methods shown in `users.controller.me.patch.ts` before the `:id` route. In `UsersService`, add an `updateMe` method following `users.service.me.patch.ts`. Add `UpdateMeDto.ts` under `src/core/users/dto/` (rename it to `update-me.dto.ts` and export `UpdateMeDto`).

For the strongest membership security, update `POST :id/members` to accept `@CurrentUser()` and pass `user.sub` to `CommunitiesService.addMember(communityId, userId)`; remove `userId` from the request DTO/body.

## Notes
- Refresh tokens remain in the httpOnly cookie; the access token is held in memory, not localStorage.
- Search requests are debounced and aborted on query change/unmount.
- The frontend expects user objects to expose `id` or `_id`, `name`, `email`, `profile`, and `skills`.
- This is a patch ZIP, not a complete monorepo: merge it into your existing project rather than replacing the repository root.
