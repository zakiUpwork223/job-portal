import React, { useState } from 'react';
import Switch from 'react-switch';
import Image from 'next/image';
import styles from '../CreateAccount.module.css';
import Input from '@/app/_components/inputs/Input';
import Button from '@/app/_components/button/Button';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const SecondStep = ({ handleInputs }) => {
  const [checked, setChecked] = useState(false);
  const handleChange = () => {
    setChecked(!checked);
    formik.setValues({ company: '', jobTitle: '', jobType: '' });
  };

  const formik = useFormik({
    initialValues: {
      company: '',
      jobTitle: '',
      jobType: '',
    },
    onSubmit: async (data) => {
      handleInputs(data);
    },
    validationSchema: () => {
      if (checked) {
        return Yup.object({
          jobType: Yup.string().required('Job type is required'),
          jobTitle: Yup.string().required('Job title is required'),
          company: Yup.string().required('Company name is required'),
        });
      } else {
        return Yup.object({});
      }
    },
  });

  return (
    <div>
      <div className={styles.firstStep}>
        <div className={styles.wrapBtn}>
          <div>
            {' '}
            <p>Currently working?</p>
            <Switch
              onChange={handleChange}
              checked={checked}
              offColor='#d1d5db'
              onColor='#7fb89b'
              uncheckedIcon={false}
              checkedIcon={false}
              height={20}
              width={50}
              onHandleColor='#016c36'
              offHandleColor='#adb2ba'
            />
          </div>
        </div>
        <div className={styles.wrapBtn}>
          <Input
            type='text'
            placeholder='Company Name'
            border='var(--border-lite-2)'
            borderRadius='35px'
            name='company'
            value={checked ? formik.values.company : ''}
            onChange={(e) => formik.setFieldValue('company', e.target.value)}
            disabled={!checked}
          />
        </div>
        {formik.touched.company && formik.errors.company && (
          <div className={styles.errorMessage}>{formik.errors.company}</div>
        )}
        <div className={styles.wrapBtn}>
          <Input
            type='text'
            placeholder='Job Title'
            border='var(--border-lite-2)'
            borderRadius='35px'
            name='jobTitle'
            value={checked ? formik.values.jobTitle : ''}
            onChange={(e) => formik.setFieldValue('jobTitle', e.target.value)}
            disabled={!checked}
          />
        </div>
        {formik.touched.jobTitle && formik.errors.jobTitle && (
          <div className={styles.errorMessage}>{formik.errors.jobTitle}</div>
        )}
        <div className={styles.heroInputDropCon}>
          <select
            className={styles.heroInputDrop}
            aria-label='Default select example'
            value={checked ? formik.values.jobType : ''}
            name='jobType'
            onChange={(e) => formik.setFieldValue('jobType', e.target.value)}
            disabled={!checked}
          >
            <option disabled selected value=''>
              Job Type
            </option>
            <option value='FULLTIME'>Full-time</option>
          </select>
        </div>
        {formik.touched.jobType && formik.errors.jobType && (
          <div className={styles.errorMessage}>{formik.errors.jobType}</div>
        )}
      </div>
      <Button
        text='Signup'
        color='var(--text-primary-1)'
        backgroundColor='var(--bg-green-1)'
        borderRadius='40px'
        width='100%'
        onClick={formik.handleSubmit}
      />
    </div>
  );
};

export default SecondStep;
