import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import Input from '../Input';
import Button from '../Button';
import './FormStyles.css';

// Validation schema
const ContactSchema = Yup.object().shape({
  firstName: Yup.string()
    .min(2, 'Too short!')
    .max(50, 'Too long!')
    .required('First name is required'),
  lastName: Yup.string()
    .min(2, 'Too short!')
    .max(50, 'Too long!')
    .required('Last name is required'),
  email: Yup.string()
    .email('Invalid email')
    .required('Email is required'),
  phone: Yup.string()
    .matches(/^[\+]?[1-9][\d]{0,15}$/, 'Invalid phone number')
    .required('Phone is required'),
  subject: Yup.string()
    .min(5, 'Subject too short')
    .required('Subject is required'),
  message: Yup.string()
    .min(10, 'Message should be at least 10 characters')
    .required('Message is required'),
  newsletter: Yup.boolean(),
  category: Yup.string().required('Please select a category'),
});

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Form submitted:', values);
      setSubmitted(true);
      resetForm();
      
      // Reset success message after 3 seconds
      setTimeout(() => setSubmitted(false), 3000);
      
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Contact Us</h2>
      
      {submitted && (
        <div className="success-alert">
          Thank you! Your message has been sent successfully.
        </div>
      )}
      
      <Formik
        initialValues={{
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          newsletter: false,
          category: '',
        }}
        validationSchema={ContactSchema}
        onSubmit={handleSubmit}
      >
        {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (
          <Form className="form">
            <div className="form-row">
              <Input
                name="firstName"
                label="First Name"
                placeholder="John"
                value={values.firstName}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.firstName && errors.firstName}
                required
              />
              
              <Input
                name="lastName"
                label="Last Name"
                placeholder="Doe"
                value={values.lastName}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.lastName && errors.lastName}
                required
              />
            </div>

            <div className="form-row">
              <Input
                type="email"
                name="email"
                label="Email"
                placeholder="john@example.com"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email && errors.email}
                required
              />
              
              <Input
                type="tel"
                name="phone"
                label="Phone"
                placeholder="+1234567890"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.phone && errors.phone}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="category" className="input-label">
                Category <span className="required">*</span>
              </label>
              <Field
                as="select"
                name="category"
                className={`input-field ${touched.category && errors.category ? 'input-error' : ''}`}
              >
                <option value="">Select a category</option>
                <option value="general">General Inquiry</option>
                <option value="support">Technical Support</option>
                <option value="sales">Sales</option>
                <option value="feedback">Feedback</option>
              </Field>
              {touched.category && errors.category && (
                <span className="error-message">{errors.category}</span>
              )}
            </div>

            <Input
              name="subject"
              label="Subject"
              placeholder="What is this about?"
              value={values.subject}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.subject && errors.subject}
              required
            />

            <div className="form-field">
              <label htmlFor="message" className="input-label">
                Message <span className="required">*</span>
              </label>
              <Field
                as="textarea"
                name="message"
                placeholder="Please describe your inquiry..."
                rows="5"
                className={`input-field ${touched.message && errors.message ? 'input-error' : ''}`}
              />
              {touched.message && errors.message && (
                <span className="error-message">{errors.message}</span>
              )}
            </div>

            <div className="checkbox-field">
              <Field
                type="checkbox"
                name="newsletter"
                id="newsletter"
              />
              <label htmlFor="newsletter" className="checkbox-label">
                Subscribe to our newsletter for updates
              </label>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="large"
              loading={isSubmitting}
              disabled={isSubmitting}
              className="submit-button"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ContactForm; 