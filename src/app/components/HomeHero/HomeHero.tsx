import Image from "next/image";
import PMProgramme from "../../public/assets/images/kp-pm-youth-programme.png";
import styles from "./HomeHero.module.scss";

const HomeHero = () => {
  return (
    <>
      <div className={`${styles.hero_container} grid grid-cols-6 gap-5`}>
        <div
          className={`flex flex-col col-span-6 md:col-span-5 lg:col-span-4 gap-8 md:gap-20 justify-start md:justify-between`}
        >
          <div>
            <h1 className={`${styles.hero_heading}`}>
              Finding<br />The Fastest Pakistani
            </h1>
            <h6 className={`${styles.hero_sub_heading}`}>
              Searching for the fastest male and female runners to bring
              Pakistan its next gold medal
            </h6>
          </div>
          <div className="flex flex-col gap-2 md:gap-4">
            <p className={`${styles.partnership_text}`}>In partnership with</p>
            <Image
              className={`${styles.pmyp_image}`}
              src={PMProgramme}
              alt="pm-youth-programme"
            />
          </div>
        </div>
      </div>
      <div
        className={`flex flex-col col-span-5 gap-5 justify-center ${styles.yellow_section}`}
      >
        <div>
          <h3 className="font-light md:w-[90%] mx-auto">
          This groundbreaking, nationwide initiative is scouring universities to find the nation’s speed champions –
            <span> ARE YOU READY?</span>
          </h3>
        </div>
      </div>
    </>
  );
};

export default HomeHero;
