import { Outlet } from "react-router-dom";
import NavbarProductBar from "@/components/navbars/NavbarProductBar";
import FooterFillTitle from "@/components/sections/footer/FooterFillTitle";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header">
        <NavbarProductBar
          brand="Aria Max"
          logoPath="M2.5 10.25a1.25 1.25 0 0 1 2.5 0v3.5a1.25 1.25 0 0 1-2.5 0ZM7.25 6.75a1.25 1.25 0 0 1 2.5 0v10.5a1.25 1.25 0 0 1-2.5 0ZM12 2.75a1.25 1.25 0 0 1 2.5 0v18.5a1.25 1.25 0 0 1-2.5 0ZM16.75 7.75a1.25 1.25 0 0 1 2.5 0v8.5a1.25 1.25 0 0 1-2.5 0ZM21.5 10.75a1.25 1.25 0 0 1 2.5 0v2.5a1.25 1.25 0 0 1-2.5 0Z"
          links={[
            {
              text: "Store",
              href: "#hero"
            },
            {
              text: "Headphones",
              href: "#hero"
            },
            {
              text: "Earbuds",
              href: "#hero"
            },
            {
              text: "Speakers",
              href: "#hero"
            },
            {
              text: "Home Audio",
              href: "#hero"
            },
            {
              text: "Studio",
              href: "#hero"
            },
            {
              text: "Gaming",
              href: "#hero"
            },
            {
              text: "Kids",
              href: "#hero"
            },
            {
              text: "Accessories",
              href: "#hero"
            },
            {
              text: "Offers",
              href: "#hero"
            },
            {
              text: "Support",
              href: "#hero"
            }
          ]}
          menuLinks={[
            {
              text: "Design",
              href: "#design"
            },
            {
              text: "Highlights",
              href: "#highlights"
            },
            {
              text: "Sound",
              href: "#sound"
            },
            {
              text: "Everyday",
              href: "#everyday"
            }
          ]}
          button={{
            text: "Buy",
            href: "#buy"
          }}
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterFillTitle
          title="Aria"
        />
      </footer>
    </div>
  );
}
