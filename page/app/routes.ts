import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  layout("layouts/dashboard-layout.tsx", [
    index("routes/home.tsx"),
    route("playground/gridworld", "routes/playground/gridworld.tsx"),
    route("playground/bandit", "routes/playground/bandit.tsx"),
    route("playground/cartpole", "routes/playground/cartpole.tsx"),
    route("playground/custom", "routes/playground/custom.tsx"),
    route("compare", "routes/compare.tsx"),
    route("concepts", "routes/concepts.tsx"),
    route("settings", "routes/settings.tsx"),
  ]),
] satisfies RouteConfig;
