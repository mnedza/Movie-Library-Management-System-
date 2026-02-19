import Button from "../../../components/Button";
import classes from "./Hero.module.scss";

const Hero = () => {
  return (
    <section className={`${classes.hero}`} id="home">
      <div className={`${classes.hero__overlay}`}></div>
      <div className={`${classes.hero__content} wrapper`}>
        <h1>Fast And Furious</h1>
        <p className={`${classes.hero__rating}`}>Rating 4.5/10</p>
        <p className={`${classes.hero__categories}`}>Fantasy</p>
        <p className={`${classes.hero__description}`}>
          It is a long established fact that a reader will be distracted by the readable content of a page when looking
          at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as
          opposed to using 'Content here, content here', making it look like readable English.
        </p>
        <Button btnClass="secondary" title="Watch now"></Button>
        <div className={`${classes.hero__images}`}>small img 1 small img 2 small img 3</div>
      </div>
      <div className="hero__arrow bounce">
        <a href="#about">arrow down</a>
      </div>
    </section>
  );
};

export default Hero;
