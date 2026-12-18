import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";

export const Route = createFileRoute("/usuario")({
  component: () => (
    <Shell>
      <Outlet />
    </Shell>
  ),
});
