// The dashboard's strings, fetched when someone opens the dashboard (loadDashboardText in i18n/translate.ts) so the
// public pages don't carry them.
import { Dashboard } from './dashboard';
import { DashboardCharacters } from './dashboardCharacters';
import { Settings } from './settings';
import { DashboardTags } from './dashboardTags';
import { DashboardContent } from './dashboardContent';
import { DashboardServers } from './dashboardServers';
import { Editor } from './editor';
import { Games } from './games';


export const EnglishDashboard = Object.freeze({
  ...Dashboard,
  ...DashboardCharacters,
  ...Settings,
  ...DashboardTags,
  ...DashboardContent,
  ...DashboardServers,
  ...Editor,
  ...Games,
});
