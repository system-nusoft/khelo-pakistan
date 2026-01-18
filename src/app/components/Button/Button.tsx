import Image from "next/image";
import RightArrow from "../../public/assets/images/kp-enable-arrow.svg";
import RightArrowBlack from "../../public/assets/images/right-arrow-black.svg";
import styles from "./Button.module.scss";

interface ButtonProps {
  btnClass?:
    | "filledBtn"
    | "grayBtn"
    | "outlinedBtn"
    | "whiteBtn"
  label: string;
  onClick?: (e: React.MouseEvent) => void;
  enableArrow?: boolean;
  enableArrowBlack?: boolean;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  btnClass = "filledBtn",
  label,
  onClick,
  enableArrow,
  enableArrowBlack,
  disabled,
}) => {
  return (
    <button
      className={`${styles[btnClass]}`}
      onClick={onClick}
      disabled={disabled}
    >
      {label} {enableArrow ? <Image src={RightArrow} alt="Arrow" /> : ""}{" "}
      {enableArrowBlack ? <Image src={RightArrowBlack} alt="Arrow" /> : ""}
    </button>
  );
};

export default Button;
