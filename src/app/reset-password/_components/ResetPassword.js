"use client";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { useFormik } from "formik";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import * as Yup from "yup";

import styles from "../ResetPassword.module.css";

import Lock from "@/app/_assets/svg/lock-icon.svg";
import {
  resetPassword,
  verifyUser,
} from "lib/redux/slices/authSlice/authThunk";
import Button from "../../_components/button/Button";
import Input from "../../_components/inputs/Input";

const ResetPassword = () => {
  const dispatch = useDispatch();
  const params = useSearchParams();

  const id = params.get("id");
  const token = params.get("token");
  const router = useRouter();

  useEffect(() => {
    dispatch(verifyUser({ id, token }));
  }, []);

  const isUserVerified = useSelector((state) => state.auth?.isUserVerified);
  const isPasswordUpdated = useSelector(
    (state) => state.auth?.isPasswordUpdated
  );

  const handleResetPassword = (data) => {
    const payload = {
      password: data.password,
      token: localStorage.getItem("token"),
      toast: toast,
      navigateToLogin: navigateToLogin,
    };
    dispatch(resetPassword(payload));
  };
  const navigateToLogin = () => {
    router.push("/login");
  };
  console.log(isUserVerified, "isUserVerified");

  const formik = useFormik({
    initialValues: {
      password: "",
    },
    onSubmit: async (data) => handleResetPassword(data),
    validationSchema: Yup.object({
      password: Yup.string()
        .min(8, "Password must be atleast 8 digits")
        .max(15, "Password should not exceed 15 digits")
        .required("Password is required"),
    }),
  });

  return (
    <div className={styles.loginDetails}>
      {isUserVerified ? (
        <>
          {" "}
          <h2>User Verified</h2> <p>Enter new password.</p>
          <div>
            <div className={styles.input}>
              <Image src={Lock} alt="icon" className={styles.fieldsIcon} />
              <Input
                type="password"
                placeholder="New Password"
                border="none"
                padding="0"
                name="password"
                onChange={(event) =>
                  formik.setFieldValue("password", event.target.value)
                }
                onBlur={formik.handleBlur}
                value={formik.values.password}
              />
            </div>
            {formik.touched.password && formik.errors.password && (
              <div className={styles.errorMessage}>
                {formik.errors.password}
              </div>
            )}

            <Button
              text="Update Password"
              color="var(--text-primary-1)"
              backgroundColor="var(--bg-green-1)"
              fontSize="18px"
              borderRadius="40px"
              width="100%"
              onClick={formik.handleSubmit}
            />
          </div>
        </>
      ) : (
        <>
          <h2>User Not Verified</h2>
          <p className={styles.link} onClick={navigateToLogin}>
            Go back to Login.
          </p>
        </>
      )}
    </div>
  );
};

export default ResetPassword;
