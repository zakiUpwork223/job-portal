"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { authWithLinkedIn } from "../../../../lib/redux/slices/authSlice/authThunk";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from "react-redux";
import { Box, Container, CircularProgress } from "@mui/material";
import Image from "next/image";
import error from "../../../../public/error.png";

const Oauth = () => {
  const params = useSearchParams();
  const queryCode = params.get("code");
  // console.log("Code is ", queryCode);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();
  if (!localStorage.getItem("firstAuthCall")) {
    localStorage.setItem("firstAuthCall", "sadsad");
    // console.log("Inside if");
    const fetchData = async () => {
      try {
        if (queryCode) {
          const resp = await dispatch(authWithLinkedIn(queryCode));
          const access_token = resp?.payload?.access_token;
          if (access_token) {
            // console.log("Inside access token");
            setLoading(false);
            localStorage.setItem("token", access_token);
            router.push("/dashboard");
            toast.success("Login with LinkedIn Successful");
          } else {
            toast.error("Login with LinkedIn Failed");
          }
        }
      } catch (error) {
        console.log("Fetch error:", error);
        localStorage.clear();
        setLoading(false);
        setFailed(true);
      }
    };
    fetchData();
  }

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
            <Image src={error} alt="Failed to load Data" />
          </Box>
        </>
      ) : (
        <>
          <Box>
            <p>Logged In with LinkedIn</p>
          </Box>
        </>
      )}
    </>
  );
};

export default Oauth;
