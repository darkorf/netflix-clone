import { NavbarProps } from "./Navbar.type";
import NavbarDesktop from "./NavbarDesktop/NavbarDesktop";
import NavbarMobile from "./NavbarMobile/NavbarMobile";

export default function Navbar(props: NavbarProps) {
  const { users } = props;

  return (
    <nav>
      <div className="hidden mx-auto md:block">
        <NavbarDesktop users={users} />
      </div>
      <div className="md:hidden">
        <NavbarMobile users={users} />
      </div>
    </nav>
  );
}
