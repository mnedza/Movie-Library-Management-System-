import Navigation from "./Navigation";

import classes from "./Header.module.scss";
import Logo from "../../components/Logo";
import Button from "../../components/Button";
import HamburgerIcon from "../../Icons/HamburgerIcon";
import Icon from "../../Icons/Icon";

const Header = () => {
  return (
    <header className={`${classes.header}`}>
      <div className="header__content wrapper">
        <Logo />
        <Navigation />
        <Icon iconClass="hamburger">
          <HamburgerIcon />
        </Icon>
        <Button btnClass="primary" title="Sign In" />
      </div>
    </header>
  );
};

export default Header;
