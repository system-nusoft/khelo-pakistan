"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "../../public/assets/images/kp-nine-logo.svg";
import Button from "../Button/Button";
import styles from "./Header.module.scss";

const Header = () => {
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  let lastScrollY = 0;

  const handleScroll = () => {
    if (typeof window !== "undefined") {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 170) {
        setVisible(true);
        setScrolled(false);
      } else if (currentScrollY > lastScrollY) {
        setVisible(false);
        setScrolled(true);
      } else {
        setVisible(true);
        setScrolled(true);
      }

      lastScrollY = currentScrollY;
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`${styles.header_container} ${
        visible ? styles.visible : styles.hidden
      } ${scrolled ? styles.scrolled : ""}`}
    >
      <div className={`${styles.header_inner_div}`}>
        <div className="flex flex-row items-center">
          <div>
            <Link href="/" onClick={handleClick}>
              <Image
                src={Logo}
                alt="header-logo"
                className={`${styles.header_logo} mb-2`}
              />
            </Link>
          </div>
        </div>
        <div className={`flex ${styles.header_contact_us_button}`}>
          <Link href="#contact-us-form">
            <Button btnClass="outlinedBtn" label="Get in Touch" />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
