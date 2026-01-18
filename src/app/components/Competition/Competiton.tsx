import Image from "next/image";
import Compeition1Mob from "../../public/assets/images/kp-competition-1-mob.png";
import Compeition1 from "../../public/assets/images/kp-competition-1.png";
import Compeition2Mob from "../../public/assets/images/kp-competition-2-mob.png";
import Compeition2 from "../../public/assets/images/kp-competition-2.png";
import Compeition3Mob from "../../public/assets/images/kp-competition-3-mob.png";
import Compeition3 from "../../public/assets/images/kp-competition-3.png";
import styles from "./Competition.module.scss";

const Competition = () => {
  return (
    <>
      <div className={`${styles.competition_container}`}>
        <div className={`${styles.headings_wrapper} text-center`}>
          <h3 className={`${styles.heading}`}>More than just a race</h3>
          <h6 className={`${styles.sub_heading}`}>
            It’s a movement to revolutionize Pakistan’s sporting landscape. Our
            vision is to:
          </h6>
        </div>
        <div className={`${styles.key_features_wrapper}`}>
          <div className={`${styles.content_wrapper} grid grid-cols-2`}>
            {/* Box 1 (Desktop) */}
            <div
              className={`${styles.content_box} ${styles.box_1} col-span-2 md:col-span-2 hidden md:flex flex-col`}
            >
              <div className={`${styles.content_box_text_wrapper}`}>
                <h4 className={`${styles.content_box_heading}`}>
                  Foster a vibrant sports culture rooted in health and national
                  pride
                </h4>
                <Image src={Compeition1} alt="competition-1" />
              </div>
            </div>
            {/* Box 1 (Mobile) */}
            <div
              className={`${styles.content_box} ${styles.box_1_mob} col-span-2 md:col-span-2 flex md:hidden flex-col`}
            >
              <div className={`${styles.content_box_text_wrapper_mob}`}>
                <Image src={Compeition1Mob} alt="competition-1" />
                <div>
                  <h6 className={`${styles.content_box_heading}`}>
                    Foster a vibrant sports culture rooted in health and
                    national pride
                  </h6>
                </div>
              </div>
            </div>
            {/* Box 2 */}
            <div
              className={`${styles.content_box} ${styles.box_2} col-span-2 md:col-span-1 hidden md:flex flex-col`}
            >
              <div className={`${styles.content_box_text_wrapper}`}>
                <h6 className={`${styles.content_box_heading}`}>
                  Connect sports with commercial ventures to provide sustainable
                  support for athletes
                </h6>
                <Image src={Compeition2} alt="competition-2" />
              </div>
            </div>
            {/* Box 2 (Mobile) */}
            <div
              className={`${styles.content_box} ${styles.box_1_mob} col-span-2 md:col-span-2 flex md:hidden flex-col`}
            >
              <div className={`${styles.content_box_text_wrapper_mob}`}>
                <Image src={Compeition2Mob} alt="competition-2" />
                <div>
                  <h6 className={`${styles.content_box_heading}`}>
                    Connect sports with commercial ventures to provide
                    sustainable support for athletes
                  </h6>
                </div>
              </div>
            </div>
            {/* Box 3 */}
            <div
              className={`${styles.content_box} ${styles.box_3} col-span-2 md:col-span-1 hidden md:flex flex-col`}
            >
              <div className={`${styles.content_box_text_wrapper}`}>
                <h6 className={`${styles.content_box_heading}`}>
                  Drive investment in sports development and create financial
                  growth opportunities
                </h6>
                <Image src={Compeition3} alt="competition-3" />
              </div>
            </div>
            {/* Box 3 (Mobile) */}
            <div
              className={`${styles.content_box} ${styles.box_1_mob} col-span-2 md:col-span-2 flex md:hidden flex-col`}
            >
              <div className={`${styles.content_box_text_wrapper_mob}`}>
                <Image src={Compeition3Mob} alt="competition-3" />
                <div>
                  <h6 className={`${styles.content_box_heading}`}>
                    Drive investment in sports development and create financial
                    growth opportunities
                  </h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Competition;
