import Navigation from "./Navigation";

import classes from "./Header.module.scss";

const Header = () => {
  return (
    <header className={`${classes.header}`}>
      <div className={`${classes.header__content} wrapper`}>
        <Navigation />
        <div className={`${classes.header__logoContent}`}>
          <p>Logo</p>
        </div>
        <div className={`${classes.header__avatarContent}`}>
          <p>avatar</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
