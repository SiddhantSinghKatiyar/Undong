import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Calendar, User, Mail, Phone, MapPin, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sendRegistrationEmail } from '../services/emailService';

const SPORTS_OPTIONS = [
  'Football', 'Cricket', 'Athletics', 'Basketball', 'Swimming', 'Badminton', 'Tennis', 'Volleyball', 'Other'
];

const SKILL_LEVELS = [
  'Beginner', 'Intermediate', 'Advanced', 'Competitive Athlete'
];

export default function AthleteForm({ onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    gender: '',
    email: '',
    phone: '',
    city: '',
    sports: '',
    otherSport: '',
    skillLevel: '',
    institution: '',
    goals: '',
    parentName: '',
    parentPhone: '',
    parentEmail: ''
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

  const handleSportChange = (sport) => {
    setFormData(prev => {
      const updated = { ...prev, sports: sport };
      if (sport !== 'Other') {
        updated.otherSport = '';
      }
      return updated;
    });

    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors.sports;
      delete newErrors.otherSport;
      return newErrors;
    });
  };



  const validateStep = (stepNum) => {
    const newErrors = { ...errors };

    if (stepNum === 1) {
      delete newErrors.name;
      delete newErrors.dob;
      delete newErrors.gender;
      delete newErrors.email;
      delete newErrors.phone;
      delete newErrors.city;

      if (!formData.name.trim()) newErrors.name = 'Full name is required';
      if (!formData.dob) newErrors.dob = 'Date of birth is required';
      if (!formData.gender) newErrors.gender = 'Gender is required';
      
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

      if (!formData.city.trim()) newErrors.city = 'City / Location is required';

    } else if (stepNum === 2) {
      delete newErrors.sports;
      delete newErrors.otherSport;
      delete newErrors.skillLevel;
      delete newErrors.institution;
      delete newErrors.goals;

      if (!formData.sports) {
        newErrors.sports = 'Sport of interest is required';
      } else if (formData.sports === 'Other' && !formData.otherSport?.trim()) {
        newErrors.otherSport = 'Please specify your sport of interest';
      }
      if (!formData.skillLevel) newErrors.skillLevel = 'Skill level selection is required';
      if (!formData.institution.trim()) newErrors.institution = 'School / College / Club is required';
      if (!formData.goals.trim()) newErrors.goals = 'Goals description is required';

    } else if (stepNum === 3) {
      delete newErrors.parentName;
      delete newErrors.parentPhone;
      delete newErrors.parentEmail;

      if (!formData.parentName.trim()) newErrors.parentName = 'Parent/Guardian name is required';
      
      if (!formData.parentPhone.trim()) {
        newErrors.parentPhone = 'Parent/Guardian phone is required';
      } else if (!/^\d{10}$/.test(formData.parentPhone.replace(/[-+()\s]/g, ''))) {
        newErrors.parentPhone = 'Please enter a valid 10-digit phone number';
      }

      if (!formData.parentEmail.trim()) {
        newErrors.parentEmail = 'Parent/Guardian email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.parentEmail)) {
        newErrors.parentEmail = 'Please enter a valid email address';
      }
    }

    setErrors(newErrors);

    if (stepNum === 1) {
      return !newErrors.name && !newErrors.dob && !newErrors.gender && !newErrors.email && !newErrors.phone && !newErrors.city;
    }
    if (stepNum === 2) {
      return !newErrors.sports && !newErrors.otherSport && !newErrors.skillLevel && !newErrors.institution && !newErrors.goals;
    }
    if (stepNum === 3) {
      return !newErrors.parentName && !newErrors.parentPhone && !newErrors.parentEmail;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (validateStep(3)) {
      setIsSubmitting(true);
      try {
        const selectedSport = formData.sports === 'Other' ? formData.otherSport : formData.sports;

        await sendRegistrationEmail({
          registrationType: 'Athlete',
          subject: 'New Athlete Registration – UNDONG',
          applicantName: formData.name,
          applicantEmail: formData.email,
          fields: [
            { label: 'Full Name', value: formData.name },
            { label: 'Date of Birth', value: formData.dob },
            { label: 'Gender', value: formData.gender },
            { label: 'Email', value: formData.email },
            { label: 'Phone Number', value: formData.phone },
            { label: 'City', value: formData.city },
            { label: 'Sports of Interest', value: selectedSport },
            { label: 'Skill Level', value: formData.skillLevel },
            { label: 'School / College / Club', value: formData.institution },
            { label: 'Goals', value: formData.goals },
            { label: 'Parent / Guardian Name', value: formData.parentName },
            { label: 'Parent / Guardian Phone', value: formData.parentPhone },
            { label: 'Parent / Guardian Email', value: formData.parentEmail }
          ]
        });

        setIsSubmitted(true);
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#E8B8F0', '#884C91', '#5B3DF5', '#C4D600']
        });
      } catch (err) {
        console.error('Registration error:', err);
        setErrors({
          submit: err?.text || err?.message || 'Unable to send registration right now. Please try again later.'
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="form-section-container">
      <style dangerouslySetInnerHTML={{
        __html: `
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
          color: #884C91;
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
          color: #884C91;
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
          background: #884C91;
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
          border-color: #884C91;
          color: #884C91;
          box-shadow: 0 0 10px rgba(136, 76, 145, 0.2);
          transform: scale(1.05);
        }

        .step-dot-wrap.completed .step-dot {
          background: #884C91;
          border-color: #884C91;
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
          color: #884C91;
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
          border-color: #884C91;
          background: #ffffff;
          box-shadow: 0 0 8px rgba(136, 76, 145, 0.1);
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

        /* Checkbox & Radio Grid styling */
        .checkbox-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
          gap: 12px;
          margin-top: 4px;
        }

        .custom-checkbox-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          font-family: var(--font-dm);
          font-size: 14px;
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
        }

        .custom-checkbox-wrap input {
          display: none;
        }

        .custom-checkbox-wrap input:checked + .checkbox-box-inner {
          background: #884C91;
          border-color: #884C91;
          color: #ffffff;
        }

        /* Radio Options styling */
        .radio-options-row {
          display: flex;
          flex-wrap: wrap;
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
          border-color: #884C91;
          background: #ffffff;
        }

        .custom-radio::after {
          content: '';
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #884C91;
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
          background: #884C91;
          border: 1.5px solid #884C91;
          color: #ffffff;
        }

        .btn-next:hover {
          background: #713879;
          border-color: #713879;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(136, 76, 145, 0.2);
        }

        .btn-prev {
          background: transparent;
          border: 1.5px solid #eaeaea;
          color: #888;
        }

        .btn-prev:hover {
          border-color: #884C91;
          color: #884C91;
          background: rgba(136, 76, 145, 0.02);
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
          background: #FDF9FF;
          border: 3px solid #E8B8F0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #884C91;
          margin: 0 auto 24px auto;
        }

        .success-title {
          font-family: var(--font-bebas);
          font-size: 44px;
          color: #884C91;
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
          background: #884C91;
          border: 1.5px solid #884C91;
          color: #ffffff;
        }

        .btn-success-back:hover {
          background: #713879;
          border-color: #713879;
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
              <h2 className="form-main-title">ATHLETE REGISTRATION</h2>
              <p className="form-sub-desc">
                Complete your details to start your journey with Undong and unlock your athletic potential.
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
                    {s === 1 && "Personal Info"}
                    {s === 2 && "Sports Profile"}
                    {s === 3 && "Guardian Info"}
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
                      <label className="form-label" htmlFor="athlete-name">
                        Full Name<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <User className="input-icon" size={16} />
                        <input
                          id="athlete-name"
                          type="text"
                          className={`text-input ${errors.name ? 'error-border' : ''}`}
                          placeholder="Enter your name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          required
                        />
                      </div>
                      {errors.name && <span className="error-message">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="athlete-dob">
                        Date of Birth<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <Calendar className="input-icon" size={16} />
                        <input
                          id="athlete-dob"
                          type="date"
                          className={`text-input ${errors.dob ? 'error-border' : ''}`}
                          value={formData.dob}
                          onChange={(e) => handleInputChange('dob', e.target.value)}
                          required
                        />
                      </div>
                      {errors.dob && <span className="error-message">{errors.dob}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">
                        Gender<span className="required-star">*</span>
                      </label>
                      <div className="radio-options-row" style={{ height: '48px', alignItems: 'center' }}>
                        <label className="radio-box">
                          <input
                            type="radio"
                            name="gender"
                            value="Male"
                            checked={formData.gender === 'Male'}
                            onChange={(e) => handleInputChange('gender', e.target.value)}
                          />
                          <div className="custom-radio"></div>
                          <span>Male</span>
                        </label>
                        <label className="radio-box">
                          <input
                            type="radio"
                            name="gender"
                            value="Female"
                            checked={formData.gender === 'Female'}
                            onChange={(e) => handleInputChange('gender', e.target.value)}
                          />
                          <div className="custom-radio"></div>
                          <span>Female</span>
                        </label>
                      </div>
                      {errors.gender && <span className="error-message">{errors.gender}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="athlete-email">
                        Email Address<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <Mail className="input-icon" size={16} />
                        <input
                          id="athlete-email"
                          type="email"
                          className={`text-input ${errors.email ? 'error-border' : ''}`}
                          placeholder="athlete@example.com"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          required
                        />
                      </div>
                      {errors.email && <span className="error-message">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="athlete-phone">
                        Phone Number<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <Phone className="input-icon" size={16} />
                        <input
                          id="athlete-phone"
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

                    <div className="form-group full-width">
                      <label className="form-label" htmlFor="athlete-city">
                        City / Location<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <MapPin className="input-icon" size={16} />
                        <input
                          id="athlete-city"
                          type="text"
                          className={`text-input ${errors.city ? 'error-border' : ''}`}
                          placeholder="e.g. Mumbai, Maharashtra"
                          value={formData.city}
                          onChange={(e) => handleInputChange('city', e.target.value)}
                          required
                        />
                      </div>
                      {errors.city && <span className="error-message">{errors.city}</span>}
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
                      <label className="form-label">
                        Sport of Interest<span className="required-star">*</span>
                      </label>
                      <div className="checkbox-grid">
                        {SPORTS_OPTIONS.map((sport) => (
                          <label key={sport} className="radio-box">
                            <input
                              type="radio"
                              name="sport"
                              value={sport}
                              checked={formData.sports === sport}
                              onChange={() => handleSportChange(sport)}
                            />
                            <div className="custom-radio" />
                            <span>{sport}</span>
                          </label>
                        ))}
                      </div>
                      {errors.sports && <span className="error-message">{errors.sports}</span>}
                    </div>

                    <AnimatePresence>
                      {formData.sports === 'Other' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          style={{ overflow: 'hidden' }}
                          className="form-group full-width"
                        >
                          <label className="form-label" htmlFor="other-sport" style={{ marginTop: '4px' }}>
                            Please Specify Sport<span className="required-star">*</span>
                          </label>
                          <div className="input-wrapper">
                            <Trophy className="input-icon" size={16} />
                            <input
                              id="other-sport"
                              type="text"
                              className={`text-input ${errors.otherSport ? 'error-border' : ''}`}
                              placeholder="Type your sport of interest"
                              value={formData.otherSport}
                              onChange={(e) => handleInputChange('otherSport', e.target.value)}
                              required
                            />
                          </div>
                          {errors.otherSport && <span className="error-message">{errors.otherSport}</span>}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="form-group full-width">
                      <label className="form-label">
                        Current Skill Level<span className="required-star">*</span>
                      </label>
                      <div className="radio-options-row">
                        {SKILL_LEVELS.map((level) => (
                          <label key={level} className="radio-box">
                            <input
                              type="radio"
                              name="skillLevel"
                              value={level}
                              checked={formData.skillLevel === level}
                              onChange={(e) => handleInputChange('skillLevel', e.target.value)}
                            />
                            <div className="custom-radio"></div>
                            <span>{level}</span>
                          </label>
                        ))}
                      </div>
                      {errors.skillLevel && <span className="error-message">{errors.skillLevel}</span>}
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label" htmlFor="athlete-institution">
                        Current School / College / Club<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <User className="input-icon" size={16} />
                        <input
                          id="athlete-institution"
                          type="text"
                          className={`text-input ${errors.institution ? 'error-border' : ''}`}
                          placeholder="Name of your institution"
                          value={formData.institution}
                          onChange={(e) => handleInputChange('institution', e.target.value)}
                          required
                        />
                      </div>
                      {errors.institution && <span className="error-message">{errors.institution}</span>}
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label" htmlFor="athlete-goals">
                        Goals (What do you want to achieve?)<span className="required-star">*</span>
                      </label>
                      <textarea
                        id="athlete-goals"
                        className={`text-input ${errors.goals ? 'error-border' : ''}`}
                        style={{ paddingLeft: '16px', minHeight: '80px', borderRadius: '10px', resize: 'vertical' }}
                        placeholder="Share your athletic aspirations..."
                        value={formData.goals}
                        onChange={(e) => handleInputChange('goals', e.target.value)}
                        required
                      />
                      {errors.goals && <span className="error-message">{errors.goals}</span>}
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
                      <label className="form-label" htmlFor="parent-name">
                        Parent / Guardian Name<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <User className="input-icon" size={16} />
                        <input
                          id="parent-name"
                          type="text"
                          className={`text-input ${errors.parentName ? 'error-border' : ''}`}
                          placeholder="Parent or Guardian's full name"
                          value={formData.parentName}
                          onChange={(e) => handleInputChange('parentName', e.target.value)}
                          required
                        />
                      </div>
                      {errors.parentName && <span className="error-message">{errors.parentName}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="parent-phone">
                        Parent / Guardian Contact Number<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <Phone className="input-icon" size={16} />
                        <input
                          id="parent-phone"
                          type="tel"
                          className={`text-input ${errors.parentPhone ? 'error-border' : ''}`}
                          placeholder="10-digit contact number"
                          value={formData.parentPhone}
                          onChange={(e) => handleInputChange('parentPhone', e.target.value)}
                          required
                        />
                      </div>
                      {errors.parentPhone && <span className="error-message">{errors.parentPhone}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="parent-email">
                        Parent / Guardian Email ID<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <Mail className="input-icon" size={16} />
                        <input
                          id="parent-email"
                          type="email"
                          className={`text-input ${errors.parentEmail ? 'error-border' : ''}`}
                          placeholder="guardian@example.com"
                          value={formData.parentEmail}
                          onChange={(e) => handleInputChange('parentEmail', e.target.value)}
                          required
                        />
                      </div>
                      {errors.parentEmail && <span className="error-message">{errors.parentEmail}</span>}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {errors.submit && (
                <div className="error-message" style={{ textAlign: 'right', marginTop: '15px', fontSize: '13.5px' }}>
                  {errors.submit}
                </div>
              )}

              {/* Form Action Buttons */}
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
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Registration'}</span>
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
              <Check size={42} strokeWidth={2.5} />
            </div>
            
            <h2 className="success-title">APPLICATION RECEIVED!</h2>
            <p className="success-desc">
              Thank you, <strong>{formData.name}</strong>, for registering with Undong. 
              Our talent team will review your profile and reach out shortly to begin your athlete journey.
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
