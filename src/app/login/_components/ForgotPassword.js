'use client';
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import styles from '../Login.module.css';
import Link from 'next/link';
import Image from 'next/image';
import Button from '../../_components/button/Button';
import Input from '../../_components/inputs/Input';
import Mail from '@/app/_assets/svg/mail-icon.svg';
import Lock from '@/app/_assets/svg/lock-icon.svg';
import useInput from '@/app/hooks/use-Input';
import { useDispatch } from 'react-redux';
import { login } from '../../../../lib/redux/slices/authSlice/authThunk';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { forgotPassword } from '../../../../lib/redux/slices/authSlice/authThunk';
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ForgotPassword = ({ onClick }) => {
  const dispatch = useDispatch();
  const handleResetPassword = (data) => {
    dispatch(forgotPassword({ data, toast }))

  }
  const formik = useFormik({
    initialValues: {
      email: '',

    },
    onSubmit: async (data) => handleResetPassword(data),
    validationSchema: Yup.object({
      email: Yup.string().email().required('Email is required'),

    }),
  });

  return (
    <div className={styles.forgotPassDetails}>
      <h2>Account Recovery</h2>
      <p>Please enter your account email address below and click Reset Password button. You will recieve a link on your email to set your new password.</p>

      <div>
        <div className={styles.input}>
          <Image src={Mail} alt='icon' className={styles.fieldsIcon} />
          <Input
            type='email'
            placeholder='Email Address'
            border='none'
            padding='0'
            name='email'
            onChange={(event) =>
              formik.setFieldValue('email', event.target.value)
            }
            onBlur={formik.handleBlur}
            value={formik.values.email}
          />
        </div>
        {formik.touched.email && formik.errors.email && (
          <div className={styles.errorMessage}>{formik.errors.email}</div>
        )}
        <div className={styles.resetbutton}>
          <Button
            text='Reset Password'
            color='var(--text-primary-1)'
            backgroundColor='var(--bg-green-1)'
            fontSize='14px'
            borderRadius='18px'
            width='100%'
            marginTop='10px'
            onClick={formik.handleSubmit}
            
          />

        </div>

      </div>
    </div>
  );
};

export default ForgotPassword;
