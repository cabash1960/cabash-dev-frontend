import { Outlet } from "react-router";
import Hero from "~/components/hero";

export default function HomeLayout() {
  return (
    <>
      <section className="max-w-6xl mx-auto px-6 my-8">
        <Hero
          name={"Blessing"}
          text={
            "I build friendly web experiences and help others become confident,modern developers."
          }
        />
        <Outlet />
      </section>
    </>
  );
}
