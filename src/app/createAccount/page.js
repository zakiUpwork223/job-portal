"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { signup } from "../../../lib/redux/slices/authSlice/authThunk";
import AuthOverview from "../_components/authOverview/AuthOverview";
import styles from "./CreateAccount.module.css";
import FirstStep from "./_components/FirstStep";

const CreateAccount = () => {
  const router = useRouter();

  const [userDetails, setUserDetails] = useState({});

  const [inputs, setInputs] = useState({
    fullName: "",
    email: "",
    number: "",
    password: "",
    jobType: "",
    company: "",
    jobTitle: "",
    bio: "",
  });
  const handleFirstStep = (values) => {
    setInputs({
      ...inputs,
      fullName: values.fullName,
      email: values.email,
      number: values.number,
      password: values.password,
      bio: values.bio,
    });
    const userDetails = {
      fullName: values.fullName,
      email: values.email,
      password: values.password,
      mobilePhone: values.number,
      bio: values.bio,
      role: "USER",
    };
    dispatch(signup(userDetails))
      .unwrap()
      .then((res) => {
        if (res.status === 201) {
          console.log("signed up successfully");
          toast.success("Signed up Successfully");
          router.push("/user");
        }
      })
      .catch(() => {
        toast.error("Failed to sign up");
        console.log("Failed to sign up ");
      });
  };

  const handleSecondStep = (values) => {
    setInputs({
      ...inputs,
      jobType: values.jobType,
      company: values.company,
      jobTitle: values.jobTitle,
    });
    const userDetails = {
      fullName: inputs.fullName,
      email: inputs.email,
      password: inputs.password,
      mobilePhone: inputs.number,
      bio: inputs.bio,
      role: "USER",
    };
    console.log(userDetails, "userDetails");

    if (values.jobTitle) {
      userDetails.work_experience = [
        {
          jobTitle: values.jobTitle,
          companyName: values.company,
          jobType: values.jobType,
          startTime: "01/01/2021",
          endTime: "01/01/2023",
        },
      ];
    }

    setUserDetails(userDetails);
  };

  const signupStatus = useSelector((state) => state.auth?.signupStatus);
  const dispatch = useDispatch();

  return (
    <div className={styles.layout}>
      <AuthOverview title="Sign Up" showSignupImage={true} />
      <div className={styles.contentContainer}>
        <div className={styles.subContainer}>
          {/* <div className={styles.profileWraper}>
            <Image src={dumy_profile} alt="" className={styles.profile1} />
          </div> */}
          <div>
            <h2 className={styles.head}>Hello!</h2>
            <p className={styles.para}>Sign Up to Get Started</p>
            <FirstStep
              handleInputs={(values) => {
                handleFirstStep(values);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAccount;
