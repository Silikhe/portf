import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    defaultPreload: "intent",
    defaultPreloadDelay: 100,
    scrollRestoration: true,
    defaultPreloadStaleTime: 60_000,
  });

  return router;
};
