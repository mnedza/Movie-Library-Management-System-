import Navigation from "./Navigation";

import classes from "./Header.module.scss";
import Logo from "../../components/Logo";

const Header = () => {
  return (
    <header className={`${classes.header}`}>
      <div className="header__content wrapper">
        <Logo />
        <Navigation />
        <button className="primary">Sign In</button>
      </div>
    </header>
  );
};

export default Header;
