import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, School, User, Mail, Phone, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sendRegistrationEmail } from '../services/emailService';

const DESIGNATIONS = [
  'Principal', 'Sports Coordinator', 'Physical Education Head', 'School Administrator', 'Other'
];

const SCHOOL_TYPES = [
  { value: 'Cbse', label: 'CBSE' },
  { value: 'Iscse', label: 'ICSE' },
  { value: 'International', label: 'International' },
  { value: 'States', label: 'State Board' },
  { value: 'Other', label: 'Other' }
];

const SUPPORT_OPTIONS = [
  'Athlete Development Programs', 'Sports Coaching', 'Nutrition Guidance', 'Performance Tracking',
  'Mental Conditioning', 'Sports Assessments', 'Talent Identification', 'Complete Sports Ecosystem'
];

export default function SchoolForm({ onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    schoolName: '',
    schoolType: '',
    contactName: '',
    designation: '',
    email: '',
    phone: '',
    address: '',
    cityState: '',
    numStudents: '',
    offersSports: '',
    hasInfrastructure: '',
    facilities: '',
    supportLookingFor: [],
    additionalNotes: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleCheckboxChange = (support) => {
    setFormData(prev => {
      const updatedSupport = prev.supportLookingFor.includes(support)
        ? prev.supportLookingFor.filter(s => s !== support)
        : [...prev.supportLookingFor, support];

      if (errors.supportLookingFor) {
        setErrors(err => ({ ...err, supportLookingFor: '' }));
      }

      return { ...prev, supportLookingFor: updatedSupport };
    });
  };

  const validateStep = (stepNum) => {
    const newErrors = { ...errors };

    if (stepNum === 1) {
      delete newErrors.schoolName;
      delete newErrors.schoolType;
      delete newErrors.contactName;
      delete newErrors.designation;
      delete newErrors.email;
      delete newErrors.phone;

      if (!formData.schoolName.trim()) newErrors.schoolName = 'School name is required';
      if (!formData.schoolType) newErrors.schoolType = 'School type is required';
      if (!formData.contactName.trim()) newErrors.contactName = 'Contact person name is required';
      if (!formData.designation) newErrors.designation = 'Designation is required';

      if (!formData.email.trim()) {
        newErrors.email = 'Email address is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }

      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      } else if (!/^\d{10}$/.test(formData.phone.replace(/[-+()\s]/g, ''))) {
        newErrors.phone = 'Please enter a valid 10-digit phone number';
      }

    } else if (stepNum === 2) {
      delete newErrors.address;
      delete newErrors.cityState;
      delete newErrors.numStudents;
      delete newErrors.offersSports;
      delete newErrors.hasInfrastructure;
      delete newErrors.facilities;

      if (!formData.address.trim()) newErrors.address = 'School address is required';
      if (!formData.cityState.trim()) newErrors.cityState = 'City & State is required';
      if (!formData.numStudents.trim()) newErrors.numStudents = 'Number of students is required';
      if (!formData.offersSports) newErrors.offersSports = 'Please select if school offers sports programs';
      if (!formData.hasInfrastructure) newErrors.hasInfrastructure = 'Please select if school has infrastructure';

      if (formData.hasInfrastructure === 'Yes' && !formData.facilities.trim()) {
        newErrors.facilities = 'Please specify available facilities';
      }

    } else if (stepNum === 3) {
      delete newErrors.supportLookingFor;

      if (formData.supportLookingFor.length === 0) {
        newErrors.supportLookingFor = 'Select at least one support requirement';
      }
    }

    setErrors(newErrors);

    if (stepNum === 1) {
      return !newErrors.schoolName && !newErrors.schoolType && !newErrors.contactName && !newErrors.designation && !newErrors.email && !newErrors.phone;
    }
    if (stepNum === 2) {
      return !newErrors.address && !newErrors.cityState && !newErrors.numStudents && !newErrors.offersSports && !newErrors.hasInfrastructure && !newErrors.facilities;
    }
    if (stepNum === 3) {
      return !newErrors.supportLookingFor;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (validateStep(3)) {
      setIsSubmitting(true);
      try {
        await sendRegistrationEmail({
          registrationType: 'School',
          subject: 'New School Registration – UNDONG',
          applicantName: formData.contactName,
          applicantEmail: formData.email,
          fields: [
            { label: 'School Name', value: formData.schoolName },
            { label: 'School Type', value: formData.schoolType },
            { label: 'Contact Person', value: formData.contactName },
            { label: 'Designation', value: formData.designation },
            { label: 'Email', value: formData.email },
            { label: 'Phone Number', value: formData.phone },
            { label: 'Address', value: formData.address },
            { label: 'City & State', value: formData.cityState },
            { label: 'Number of Students', value: formData.numStudents },
            { label: 'Offers Sports Programs', value: formData.offersSports },
            { label: 'Existing Sports Infrastructure', value: formData.hasInfrastructure },
            { label: 'Available Facilities', value: formData.facilities },
            { label: 'Support Looking For', value: formData.supportLookingFor.join(', ') },
            { label: 'Additional Notes / Requirements', value: formData.additionalNotes }
          ]
        });

        setIsSubmitted(true);
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#D4E84A', '#6A8204', '#5B3DF5', '#FAF9F6']
        });
      } catch (err) {
        console.error('Registration error:', err);
        setErrors({
          submit: err?.text || err?.message || 'Unable to send registration proposal right now. Please try again later.'
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="form-section-container school-form-theme">
      <style dangerouslySetInnerHTML={{
        __html: `
        /* Base Form Layout Styles */
        .form-section-container {
          width: 100%;
          max-width: 720px;
          margin: 0 auto;
          background: #ffffff;
          border-radius: 20px;
          border: none;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.05);
          padding: 40px;
          position: relative;
          z-index: 20;
          box-sizing: border-box;
          color: var(--dark);
        }

        .back-nav-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: none;
          border: none;
          color: #6A8204;
          font-family: var(--font-dm);
          font-size: 14.5px;
          font-weight: 700;
          cursor: pointer;
          padding: 0;
          margin-bottom: 28px;
          transition: transform 0.2s ease;
        }

        .back-nav-btn:hover {
          transform: translateX(-4px);
        }

        .form-header-wrap {
          margin-bottom: 35px;
        }

        .form-main-title {
          font-family: var(--font-bebas);
          font-size: 40px;
          color: #6A8204;
          margin: 0 0 8px 0;
          letter-spacing: 0.5px;
        }

        .form-sub-desc {
          font-family: var(--font-dm);
          font-size: 14.5px;
          color: #555;
          line-height: 1.5;
          margin: 0;
        }

        /* Step Tracker styling */
        .step-tracker-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          margin-bottom: 40px;
          padding: 0 10px;
        }

        .step-track-bg {
          position: absolute;
          top: 18px;
          left: 0;
          right: 0;
          height: 4px;
          background: #eaeaea;
          z-index: 1;
        }

        .step-track-fill {
          height: 100%;
          background: #6A8204;
          transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .step-dot-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 2;
          cursor: pointer;
          width: 90px;
        }

        .step-dot {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #ffffff;
          border: 2px solid #eaeaea;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-dm);
          font-size: 14.5px;
          font-weight: 800;
          color: #888;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .step-dot-wrap.active .step-dot {
          border-color: #6A8204;
          color: #6A8204;
          box-shadow: 0 0 10px rgba(106, 130, 4, 0.2);
          transform: scale(1.05);
        }

        .step-dot-wrap.completed .step-dot {
          background: #6A8204;
          border-color: #6A8204;
          color: #ffffff;
        }

        .step-dot-label {
          font-family: var(--font-dm);
          font-size: 10.5px;
          font-weight: 800;
          color: #888;
          margin-top: 8px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          white-space: nowrap;
          transition: color 0.3s ease;
        }

        .step-dot-wrap.active .step-dot-label {
          color: #6A8204;
        }

        .step-dot-wrap.completed .step-dot-label {
          color: var(--dark);
        }

        /* Form Controls */
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .full-width {
          grid-column: span 2;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-label {
          font-family: var(--font-dm);
          font-size: 13.5px;
          font-weight: 800;
          color: var(--dark);
        }

        .required-star {
          color: #e53e3e;
          margin-left: 3px;
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          color: #aaa;
          pointer-events: none;
        }

        .text-input {
          width: 100%;
          padding: 13px 16px 13px 44px;
          border-radius: 10px;
          border: 1.5px solid #eaeaea;
          font-family: var(--font-dm);
          font-size: 14.5px;
          color: var(--dark);
          background: #fafafa;
          transition: all 0.25s ease;
          outline: none;
        }

        .text-input:focus {
          border-color: #6A8204;
          background: #ffffff;
          box-shadow: 0 0 8px rgba(106, 130, 4, 0.1);
        }

        .text-input.error-border {
          border-color: #e53e3e;
          box-shadow: 0 0 8px rgba(229, 62, 62, 0.1);
        }

        .error-message {
          font-family: var(--font-dm);
          font-size: 12px;
          color: #e53e3e;
          margin-top: 2px;
          font-weight: 600;
        }

        /* Checkbox grid */
        .checkbox-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 12px;
          margin-top: 4px;
        }

        .custom-checkbox-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          font-family: var(--font-dm);
          font-size: 13.5px;
          font-weight: 600;
          user-select: none;
        }

        .checkbox-box-inner {
          width: 18px;
          height: 18px;
          border-radius: 4px;
          border: 2px solid #eaeaea;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        .custom-checkbox-wrap input {
          display: none;
        }

        .custom-checkbox-wrap input:checked + .checkbox-box-inner {
          background: #6A8204;
          border-color: #6A8204;
          color: #ffffff;
        }

        /* Radio Options styling */
        .radio-options-row {
          display: flex;
          gap: 20px;
          margin-top: 4px;
        }

        .radio-box {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          user-select: none;
          font-family: var(--font-dm);
          font-size: 14px;
          font-weight: 600;
        }

        .custom-radio {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          border: 2px solid #eaeaea;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .radio-box input {
          display: none;
        }

        .radio-box input:checked + .custom-radio {
          border-color: #6A8204;
          background: #ffffff;
        }

        .custom-radio::after {
          content: '';
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #6A8204;
          transform: scale(0);
          transition: transform 0.2s ease;
        }

        .radio-box input:checked + .custom-radio::after {
          transform: scale(1);
        }

        /* Form Buttons layout */
        .form-actions {
          display: flex;
          justify-content: space-between;
          margin-top: 40px;
          gap: 16px;
        }

        .btn-form-action {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px 28px;
          border-radius: 100px;
          font-family: var(--font-dm);
          font-size: 14.5px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .btn-next {
          background: #D4E84A;
          border: 1.5px solid #D4E84A;
          color: #5A6F00;
        }

        .btn-next:hover {
          background: #c3d63c;
          border-color: #c3d63c;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(106, 130, 4, 0.18);
        }

        .btn-prev {
          background: transparent;
          border: 1.5px solid #eaeaea;
          color: #888;
        }

        .btn-prev:hover {
          border-color: #6A8204;
          color: #6A8204;
          background: rgba(106, 130, 4, 0.02);
        }

        /* Success screen details */
        .success-card {
          text-align: center;
          padding: 30px 10px;
        }

        .success-icon-wrap {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: #FCFDF0;
          border: 3px solid #D4E84A;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6A8204;
          margin: 0 auto 24px auto;
        }

        .success-title {
          font-family: var(--font-bebas);
          font-size: 44px;
          color: #6A8204;
          margin: 0 0 12px 0;
          letter-spacing: 0.5px;
        }

        .success-desc {
          font-family: var(--font-dm);
          font-size: 16px;
          color: #555;
          line-height: 1.6;
          max-width: 480px;
          margin: 0 auto 32px auto;
        }

        .btn-success-back {
          background: #D4E84A;
          border: 1.5px solid #D4E84A;
          color: #5A6F00;
        }

        .btn-success-back:hover {
          background: #c3d63c;
          border-color: #c3d63c;
        }

        @media (max-width: 768px) {
          .form-section-container {
            padding: 24px 20px;
          }
          .form-grid {
            grid-template-columns: 1fr;
          }
          .full-width {
            grid-column: span 1;
          }
          .step-dot-label {
            font-size: 9px;
          }
        }
      `}} />

      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div
            key="form-fields"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <button className="back-nav-btn" onClick={onClose} aria-label="Go back to join pathways">
              <ArrowLeft size={16} />
              <span>Back to Pathways</span>
            </button>

            <div className="form-header-wrap">
              <h2 className="form-main-title">SCHOOL PARTNERSHIP REGISTRATION</h2>
              <p className="form-sub-desc">
                Partner with Undong to bring India's first tech-enabled sports, fitness, and nutrition ecosystem to your campus.
              </p>
            </div>

            {/* Step Tracker UI */}
            <div className="step-tracker-container">
              <div className="step-track-bg">
                <div className="step-track-fill" style={{ width: `${((step - 1) / 2) * 100}%` }}></div>
              </div>
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`step-dot-wrap ${s === step ? 'active' : ''} ${s < step ? 'completed' : ''}`}
                  onClick={() => {
                    if (s < step) {
                      setStep(s);
                    } else if (s === 2 && step === 1 && validateStep(1)) {
                      setStep(2);
                    } else if (s === 3 && step === 2 && validateStep(2)) {
                      setStep(3);
                    }
                  }}
                >
                  <div className="step-dot">
                    {s < step ? <Check size={14} strokeWidth={3} /> : s}
                  </div>
                  <span className="step-dot-label">
                    {s === 1 && "Contact Info"}
                    {s === 2 && "Institution"}
                    {s === 3 && "Requirements"}
                  </span>
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="form-grid"
                  >
                    <div className="form-group full-width">
                      <label className="form-label" htmlFor="school-name">
                        School Name<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <School className="input-icon" size={16} />
                        <input
                          id="school-name"
                          type="text"
                          className={`text-input ${errors.schoolName ? 'error-border' : ''}`}
                          placeholder="Enter official school name"
                          value={formData.schoolName}
                          onChange={(e) => handleInputChange('schoolName', e.target.value)}
                          required
                        />
                      </div>
                      {errors.schoolName && <span className="error-message">{errors.schoolName}</span>}
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label" htmlFor="school-type">
                        School Type<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <select
                          id="school-type"
                          className={`text-input ${errors.schoolType ? 'error-border' : ''}`}
                          style={{ paddingLeft: '16px' }}
                          value={formData.schoolType}
                          onChange={(e) => handleInputChange('schoolType', e.target.value)}
                          required
                        >
                          <option value="">Select School Type</option>
                          {SCHOOL_TYPES.map(st => (
                            <option key={st.value} value={st.value}>{st.label}</option>
                          ))}
                        </select>
                      </div>
                      {errors.schoolType && <span className="error-message">{errors.schoolType}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="school-contact-name">
                        Contact Person Name<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <User className="input-icon" size={16} />
                        <input
                          id="school-contact-name"
                          type="text"
                          className={`text-input ${errors.contactName ? 'error-border' : ''}`}
                          placeholder="Enter contact name"
                          value={formData.contactName}
                          onChange={(e) => handleInputChange('contactName', e.target.value)}
                          required
                        />
                      </div>
                      {errors.contactName && <span className="error-message">{errors.contactName}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="school-designation">
                        Designation<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <select
                          id="school-designation"
                          className={`text-input ${errors.designation ? 'error-border' : ''}`}
                          style={{ paddingLeft: '16px' }}
                          value={formData.designation}
                          onChange={(e) => handleInputChange('designation', e.target.value)}
                          required
                        >
                          <option value="">Select Designation</option>
                          {DESIGNATIONS.map(d => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>
                      {errors.designation && <span className="error-message">{errors.designation}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="school-email">
                        Email Address<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <Mail className="input-icon" size={16} />
                        <input
                          id="school-email"
                          type="email"
                          className={`text-input ${errors.email ? 'error-border' : ''}`}
                          placeholder="contact@school.com"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          required
                        />
                      </div>
                      {errors.email && <span className="error-message">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="school-phone">
                        Phone Number<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <Phone className="input-icon" size={16} />
                        <input
                          id="school-phone"
                          type="tel"
                          className={`text-input ${errors.phone ? 'error-border' : ''}`}
                          placeholder="10-digit mobile number"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          required
                        />
                      </div>
                      {errors.phone && <span className="error-message">{errors.phone}</span>}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="form-grid"
                  >
                    <div className="form-group full-width">
                      <label className="form-label" htmlFor="school-address">
                        School Address<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <MapPin className="input-icon" size={16} />
                        <input
                          id="school-address"
                          type="text"
                          className={`text-input ${errors.address ? 'error-border' : ''}`}
                          placeholder="Enter detailed school address"
                          value={formData.address}
                          onChange={(e) => handleInputChange('address', e.target.value)}
                          required
                        />
                      </div>
                      {errors.address && <span className="error-message">{errors.address}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="school-city-state">
                        City & State<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <MapPin className="input-icon" size={16} />
                        <input
                          id="school-city-state"
                          type="text"
                          className={`text-input ${errors.cityState ? 'error-border' : ''}`}
                          placeholder="e.g. Bangalore, Karnataka"
                          value={formData.cityState}
                          onChange={(e) => handleInputChange('cityState', e.target.value)}
                          required
                        />
                      </div>
                      {errors.cityState && <span className="error-message">{errors.cityState}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="num-students">
                        Number of Students<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <User className="input-icon" size={16} />
                        <input
                          id="num-students"
                          type="number"
                          className={`text-input ${errors.numStudents ? 'error-border' : ''}`}
                          placeholder="Total strength e.g. 500"
                          value={formData.numStudents}
                          onChange={(e) => handleInputChange('numStudents', e.target.value)}
                          required
                        />
                      </div>
                      {errors.numStudents && <span className="error-message">{errors.numStudents}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">
                        Does your school currently offer sports programs?<span className="required-star">*</span>
                      </label>
                      <div className="radio-options-row" style={{ height: '48px', alignItems: 'center' }}>
                        {['Yes', 'No'].map(opt => (
                          <label key={opt} className="radio-box">
                            <input
                              type="radio"
                              name="offersSports"
                              value={opt}
                              checked={formData.offersSports === opt}
                              onChange={(e) => handleInputChange('offersSports', e.target.value)}
                            />
                            <div className="custom-radio"></div>
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                      {errors.offersSports && <span className="error-message">{errors.offersSports}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">
                        Existing Sports Infrastructure?<span className="required-star">*</span>
                      </label>
                      <div className="radio-options-row" style={{ height: '48px', alignItems: 'center' }}>
                        {['Yes', 'No'].map(opt => (
                          <label key={opt} className="radio-box">
                            <input
                              type="radio"
                              name="hasInfrastructure"
                              value={opt}
                              checked={formData.hasInfrastructure === opt}
                              onChange={(e) => handleInputChange('hasInfrastructure', e.target.value)}
                            />
                            <div className="custom-radio"></div>
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                      {errors.hasInfrastructure && <span className="error-message">{errors.hasInfrastructure}</span>}
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label" htmlFor="facilities">
                        Available Facilities {formData.hasInfrastructure === 'Yes' && <span className="required-star">*</span>}
                      </label>
                      <textarea
                        id="facilities"
                        className={`text-input ${errors.facilities ? 'error-border' : ''}`}
                        style={{ paddingLeft: '16px', minHeight: '80px', borderRadius: '10px', resize: 'vertical' }}
                        placeholder="e.g. Football ground, basketball court, swimming pool, none..."
                        value={formData.facilities}
                        onChange={(e) => handleInputChange('facilities', e.target.value)}
                        required={formData.hasInfrastructure === 'Yes'}
                      />
                      {errors.facilities && <span className="error-message">{errors.facilities}</span>}
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="form-grid"
                  >
                    <div className="form-group full-width">
                      <label className="form-label">
                        What support are you looking for from Undong?<span className="required-star">*</span>
                      </label>
                      <div className="checkbox-grid">
                        {SUPPORT_OPTIONS.map((support) => (
                          <label key={support} className="custom-checkbox-wrap">
                            <input
                              type="checkbox"
                              checked={formData.supportLookingFor.includes(support)}
                              onChange={() => handleCheckboxChange(support)}
                            />
                            <div className="checkbox-box-inner">
                              {formData.supportLookingFor.includes(support) && <Check size={12} strokeWidth={3} />}
                            </div>
                            <span>{support}</span>
                          </label>
                        ))}
                      </div>
                      {errors.supportLookingFor && <span className="error-message">{errors.supportLookingFor}</span>}
                    </div>

                    <div className="form-group full-width" style={{ marginTop: '10px' }}>
                      <label className="form-label" htmlFor="additional-notes">
                        Additional Notes / Requirements
                      </label>
                      <textarea
                        id="additional-notes"
                        className="text-input"
                        style={{ paddingLeft: '16px', minHeight: '80px', borderRadius: '10px', resize: 'vertical' }}
                        placeholder="Any other details you'd like to share..."
                        value={formData.additionalNotes}
                        onChange={(e) => handleInputChange('additionalNotes', e.target.value)}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {errors.submit && (
                <div className="error-message" style={{ textAlign: 'right', marginTop: '15px', fontSize: '13.5px' }}>
                  {errors.submit}
                </div>
              )}

              {/* Action Buttons */}
              <div className="form-actions">
                {step > 1 ? (
                  <button
                    type="button"
                    className="btn-form-action btn-prev"
                    onClick={() => setStep(prev => prev - 1)}
                  >
                    <ArrowLeft size={16} />
                    <span>Previous</span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    className="btn-form-action btn-next"
                    style={{ marginLeft: 'auto' }}
                    onClick={() => {
                      if (validateStep(step)) {
                        setStep(prev => prev + 1);
                      }
                    }}
                  >
                    <span>Next Step</span>
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="btn-form-action btn-next"
                    style={{ marginLeft: 'auto', opacity: isSubmitting ? 0.75 : 1 }}
                    disabled={isSubmitting}
                  >
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Proposal'}</span>
                    <Check size={16} />
                  </button>
                )}
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success-message"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, type: 'spring', stiffness: 100 }}
            className="success-card"
          >
            <div className="success-icon-wrap">
              <School size={42} strokeWidth={2} />
            </div>

            <h2 className="success-title">APPLICATION RECIEVED!</h2>
            <p className="success-desc">
              Thank you for reaching out to partner with Undong.
              We have successfully received the request for <strong>{formData.schoolName}</strong>.
              Our school partnership director will contact <strong>{formData.contactName}</strong> within 2 business days to schedule an initial consultation.
            </p>

            <button
              onClick={onClose}
              className="btn-form-action btn-success-back"
            >
              Back to Join Page
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
