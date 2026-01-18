import Image from "next/image";
import Areas from "../../public/assets/images/kp-areas.png";
import Cities from "../../public/assets/images/kp-cities.png";
import People from "../../public/assets/images/kp-people.png";

import styles from "./OurImpact.module.scss";

const contentData = [
  {
    title: "Nationwide launch",
    description:
      "Starting in Islamabad with a grand inauguration by PMYP, we’ll traverse the length and breadth of the country",
    image: Cities,
  },
  {
    title: "Prime locations",
    description:
      "University campuses and bustling public spaces will serve as our race tracks",
    image: Areas,
  },
  {
    title: "15000+ runners",
    description: "We’ll record thousands of athletes annually and handpick the elite to represent Pakistan on the world stage",
    image: People,
  },
];

const OurImpact = () => {
  return (
    <>
      <div className={`${styles.our_impact_container}`}>
        <div className={`${styles.headings_wrapper} text-center`}>
          <h3 className={`${styles.heading}`}>Our impact</h3>
          <h6 className={`${styles.sub_heading}`}>
            Accelerating the quest for Pakistan’s next olympic medal
          </h6>
        </div>
        <div className={`${styles.key_features_wrapper}`}>
          <div className={`${styles.content_wrapper} grid grid-cols-3 gap-6`}>
            {contentData.map((item, index) => (
              <div
                key={index}
                className={`${styles.content_box} col-span-3 md:col-span-1 flex flex-col`}
              >
                <Image
                  src={item.image}
                  alt={item.title.toLowerCase().replace(/\s+/g, "-")}
                  className={`${styles.content_box_img}`}
                />
                <div className={`${styles.content_box_text_wrapper}`}>
                  <h5 className={`${styles.content_box_heading}`}>
                    {item.title}
                  </h5>
                  <small className={`${styles.content_box_body}`}>
                    {item.description}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default OurImpact;
