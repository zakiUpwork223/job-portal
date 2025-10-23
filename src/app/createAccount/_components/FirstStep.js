import { useState } from "react";
// import Image from "next/image";
import Input from "@/app/_components/inputs/Input";
import styles from "../CreateAccount.module.css";
// import step1 from "@/app/_assets/svg/step1.svg";
import Button from "@/app/_components/button/Button";
import CountryCodeComponent from "@/app/_components/countrySelect";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import * as Yup from "yup";
import { signup } from "../../../../lib/redux/slices/authSlice/authThunk";
import { MuiPhone } from "./MuiPhone";

const FirstStep = ({ handleInputs }) => {
  const [muiPhone, setMuiPhone] = useState("+1");
  const [country, setCountry] = useState("+92");
  const [enableButton, setEnableButton] = useState(true);
  const dispatch = useDispatch();

  const router = useRouter();
  const LoginClickHandler = () => {
    router.push("/login");
  };

  const setMuiPhoneNumer = (num) => {
    setMuiPhone(num);
    formik.setFieldValue("number", num);
  };

  const formik = useFormik({
    initialValues: {
      fullName: "",
      password: "",
      email: "",
      number: "",
      bio: "",
    },
    onSubmit: async (data) => {
      setEnableButton(false);
      const sortedData = { ...data};
      // handleInputs(sortedData);
      const userDetails = {
        fullName: sortedData.fullName,
        email: sortedData.email,
        password: sortedData.password,
        mobilePhone: sortedData.number,
        bio: sortedData.bio,
        role: "USER",
      };
      const response = await dispatch(signup(userDetails))
        .unwrap()
        .then((res) => {
          toast.success("Signed up Successfully");
          router.push("/user");
        })
        .catch(() => {
          setEnableButton(true);
        //   toast.error(response.payload);
        });
    },
    validationSchema: Yup.object({
      bio: Yup.string()
        .required("Bio is required")
        .min(3, "Bio must be at least 3 characters"),
      email: Yup.string()
        .email("Invalid email format")
        .required("Email is required"),
      password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .max(15, "Password should not exceed 15 characters")
        .matches(
          /^(?=.*[0-9])(?=.*[a-zA-Z])(?=.*[@#$%^&+=!]).*$/,
          "Password must contain a number, a letter, and a special character"
        )
        .required("Password is required"),
      fullName: Yup.string()
        .required("Name is required")
        .min(3, "Name must be at least 3 characters"),
      number: Yup.string()
        .matches(/^\+(?:\d{1,3}|\(\d{1,3}\))\s?\d{1,14}$/, "Enter numbers only")
        .required("Correct phone number is required")
        .min(7, "Phone number must be at least 7 digits"),
    }),
  });
  return (
    <div>
      <div className={styles.firstStep}>
        <div>
          <Input
            type="text"
            placeholder="Full Name"
            name="fullName"
            onBlur={formik.handleBlur}
            border="var(--border-lite-2)"
            borderRadius="35px"
            value={formik.values.fullName}
            onChange={(e) => formik.setFieldValue("fullName", e.target.value)}
          />
        </div>
        {formik.touched.fullName && formik.errors.fullName && (
          <div style={{ color: "red", fontSize: "12px", marginLeft: "15px" }}>
            *{formik.errors.fullName}
          </div>
        )}
        <div>
          <Input
            type="email"
            placeholder="Email Address"
            border="var(--border-lite-2)"
            borderRadius="35px"
            name="email"
            onBlur={formik.handleBlur}
            value={formik.values.email}
            onChange={(e) => formik.setFieldValue("email", e.target.value)}
            required
          />
        </div>
        {formik.touched.email && formik.errors.email && (
          <div style={{ color: "red", fontSize: "12px", marginLeft: "15px" }}>
            *{formik.errors.email}
          </div>
        )}
        <div>
          <Input
            type="password"
            placeholder="Password"
            border="var(--border-lite-2)"
            borderRadius="35px"
            name="password"
            onBlur={formik.handleBlur}
            value={formik.values.password}
            onChange={(e) => formik.setFieldValue("password", e.target.value)}
            required
          />
        </div>
        {formik.touched.password && formik.errors.password && (
          <div style={{ color: "red", fontSize: "12px", marginLeft: "15px" }}>
            *{formik.errors.password}
          </div>
        )}
        <div style={{ zIndex: 3 }}>
          <MuiPhone
            value={formik.values.number}
            onChange={setMuiPhoneNumer}
            onBlur={formik.handleBlur}
          />
        </div>
        {formik.touched.number && formik.errors.number && (
          <div style={{ color: "red", fontSize: "12px", marginLeft: "15px" }}>
            *{formik.errors.number}
          </div>
        )}
        <div>
          <Input
            type="text"
            placeholder="About"
            name="bio"
            onBlur={formik.handleBlur}
            border="var(--border-lite-2)"
            borderRadius="35px"
            value={formik.values.bio}
            onChange={(e) => formik.setFieldValue("bio", e.target.value)}
          />
        </div>
        {formik.touched.bio && formik.errors.bio && (
          <div style={{ color: "red", fontSize: "12px", marginLeft: "15px" }}>
            *{formik.errors.bio}
          </div>
        )}
        {/* <div className={styles.heroInputDropCon}>
          <select
            className={styles.heroInputDrop}
            style={{ borderRadius: "35px", border: "var(--border-lite-2)" }}
            aria-label="Default select example"
            value={country}
            name="jobType"
            onChange={(e) => setCountry(e.target.value)}
          >
            <option disabled selected value="">
              Country Code
            </option>
            {CountryCodeComponent().map((object) => (
              <option key={object.label} value={object.phone}>
                {object.phone}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Input
            type="number"
            placeholder="Phone Number"
            border="var(--border-lite-2)"
            borderRadius="35px"
            name="number"
            onBlur={formik.handleBlur}
            value={formik.values.number}
            onChange={(e) => {
              formik.setFieldValue("number", e.target.value);
            }}
          />
        </div>
        {formik.touched.number && formik.errors.number && (
          <div style={{ color: "red", fontSize: "12px" }}>
            {formik.errors.number}
          </div>
        )} */}
      </div>
      <Button
        text="SIGN UP"
        type="submit"
        color="var(--text-primary-1)"
        backgroundColor="var(--bg-green-1)"
        borderRadius="40px"
        disabled={!enableButton}
        width="100%"
        onClick={formik.handleSubmit}
      />
      <div className={styles.orDiv}>
        <p className={styles.orText}>OR</p>
      </div>
      <div className={styles.signupBox}>
        <p className={styles.alreadyText}>Already a member?</p>
        <p className={styles.signupText} onClick={LoginClickHandler}>
          Login
        </p>
      </div>
    </div>
  );
};

export default FirstStep;
