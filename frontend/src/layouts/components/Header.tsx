import Navigation from "./Navigation";

import classes from "./Header.module.scss";
import Logo from "../../components/Logo";
import Button from "../../components/Button";
import HamburgerIcon from "../../Icons/HamburgerIcon";
import Icon from "../../Icons/Icon";
import NavItem from "../../components/NavItem";

const Header = () => {
  return (
    <header className={`${classes.header}`}>
      <div className={`${classes.header__content} wrapper`}>
        <Logo />
        <Navigation />
        <Icon iconClass="hamburger">
          <HamburgerIcon />
        </Icon>
        <div className={`${classes.header__authButtons}`}>
          <NavItem>
            <a>Sign In</a>
          </NavItem>
          <Button btnClass="primary-reversed" title="Sign Up" />
        </div>
      </div>
    </header>
  );
};

export default Header;
