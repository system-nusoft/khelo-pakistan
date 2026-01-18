/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { EMAIL } from "@/constants/common";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import InclinedArrow from "../../public/assets/images/InclinedArrow.svg";
import EmailIcon from "../../public/assets/images/kp-mail-icon.svg";
import Button from "../Button/Button";
import ContactButton from "./components/ContactButton/ContactButton";
import TextArea from "./components/TextArea/TextArea";
import TextField from "./components/TextField/TextField";
import styles from "./ContactUsForm.module.scss";

const ContactUsForm = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");
  const [formErrors, setFormErrors] = useState<any>({});

  const handleInputChange = (event: any) => {
    const errors: any = {};
    const { name, value } = event.target;
    switch (name) {
      case "firstName": {
        setFirstName(value);
        if (!value) {
          errors.firstName = "First Name is required";
        } else {
          delete formErrors.firstName;
        }
        break;
      }
      case "lastName": {
        setLastName(value);
        if (!value) {
          errors.lastName = "Last Name is required";
        } else {
          delete formErrors.lastName;
        }
        break;
      }
      case "email": {
        setEmail(value);
        if (!value) {
          errors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          errors.email = "Email is invalid";
        } else {
          delete formErrors.email;
        }
        break;
      }
      case "phoneNumber": {
        setPhoneNumber(value);
        break;
      }
      case "message": {
        setMessage(value);
        if (!value) {
          errors.message = "Message is required";
        } else {
          delete formErrors.message;
        }
        break;
      }
      default:
        break;
    }
    setFormErrors((prevErrors: any) => {
      return { ...prevErrors, ...errors };
    });
  };

  const isFormInValid = () => {
    return (
      firstName === "" ||
      lastName === "" ||
      email === "" ||
      message === "" ||
      Object.keys(formErrors).length !== 0
    );
  };

  const resetFormFields = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhoneNumber("");
    setMessage("");
    setFormErrors({});
  };

  const onSubmit = async (e: any) => {
    e.preventDefault();

    if (isFormInValid()) {
      return;
    }

    let emailTemplate = EMAIL.contactUsEmailTemplate;

    const currentPath =
      window.location.pathname === ""
        ? "home"
        : window.location.pathname.replace("/", "");

    emailTemplate = emailTemplate
      .replace("{firstName}", firstName)
      .replace("{lastName}", lastName)
      .replace("{email}", email)
      .replace("{phoneNumber}", phoneNumber)
      .replace("{page}", currentPath)
      .replace("{message}", message);

    await fetch("https://khelo-pakistan.vercel.app/api/send-email", {
      body: JSON.stringify({
        to: EMAIL.receiver,
        from: EMAIL.sender,
        subject: `[New lead] ${firstName} filled a form`,
        message: emailTemplate,
      }),
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
    })
      .then((res: any) => {
        if (res.ok) {
          resetFormFields();
          toast.success("Email sent successfully");
        } else {
          toast.error("Failed to send email");
        }
      })
      .catch(() => {
        toast.error("Failed to send email");
      });
  };

  return (
    <div className="bg-white" id="contact-us-form">
      <div
        className={`${styles.contact_form_container} grid grid-cols-6 gap-5`}
      >
        <div className={`flex flex-col col-span-6 gap-4`}>
          <h3 className={`${styles.form_heading}`}>
            The race for gold begins
          </h3>
          <h6 className={`${styles.form_sub_heading}`}>
            Whether you’re a runner, coach, or volunteer, your role is vital in
            discovering Pakistan’s next champions
          </h6>
        </div>
        <div
          className={`flex flex-col col-span-6 md:col-span-6 gap-5 ${styles.input_fields_div} mt-4`}
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 md:col-span-1">
              <TextField
                placeholder="First Name*"
                required
                name="firstName"
                value={firstName}
                onChange={handleInputChange}
                error={formErrors.firstName}
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <TextField
                placeholder="Last Name*"
                required
                name="lastName"
                value={lastName}
                onChange={handleInputChange}
                error={formErrors.lastName}
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <TextField
                placeholder="Email*"
                required
                name="email"
                value={email}
                onChange={handleInputChange}
                error={formErrors.email}
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <TextField
                placeholder="Phone Number"
                name="phoneNumber"
                value={phoneNumber}
                onChange={handleInputChange}
              />
            </div>
            <div className="col-span-2">
              <TextArea
                placeholder="What would you like help with?*"
                required
                name="message"
                value={message}
                onChange={handleInputChange}
                error={formErrors.message}
              />
            </div>
          </div>
          <div>
            <Button
              // disabled={isFormInValid()}
              label="Send Message"
              btnClass="filledBtn"
              onClick={onSubmit}
            />
          </div>
        </div>
        <div className="flex flex-col col-span-6 gap-5 mt-4 md:h-32">
          <ContactButton
            icon={EmailIcon}
            text="khelopakistannine@gmail.com"
            link="#"
            alt="email-icon"
            isEmail
            copyIcon={InclinedArrow}
          />
          {/* <ContactButton
            icon={PhoneIcon}
            text="+123456789"
            link="#"
            alt="phone-icon"
            copyIcon={Copy}
          /> */}
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss={false}
        draggable={false}
        pauseOnHover={false}
        theme="light"
      />
    </div>
  );
};

export default ContactUsForm;
