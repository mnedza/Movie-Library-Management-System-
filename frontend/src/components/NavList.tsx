import type { NavListProps } from "../types/NavigationProps";
import style from "./NavList.module.scss";

const NavList = ({ children }: NavListProps) => {
  return (
    <nav>
      <ul className={style.navList}>{children}</ul>
    </nav>
  );
};

export default NavList;
