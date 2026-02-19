import type MyButtonProps from "../types/MyButtonProps";
import classes from "./Button.module.scss";

const Button = ({ btnClass, title }: MyButtonProps) => {
  return <button className={classes[btnClass]}>{title}</button>;
};

export default Button;
