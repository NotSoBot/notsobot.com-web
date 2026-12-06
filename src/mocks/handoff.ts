// notsobot.com's half of the sign-in handoff to notsogames.com and notsostudio.com (src/auth/handoff.ts,
// src/pages/auth/HandoffPage.tsx) over the dashboard mocks' fake fetch (registered by ./dashboard/index.ts): the code the
// page asks for, for either site (`target`). It carries sha256(state) (`mock.<hash>`), so notsogames.com-web's and
// notsostudio.com-web's own mocks redeem only a state the code was made for. The redeem, guests and the games' web
// routes are those repos' mocks
import { isHandoffSite } from '@/auth/handoff';


// `__dashboardMocks.handoffFails(true)`, kept in sessionStorage: the code's request answers 500
export const HANDOFF_FAILS_KEY = 'dashboardMocks:handoffFails';


type Route = (method: string, pattern: string, handler: (match: RegExpMatchArray, request: {method: string, query: URLSearchParams, body: Record<string, unknown>, authorization: string | null}) => unknown) => void;
type MakeError = (status: number, code: number, message: string, metadata?: Record<string, unknown>) => Error;


export function registerHandoffMocks(route: Route, error: MakeError): void {
  route('POST', '/auth/handoff', (_match, { body }) => {
    if (sessionStorage.getItem(HANDOFF_FAILS_KEY) === '1') {
      throw error(500, 0, '500: Internal Server Error');
    }
    if (!isHandoffSite(body.target) || typeof body.state_hash !== 'string' || !/^[0-9a-f]{64}$/.test(body.state_hash)) {
      throw error(400, 50035, 'Invalid Form Body');
    }
    return {code: `mock.${body.state_hash}`};
  });
}
