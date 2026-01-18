import Image from "next/image";
import Link from "next/link";
import PMProgramme from "../../public/assets/images/kp-pm-youth-programme-black.png";
import Button from "../Button/Button";
import styles from "./Partnership.module.scss";

const Partnership = () => {
  return (
    <>
      <div className={`${styles.hero_container} grid grid-cols-5 gap-5`}>
        <div
          className={`flex flex-col col-span-5 gap-4 lg:gap-10 justify-center`}
        >
          <h3 className={`${styles.hero_heading}`}>In partnership with</h3>
          <Image
            className={`${styles.pm_programme_image}`}
            src={PMProgramme}
            alt="pm-youth-programme"
          />
          <h6 className={`${styles.hero_sub_heading}`}>
            Targeting diverse age groups across multiple regions, this
            initiative aims to find the fastest runners and elevate the sport of
            running throughout Pakistan
          </h6>
          <Link
            href="https://pmyp.gov.pk/"
            target="_blank"
            className="w-fit mx-auto"
          >
            <Button
              label="Prime Minister’s Youth Programme (PMYP)"
              btnClass="outlinedBtn"
              enableArrow
            />
          </Link>
        </div>
      </div>
    </>
  );
};

export default Partnership;
