import Button from "../../../components/Button";
import classes from "./Hero.module.scss";

const Hero = () => {
  return (
    <>
      <section className={`${classes.hero}`} id="home">
        <div className={`${classes.hero__overlay}`}></div>
        <div className={`${classes.hero__content} wrapper`}>
          <div className={`${classes.hero__description}`}>
            <h1 className={`${classes.hero__title}`}>The Movie Example Title</h1>
            <p className={`${classes.hero__rating}`}>Rating 4.5/10</p>
            <p className={`${classes.hero__categories}`}>Fantasy</p>
            <p className={`${classes.hero__summary}`}>
              It is a long established fact that a reader will be distracted by the readable content of a page when
              looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of
              letters, as opposed to using 'Content here, content here', making it look like readable English.
            </p>
            <div className={`${classes.hero__buttons}`}>
              <Button btnClass="primary" title="Watch now"></Button>
              <Button btnClass="secondary" title="See More "></Button>
            </div>
          </div>
          <div className={`${classes.hero__images}`}>
            <div className={`${classes.hero__image}`}></div>
            <div className={`${classes.hero__image}`}></div>
            <div className={`${classes.hero__image}`}></div>
          </div>
        </div>
      </section>
      <div className="hero__arrow bounce">
        <a href="#about">arrow down</a>
      </div>
    </>
  );
};

export default Hero;
