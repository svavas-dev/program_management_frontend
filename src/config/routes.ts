// @/config/routes.ts

export const routes = {
  deanDashboard: "/dean-dashboard",
  projects: "/projects",
  projectDetail: "/projects/:id",
  faculty: "/faculty",
  outcomes: "/outcomes",
  outcomeDetail: "/outcomes/:id",
  documents: "/documents",
  students: "/students",
  achievements: "/achievements",
  profile: "/profile",
  settings: "/settings",
  notifications: "/notifications",
  superAdmin: "/super-admin",
  login: "/login",
  moderatorDashboard: "/moderator-dashboard",
  coordinatorDashboard: "/coordinator-dashboard",
  requestQuote: "/request-quote",
};

export function buildRoute(
  route: string,
  params: Record<string, string>,
): string {
  let result = route;
  Object.entries(params).forEach(([key, value]) => {
    result = result.replace(`:${key}`, value);
  });
  return result;
}

export const getProjectDetailUrl = (projectId: string) =>
  buildRoute(routes.projectDetail, { id: projectId });

export const getOutcomeDetailUrl = (outcomeId: string) =>
  buildRoute(routes.outcomeDetail, { id: outcomeId });
