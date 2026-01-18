"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Cross from "../../../../public/assets/images/Cross.svg";
import DownArrow from "../../../../public/assets/images/DownArrowMenu.svg";
import Hamburger from "../../../../public/assets/images/hamburger.svg";
import RightArrowBlack from "../../../../public/assets/images/external-link.png";
import MenuItem from "../MenuItem/MenuItem";
import styles from "./NavMenu.module.scss";

const navMenu = [
  {
    menuItem: "About",
    navigate: "about",
    navigate_mob: "about",
  },
  {
    menuItem: "Services",
    navigate: "services",
    subMenu: [
      {
        label: "Software Development",
        link: "/services/software-development",
      },
      {
        label: "Cloud & DevOps",
        link: "/services/cloud-devops",
      },
      {
        label: "Data Analytics",
        link: "/services/data-analytics",
      },
      {
        label: "Marketing & Design",
        link: "/services/marketing-design",
      },
    ],
  },
  {
    menuItem: "Products",
    navigate: "products",
    subMenu: [
      {
        label: "Turnz",
        link: "/products/turnz",
      },
      {
        label: "Shopp",
        link: "https://www.shopp.pk/home",
        icon: RightArrowBlack,
        target: "_blank",
      },
      {
        label: "nuTalent",
        link: "https://nutalent.co/",
        icon: RightArrowBlack,
        target: "_blank",
      },
    ],
  },
  {
    menuItem: "Case Studies",
    navigate: "case-studies",
    navigate_mob: "case-studies",
  },
];

const scrollSections = ["about"];

const NavMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <nav className="flex flex-col md:flex-row items-end ml-10">
        {/* Desktop View */}
        <div className="md:flex md:items-center hidden">
          {navMenu.map((item, index) => (
            <MenuItem
              key={index}
              title={item.menuItem}
              navigate={item.navigate}
              options={item.subMenu}
            />
          ))}
        </div>
        {/* Mobile View */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="p-2">
            {isOpen ? (
              <Image src={Cross} alt="Cross" />
            ) : (
              <Image src={Hamburger} alt="hamburger" />
            )}
          </button>
        </div>
        {isOpen && (
          <div className={`${styles.mobile_nav} md:hidden flex flex-col`}>
            <div>
              {navMenu.map((item, index) => (
                <div key={index} onClick={() => toggleAccordion(index)}>
                  <Link
                    href={
                      item.subMenu
                        ? "#"
                        : window.location.pathname === "/"
                        ? scrollSections.includes(item.navigate_mob)
                          ? `#${item.navigate_mob}`
                          : `/${item.navigate_mob}`
                        : scrollSections.includes(item.navigate_mob)
                        ? `/#${item.navigate_mob}`
                        : `/${item.navigate_mob}`
                    }
                    onClick={(e) => {
                      if (item.subMenu) {
                        e.preventDefault();
                        setOpenIndex(openIndex === index ? null : index);
                      } else {
                        setIsOpen(false);
                      }
                    }}
                  >
                    <div
                      className={`${styles.menu_item_mob} flex justify-between`}
                    >
                      <h4>{item.menuItem}</h4>
                      {item.subMenu && (
                        <Image
                          className={`${
                            openIndex === index ? "rotate-180" : ""
                          }`}
                          src={DownArrow}
                          alt="down-arrow"
                        />
                      )}
                    </div>
                  </Link>

                  <div
                    className={`transition-[max-height] duration-500 overflow-hidden ${
                      openIndex === index ? "max-h-[20rem]" : "max-h-0"
                    }`}
                  >
                    {item.subMenu &&
                      item.subMenu.map((subMenuItem, subIndex) => (
                        <div
                          key={subIndex}
                          className={`${styles.subMenu_item_mob}`}
                        >
                          <Link
                            href={subMenuItem.link}
                            target={subMenuItem.target}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <h4 className="flex justify-between">
                              {subMenuItem.label}{" "}
                              {subMenuItem.icon && (
                                <Image
                                  src={subMenuItem.icon}
                                  alt={subMenuItem.label}
                                  width={30}
                                  height={20}
                                  className="ml-2"
                                />
                              )}
                            </h4>
                          </Link>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default NavMenu;
