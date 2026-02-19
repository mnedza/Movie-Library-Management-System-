import Navigation from "./Navigation";

import classes from "./Header.module.scss";
import Logo from "../../components/Logo";
import Button from "../../components/Button";

const Header = () => {
  return (
    <header className={`${classes.header}`}>
      <div className="header__content wrapper">
        <Logo />
        <Navigation />
        <Button btnClass="primary" title="Sign In" />
      </div>
    </header>
  );
};

export default Header;
