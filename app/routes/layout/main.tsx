import { Outlet } from "react-router";
import type { Route } from "../projects/+types/details";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "CabashDev" },
    { name: "description", content: "Welcome to my portfolio" },
  ];
}
export default function HomeLayout() {
  return (
    <>
      <section className="max-w-6xl mx-auto px-6 my-8">
        <Outlet />
      </section>
    </>
  );
}
