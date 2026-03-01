import { BellRing, Menu, Search } from "lucide-react";
import Link from "next/link";

import { itemsNavbar } from "@/data/itemsNavbar";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/Shared/Logo";
import { NavbarMobileProps } from "./NavbarMobile.type";
import { SelectorProfile } from "../../SelectorProfile";

export default function NavbarMobile(props: NavbarMobileProps) {
  const { users } = props;
  return (
    <div className="p-4 flex justify-between">
      <Logo />

      <Sheet>
        <SheetTrigger>
          <Menu />
        </SheetTrigger>
        <SheetContent side="left" className="bg-black">
          <div className="flex flex-col gap-4 p-8">
            {itemsNavbar.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                className="hover:text-gray-300 transition-all duration-300"
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="border border-white/70 my-5 mx-10" />
          <div className="flex justify-between gap-6 mt-4 mx-10">
            <Search className="cursor-pointer" />
            <BellRing className="cursor-pointer" />
            <SelectorProfile users={users} />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
