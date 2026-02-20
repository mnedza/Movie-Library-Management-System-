import type { NavItemProps } from "../types/NavigationProps";
import styles from "./NavItem.module.scss";

const NavItem = ({ children }: NavItemProps) => {
  return <li className={`${styles.navItem}`}>{children}</li>;
};

export default NavItem;
