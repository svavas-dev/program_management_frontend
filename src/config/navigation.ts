// @/config/navigation.ts

import {
  LayoutDashboard,
  Folder,
  Users,
  BarChart3,
  type LucideIcon,
} from 'lucide-react';
import { routes } from '@/config/routes';

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

export const NAVIGATION: NavItem[] = [
  {
    label: 'Dashboard',
    path: routes.deanDashboard,
    icon: LayoutDashboard,
  },
  {
    label: 'Projects',
    path: routes.projects,
    icon: Folder,
  },
  {
    label: 'Faculty',
    path: routes.faculty,
    icon: Users,
  },
  {
    label: 'Outcomes',
    path: routes.outcomes,
    icon: BarChart3,
  },
];
