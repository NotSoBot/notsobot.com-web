import type { DashboardTranslations } from '../../translate';

import { Dashboard } from './dashboard';
import { DashboardCharacters } from './dashboardCharacters';
import { Settings } from './settings';
import { DashboardTags } from './dashboardTags';
import { DashboardContent } from './dashboardContent';
import { DashboardServers } from './dashboardServers';
import { Editor } from './editor';
import { Games } from './games';


export const PortugueseDashboard: DashboardTranslations = Object.freeze({
  ...Dashboard,
  ...DashboardCharacters,
  ...Settings,
  ...DashboardTags,
  ...DashboardContent,
  ...DashboardServers,
  ...Editor,
  ...Games,
});
