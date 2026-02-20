import NavItem from "../../components/NavItem";
import NavList from "../../components/NavList";

const Navigation = () => {
  return (
    <NavList>
      <NavItem>
        <a>movies</a>
      </NavItem>
      <NavItem>
        <a>my library</a>
      </NavItem>
      <NavItem>
        <a>blog</a>
      </NavItem>
      <NavItem>
        <a>pricing</a>
      </NavItem>
    </NavList>
  );
};

export default Navigation;
