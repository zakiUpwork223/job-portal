"use client";
import { Box, Container } from "@mui/system";
import { isEmpty } from "lodash";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { updateProfileData } from "../../../lib/redux/slices/userSlice/userSlice";
import {
  getMyProfile,
  updateUserProfile,
} from "../../../lib/redux/slices/userSlice/userThunk";
import CustomizationDialog from "../_components/CustomizationDialog";
import AboutMe from "./_components/AboutMe";
import AddEducation from "./_components/AddEducation";
import AddWork from "./_components/AddWork";
import EditProfileForm from "./_components/EditProfileForm";
import Education from "./_components/Education";
import Experience from "./_components/Experience";
import Head from "./_components/Head";
// import PortfolioCard from "./_components/PortfolioCard";
import ProfileCard from "./_components/ProfileCard";
import { withAuth } from "../../../lib/redux/withAuth";
import { CircularProgress } from "@mui/material";
import Image from "next/image";
import error from "../../../public/error.png";
import AddResume from "./_components/AddResume";
import AddressFile from "./_components/AddressFile";

const User = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [addWorkModal, setAddWorkModal] = useState(false);
  const [addEducationModal, setAddEducationModal] = useState(false);
  const [getData, setGetData] = useState(false);
  const [saveChanges, setSaveChanges] = useState(false);
  const [generalData, setGeneralData] = useState({
    availability: false,
    fullName: "",
    mobilePhone: "",
    whatsapp: "",
    password: "",
    confirmPassword: "",
    address: {
      country: "",
      city: "",
      houseNo: "",
    },
  });
  const [education, setEducation] = useState(null);
  const [workData, setWorkData] = useState([]);
  const [profile, setProfile] = useState({});
  const [personalInfo, setPersonalInfo] = useState({});
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const removeKeys = (payload) => {
    const finalPayload = {};

    for (const key in payload) {
      if (payload[key] !== null && payload[key] !== "") {
        finalPayload[key] = payload[key];
      }
    }

    return finalPayload;
  };

  useEffect(() => {
    if (saveChanges === true) {
      const { confirmPassword, address, ...rest } = generalData;
      if (generalData.password.length === 0) {
        delete rest["password"];
      }

      let payload = {
        address:
          isEmpty(address.city) ||
          isEmpty(address.country) ||
          isEmpty(address.houseNo)
            ? null
            : address,
        ...rest,
      };
      const finalPayload = removeKeys(payload);

      dispatch(updateUserProfile(finalPayload))
        .unwrap()
        .then(() => {
          router.push("/dashboard");
          toast.success("Changes saved successfully");
        })
        .catch(() => {
          toast.error("Failed to save changes");
        });
    }
  }, [saveChanges]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await dispatch(getMyProfile());
        if (response.payload) {
          setLoading(false);
        } else {
          setFailed(true);
          setLoading(false);
        }
        const fullName = response?.payload?.firstName || "";
        const middleName = response?.payload?.middleName || "";
        const lastName = response?.payload?.lastName || "";
        const phone =
          response?.payload?.mobilePhone === "null"
            ? ""
            : response?.payload?.mobilePhone;
        const newProfile = {
          id: response?.payload?.id,
          name: `${fullName}${fullName && middleName ? " " : ""}${middleName}${
            (fullName || middleName) && lastName ? " " : ""
          }${lastName}`,
          designation: response?.payload?.profile?.headTitle,
          phone: phone,
          email: response?.payload?.email,
          avatar: response?.payload?.profile?.avatar,
          cover: response?.payload?.profile?.cover,
        };

        const newPersonalInfo = {
          fullName: `${fullName}${
            fullName && middleName ? " " : ""
          }${middleName}${
            (fullName || middleName) && lastName ? " " : ""
          }${lastName}`,
          phone: phone,
          whatsapp: response.payload?.whatsapp,
          email: response.payload?.email,
          bio: response.payload?.profile?.bio,
          headTitle: response?.payload?.profile?.headTitle,
          availability: response?.payload?.profile?.availability,
        };
        if (response.payload.profile.address !== null) {
          newPersonalInfo.address = response.payload.profile.address.houseNo;
          newPersonalInfo.city = response.payload.profile.address.city;
          newPersonalInfo.country = response.payload.profile.address.country;
        }
        setPersonalInfo(newPersonalInfo);
        setProfile(newProfile);
        setWorkData(response.payload?.profile?.work_experience);
        setEducation(response.payload?.profile?.education);
        dispatch(updateProfileData(newProfile));
      } catch (error) {}
    };
    fetchData();
  }, [getData]);
  return (
    <>
      {loading ? (
        <Container
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
          }}
        >
          <CircularProgress />
        </Container>
      ) : failed ? (
        <>
          <Box sx={{ textAlign: "center" }}>
            <Image src={error} alt="Failed to Load Data" />
          </Box>
        </>
      ) : (
        <Box spacing={1.5} sx={{ marginTop: "80px" }}>
          <Box
            sx={{
              width: "90%",
              margin: "auto",
            }}
          >
            <Box
              sx={{ gap: "39px", display: "flex", justifyContent: "center" }}
            >
              <Box>
                <ProfileCard
                  profile={profile}
                  uploaded={() => setGetData(!getData)}
                />
                {/* <PortfolioCard /> */}
              </Box>
              <Box
                sx={{
                  backgroundColor: "white",
                  borderRadius: "21px",

                  maxWidth: "1100px",
                  minWidth: "800px",
                }}
              >
                <Head
                  availabilityValue={personalInfo?.availability}
                  toggle={(check) => {
                    setGeneralData((prevData) => {
                      return {
                        ...prevData,
                        availability: check,
                      };
                    });
                  }}
                  onSave={() => {
                    if (
                      (generalData.confirmPassword === generalData.password &&
                        generalData.confirmPassword.length > 7 &&
                        /\d/.test(generalData.confirmPassword) &&
                        /[a-zA-Z]/.test(generalData.confirmPassword) &&
                        /[!@#$%^&+=]/.test(generalData.confirmPassword)) ||
                      (!generalData.password && !generalData.confirmPassword)
                    ) {
                      console.log("ffff3");
                      setSaveChanges(!saveChanges);
                    } else {
                      toast.error("Enter correct password fields");
                    }
                  }}
                />
                <EditProfileForm
                  personalInfo={personalInfo}
                  onChange={(data) => {
                    setGeneralData((prevData) => {
                      return {
                        ...prevData,
                        fullName: data.fullName,
                        mobilePhone: data.phone,
                        whatsapp: data.whatsapp,
                        password: data.password,
                        confirmPassword: data.confirmPassword,
                      };
                    });
                  }}
                />
                <Box sx={{ margin: "22px" }}>
                  <AddressFile
                    personalInfo={personalInfo}
                    onChange={(data) => {
                      setGeneralData((prevData) => {
                        return {
                          ...prevData,
                          address: {
                            country: data.country,
                            city: data.city,
                            houseNo: data.address,
                          },
                        };
                      });
                    }}
                  />{" "}
                </Box>
                <Box sx={{ marginY: "70px", paddingX: "30px" }}>
                  <AboutMe
                    about={personalInfo}
                    onClick={(about) => {
                      setGeneralData((prev) => {
                        return {
                          ...prev,
                          ...(about?.hasOwnProperty("bio") && {
                            bio: about.bio,
                          }),
                          ...(about?.hasOwnProperty("headTitle") && {
                            headTitle: about.headTitle,
                          }),
                        };
                      });
                    }}
                  />
                  <Box sx={{ mt: "37px" }}>
                    <Experience
                      experienceClick={() => setAddWorkModal(true)}
                      experience={workData}
                      getData={() => setGetData(!getData)}
                    />
                  </Box>
                  <Box sx={{ mt: "37px" }}>
                    <Education
                      experienceClick={() => setAddEducationModal(true)}
                      education={education}
                      getData={() => setGetData(!getData)}
                    />
                    {/* <Education
                        experienceClick={() => setAddEducationModal(true)}
                      /> */}
                  </Box>
                  <AddResume />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      )}
      <CustomizationDialog
        isOpen={addWorkModal}
        title="Add Work Experience"
        onRequestClose={() => setAddWorkModal(false)}
      >
        <AddWork
          workAdded={() => {
            setGetData(!getData);
            setAddWorkModal(false);
          }}
          data={workData}
        />
      </CustomizationDialog>

      <CustomizationDialog
        isOpen={addEducationModal}
        title="Add Education"
        onRequestClose={() => setAddEducationModal(false)}
      >
        <AddEducation
          educationAdded={() => {
            setGetData(!getData);
            setAddEducationModal(false);
          }}
          data={education}
        />
      </CustomizationDialog>
    </>
  );
};

export default withAuth(User);
