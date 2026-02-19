import Button from "../../components/Button";
import classes from "./Navigation.module.scss";

const Navigation = () => {
  return (
    <nav className={`${classes.nav}`}>
      <ul className={`${classes.nav__list}`}>
        <li className={`${classes.nav__item}`}>
          <a>movies</a>
        </li>
        <li className={`${classes.nav__item}`}>
          <a>my library</a>
        </li>
        <li className={`${classes.nav__item}`}>
          <a>plan</a>
        </li>
        <li className={`${classes.nav__item}`}>
          <a>blog</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
