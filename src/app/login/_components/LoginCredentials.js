// "use client";
import Lock from "@/app/_assets/svg/lock-icon.svg";
import Mail from "@/app/_assets/svg/mail-icon.svg";
import { useFormik } from "formik";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import * as Yup from "yup";
import { login } from "../../../../lib/redux/slices/authSlice/authThunk";
import loadingSvg from "../../_assets/svg/loading.svg";
import Button from "../../_components/button/Button";
import Input from "../../_components/inputs/Input";
import styles from "../Login.module.css";
import { LINKEDIN_URL } from "../../../../helpers/auth";
// import { useSession, signIn, signOut } from "next-auth/react";
// import { LoginSocialLinkedin } from "reactjs-social-login";

const LoginCredentials = ({ onClick }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  // const { data } = useSession();
  // if (data) {
  //   const { accessToken } = data;
  //   console.log("access token is ", accessToken);
  // }
  const isLoading = useSelector((state) => state.auth.loading);

  const handleLogin = async (data) => {
    await dispatch(login(data));
    let token = localStorage.getItem("token");
    if (token !== null) {
      router.push("/dashboard");
      toast.success("Login Successful");
      return;
    }
  };

  const SignupClickHandler = () => {
    router.push("/createAccount");
  };

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    onSubmit: async (data) => {
      handleLogin(data);
    },
    validationSchema: Yup.object({
      email: Yup.string().email().required("Email is required"),
      password: Yup.string().required("Password is required"),
    }),
  });

  return (
    <div className={styles.loginDetails}>
      <h2>Hello Again!</h2>
      <p>Welcome Back</p>

      <div>
        <div className={styles.input}>
          <Image src={Mail} alt="icon" className={styles.fieldsIcon} />
          <Input
            type="email"
            placeholder="Email Address"
            border="none"
            padding="0"
            name="email"
            onChange={(event) =>
              formik.setFieldValue("email", event.target.value)
            }
            onBlur={formik.handleBlur}
            value={formik.values.email}
          />
        </div>
        {formik.touched.email && formik.errors.email && (
          <div style={{ color: "red", fontSize: "12px", marginLeft: "15px" }}>
            *{formik.errors.email}
          </div>
        )}
        <div className={styles.input}>
          <Image src={Lock} alt="icon" className={styles.fieldsIcon} />
          <Input
            type="password"
            placeholder="Password"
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
          <div style={{ color: "red", fontSize: "12px", marginLeft: "15px" }}>
            *{formik.errors.password}
          </div>
        )}

        <p className={styles.link} onClick={onClick}>
          Forgot Password?
        </p>
        <Button
          text={
            isLoading ? (
              <Image
                src={loadingSvg}
                alt="Loading ..."
                style={{ height: "35px" }}
              />
            ) : (
              "Login"
            )
          }
          color="var(--text-primary-1)"
          backgroundColor="var(--bg-green-1)"
          fontSize="18px"
          borderRadius="40px"
          width="100%"
          type="submit"
          onClick={formik.handleSubmit}
          disabled={isLoading}
        />
        {/* <LoginSocialLinkedin
          client_id={"778wm30a2qcj2l"}
          client_secret={"FvVWr3T3IE9R7bDz"}
          scope={"profile"}
          redirect_uri={"https://job-portal-seven-sage.vercel.app/api/oauth"}
          onResolve={async ({ provider, data }) => {
            console.log("Inside on resolve");
            console.log("Provider is", provider);
            console.log("Data is", data);
          }}
          onReject={(err) => {
            console.log("Inside on reject");
            console.log("Error is ", err);
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Image
              style={{ marginTop: "30px", cursor: "pointer" }}
              width={200}
              height={50}
              alt="linkedInLogo"
              src={
                "https://taggbox.com/blog/wp-content/uploads/2018/09/Signin-with-LinkedIn.png"
              }
            />
          </div>
        </LoginSocialLinkedin> */}

        <a href={LINKEDIN_URL}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Image
              style={{ marginTop: "30px", cursor: "pointer" }}
              width={230}
              height={50}
              src={
                "https://taggbox.com/blog/wp-content/uploads/2018/09/Signin-with-LinkedIn.png"
              }
              alt={"LinkedIn auth"}
            />
          </div>
        </a>
        <div style={{ marginTop: "20px" }} className={styles.orDiv}>
          <p className={styles.orText}>OR</p>
        </div>
        <div className={styles.signupBox}>
          <p className={styles.alreadyText}>New on Job-portal?</p>
          <p className={styles.signupText} onClick={SignupClickHandler}>
            Sign-up
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginCredentials;
