import Image from "next/image";
import Link from "next/link";
import Logo from "../../public/assets/images/kp-nine-logo.svg";
import styles from "./Footer.module.scss";

const Footer = () => {
  return (
    <>
      <footer className="bg-white">
        <div
          className={`${styles.footer_container} grid grid-cols-3 items-start`}
        >
          <div className="flex flex-col justify-start col-span-3 md:col-span-2 gap-12">
            <div className="grid grid-cols-2 gap-4">
              <Image src={Logo} alt="kp-logo" />
            </div>
            <div className="grid grid-cols-2 md:gap-4">
              <small className={`${styles.quick_links_text}`}>
                Quick Links
              </small>
              <Link
                className={`${styles.footer_anchor} flex col-span-2 justify-start`}
                href="https://pmyp.gov.pk/"
                target="_blank"
              >
                <p className="x-small">
                  Prime Minister’s Youth Programme (PMYB)
                </p>
              </Link>
            </div>
          </div>
          <div className="h-full flex items-end justify-end col-span-3 md:col-span-1">
            <div className={`${styles.nusoft_text}`}>
              <p className="x-small">
                Designed, developed and maintained by{" "}
                <Link href="https://nusoft.co/" target="_blank">
                  <span className={`${styles.footer_anchor}`}>nuSoft</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
