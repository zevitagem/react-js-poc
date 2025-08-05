import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure, selectUserLoading, selectUserError } from '../../store/slices/userSlice';
import Input from '../Input';
import Button from '../Button';
import './FormStyles.css';

// Validation schema using Yup
const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

const LoginForm = ({ onSuccess }) => {
  const dispatch = useDispatch();
  const loading = useSelector(selectUserLoading);
  const error = useSelector(selectUserError);

  const handleSubmit = async (values, { setSubmitting }) => {
    dispatch(loginStart());
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data
      const userData = {
        id: 1,
        email: values.email,
        name: values.email.split('@')[0],
        avatar: `https://ui-avatars.com/api/?name=${values.email}&background=3498db&color=fff`
      };
      
      dispatch(loginSuccess(userData));
      if (onSuccess) onSuccess();
      
    } catch (err) {
      dispatch(loginFailure('Invalid credentials'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      {error && <div className="error-alert">{error}</div>}
      
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={LoginSchema}
        onSubmit={handleSubmit}
      >
        {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (
          <Form className="form">
            <Field name="email">
              {() => (
                <Input
                  type="email"
                  name="email"
                  label="Email"
                  placeholder="Enter your email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.email && errors.email}
                  required
                />
              )}
            </Field>

            <Field name="password">
              {() => (
                <Input
                  type="password"
                  name="password"
                  label="Password"
                  placeholder="Enter your password"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.password && errors.password}
                  required
                />
              )}
            </Field>

            <Button
              type="submit"
              variant="primary"
              size="large"
              loading={loading || isSubmitting}
              disabled={loading || isSubmitting}
              className="submit-button"
            >
              {loading || isSubmitting ? 'Logging in...' : 'Login'}
            </Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default LoginForm; 