import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    schoolName: '',
    schoolerFirstName: '',
    schoolerLastName: '',
    parentFirstName: '',
    parentLastName: '',
    parentPhone: '',
    parentEmail: '',
    preferredSport: '',
    captchaVerified: false
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCaptchaChange = (e) => {
    setFormData(prev => ({
      ...prev,
      captchaVerified: e.target.checked
    }));
  };

  const handleSubmit = () => {
    if (!formData.captchaVerified) {
      alert('Please verify that you are not a robot');
      return;
    }

    const requiredFields = [
      'schoolName', 'schoolerFirstName', 'schoolerLastName',
      'parentFirstName', 'parentLastName', 'parentPhone',
      'parentEmail', 'preferredSport'
    ];

    const missingFields = requiredFields.filter(field => !formData[field]);

    if (missingFields.length > 0) {
      alert('Please fill in all required fields');
      return;
    }

    console.log('Form submitted:', formData);
    alert('Registration submitted successfully!');
  };

  return (
    <>
      <style>{`
        /* Reset and Base Styles */
        body {
          width: 100%;
          min-height: 100vh;
          margin: 0;
          padding: 0;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        /* Form Container */
        .form-container {
          min-height: 100vh;
          background: linear-gradient(to bottom, #e9d5ff, #ddd6fe, #c4b5fd, #a78bfa, #8b5cf6, #7c3aed, #6d28d9);
          padding: 40px 20px;
        }

        /* Form Wrapper */
        .form-wrapper {
          max-width: 740px;
          margin: 0 auto;
          background-color: rgba(255, 255, 255, 0.95);
          border-radius: 12px;
          padding: 40px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
        }

        /* Form Title */
        .form-title {
          font-size: 32px;
          font-weight: 400;
          color: #6b7280;
          margin-bottom: 30px;
          margin-top: 0;
        }

        /* Form Content */
        .form-content {
          width: 100%;
        }

        /* Form Group */
        .form-group {
          margin-bottom: 24px;
        }

        .verification-group {
          margin-bottom: 32px;
        }

        /* Form Label */
        .form-label {
          display: block;
          font-size: 14px;
          color: #7c3aed;
          margin-bottom: 8px;
          font-weight: 500;
        }

        .verification-label {
          text-align: center;
          margin-bottom: 12px;
        }

        /* Required Asterisk */
        .required {
          color: #dc2626;
        }

        /* Form Input */
        .form-input {
          width: 100%;
          padding: 12px 16px;
          font-size: 16px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          outline: none;
          box-sizing: border-box;
          background-color: #fffbeb;
        }

        .form-input:focus {
          border-color: #7c3aed;
        }

        /* Name Grid */
        .name-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .name-grid .form-input {
          width: 100%;
        }

        /* Captcha Box */
        .captcha-box {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          background-color: #f3f4f6;
          border-radius: 6px;
          border: 1px solid #d1d5db;
        }

        .captcha-label {
          display: flex;
          align-items: center;
          cursor: pointer;
          gap: 12px;
          color: #374151;
          font-size: 14px;
        }

        .captcha-checkbox {
          width: 24px;
          height: 24px;
          cursor: pointer;
        }

        .captcha-text {
          font-size: 12px;
          color: #6b7280;
          margin-left: 8px;
        }

        /* Submit Container */
        .submit-container {
          text-align: center;
        }

        /* Submit Button */
        .submit-button {
          background-color: #2563eb;
          color: white;
          padding: 14px 48px;
          font-size: 16px;
          font-weight: 600;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: background-color 0.2s ease;
        }

        .submit-button:hover {
          background-color: #1d4ed8;
        }

        .submit-button:active {
          background-color: #1e40af;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .form-wrapper {
            padding: 24px;
          }

          .form-title {
            font-size: 24px;
          }

          .name-grid {
            grid-template-columns: 1fr;
          }
        }
        
        .nav-links {
            display: flex;
            gap: 15px;
            margin-bottom: 20px;
            padding: 10px;
            background: #f0f0f0;
            border-radius: 8px;
        }
        
        .nav-links a {
            text-decoration: none;
            color: #333;
            font-weight: bold;
        }
      `}</style>

      <div className="form-container">
        <div className="form-wrapper">
          <h1 className="form-title">School Championship Registration Form</h1>

          <div className="nav-links">
            <Link to="webdev">Web Development</Link>
            <Link to="appdev">App Development</Link>
          </div>
          <Outlet />

          <div className="form-content">
            {/* School Name */}
            <div className="form-group">
              <label className="form-label">
                School name:<span className="required">*</span>
              </label>
              <input
                type="text"
                name="schoolName"
                value={formData.schoolName}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>

            {/* Schooler Name */}
            <div className="form-group">
              <label className="form-label">
                Schooler name:<span className="required">*</span>
              </label>
              <div className="name-grid">
                <input
                  type="text"
                  name="schoolerFirstName"
                  placeholder="First"
                  value={formData.schoolerFirstName}
                  onChange={handleInputChange}
                  className="form-input"
                />
                <input
                  type="text"
                  name="schoolerLastName"
                  placeholder="Last"
                  value={formData.schoolerLastName}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
            </div>

            {/* Parent Name */}
            <div className="form-group">
              <label className="form-label">
                Parent name:<span className="required">*</span>
              </label>
              <div className="name-grid">
                <input
                  type="text"
                  name="parentFirstName"
                  placeholder="First"
                  value={formData.parentFirstName}
                  onChange={handleInputChange}
                  className="form-input"
                />
                <input
                  type="text"
                  name="parentLastName"
                  placeholder="Last"
                  value={formData.parentLastName}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
            </div>

            {/* Parent Phone */}
            <div className="form-group">
              <label className="form-label">
                Parent phone:<span className="required">*</span>
              </label>
              <input
                type="tel"
                name="parentPhone"
                placeholder="### ### ####"
                value={formData.parentPhone}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>

            {/* Parent Email */}
            <div className="form-group">
              <label className="form-label">
                Parent email:<span className="required">*</span>
              </label>
              <input
                type="email"
                name="parentEmail"
                value={formData.parentEmail}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>

            {/* Preferred Sport */}
            <div className="form-group">
              <label className="form-label">
                Preferred sport:<span className="required">*</span>
              </label>
              <input
                type="text"
                name="preferredSport"
                value={formData.preferredSport}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>

            {/* Verification */}
            <div className="form-group verification-group">
              <label className="form-label verification-label">
                Verification<span className="required">*</span>
              </label>
              <div className="captcha-box">
                <label className="captcha-label">
                  <input
                    type="checkbox"
                    checked={formData.captchaVerified}
                    onChange={handleCaptchaChange}
                    className="captcha-checkbox"
                  />
                  I'm not a robot
                  <span className="captcha-text">reCAPTCHA</span>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="submit-container">
              <button onClick={handleSubmit} className="submit-button">
                ▶ Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegisterForm;