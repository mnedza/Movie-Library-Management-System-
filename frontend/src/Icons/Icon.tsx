import type { ReactNode } from "react";
import styles from "./Icons.module.scss";

interface IconProps {
  iconClass: string;
  children: ReactNode;
}

const Icon = ({ iconClass, children }: IconProps) => {
  return <button className={styles[iconClass]}>{children}</button>;
};

export default Icon;
