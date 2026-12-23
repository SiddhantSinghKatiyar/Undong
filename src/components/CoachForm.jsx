import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Calendar, User, Mail, Phone, MapPin, Trophy, Link2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sendRegistrationEmail } from '../services/emailService';

const APPLYING_AS_OPTIONS = [
  'Sports Coach',
  'Strength & Conditioning Coach',
  'Sports Psychologist',
  'Sports Nutritionist'
];

const SPORTS_OPTIONS = [
  'Football', 'Cricket', 'Athletics', 'Basketball', 'Swimming', 'Badminton', 'Tennis', 'Volleyball', 'Other'
];

const AGE_GROUPS = [
  'Under-10', 'Under-14', 'Under-16', 'Under-19',
];

const isValidCvUrl = (value) => {
  try {
    const parsed = new URL(value.trim());
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    return Boolean(host) && (host.includes('.') || host === 'localhost');
  } catch {
    return false;
  }
};

export default function CoachForm({ onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    gender: '',
    email: '',
    phone: '',
    city: '',
    applyingAs: '',
    sports: '',
    otherSport: '',
    experience: '',
    certifications: '',
    institution: '',
    goals: '',
    preferredAgeGroups: [],
    additionalNotes: '',
    cvLink: ''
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

  const handleApplyingAsChange = (role) => {
    setFormData(prev => ({
      ...prev,
      applyingAs: role,
      sports: role === 'Sports Coach' ? prev.sports : '',
      otherSport: role === 'Sports Coach' ? prev.otherSport : ''
    }));

    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors.applyingAs;
      if (role !== 'Sports Coach') {
        delete newErrors.sports;
        delete newErrors.otherSport;
      }
      return newErrors;
    });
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

  const handleAgeCheckboxChange = (group) => {
    setFormData(prev => {
      const updatedGroups = prev.preferredAgeGroups.includes(group)
        ? prev.preferredAgeGroups.filter(g => g !== group)
        : [...prev.preferredAgeGroups, group];

      if (errors.preferredAgeGroups) {
        setErrors(err => ({ ...err, preferredAgeGroups: '' }));
      }

      return { ...prev, preferredAgeGroups: updatedGroups };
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
      delete newErrors.applyingAs;
      delete newErrors.sports;
      delete newErrors.otherSport;
      delete newErrors.experience;
      delete newErrors.certifications;
      delete newErrors.institution;

      if (!formData.applyingAs) {
        newErrors.applyingAs = 'Please select the role you are applying for';
      } else if (formData.applyingAs === 'Sports Coach') {
        if (!formData.sports) {
          newErrors.sports = 'Please select a sport of expertise';
        } else if (formData.sports === 'Other' && !formData.otherSport?.trim()) {
          newErrors.otherSport = 'Please specify your sport of expertise';
        }
      }
      if (!formData.experience.trim()) newErrors.experience = 'Coaching experience is required';
      if (!formData.certifications.trim()) newErrors.certifications = 'Certifications details are required';
      if (!formData.institution.trim()) newErrors.institution = 'Current association / academy is required';

    } else if (stepNum === 3) {
      delete newErrors.goals;
      delete newErrors.preferredAgeGroups;
      delete newErrors.cv;

      if (!formData.goals.trim()) newErrors.goals = 'Coaching goals / philosophy is required';
      if (formData.preferredAgeGroups.length === 0) {
        newErrors.preferredAgeGroups = 'Select at least one preferred age group';
      }

      if (!formData.cvLink.trim()) {
        newErrors.cv = 'Please provide your Resume / CV link';
      } else if (!isValidCvUrl(formData.cvLink)) {
        newErrors.cv = 'Please enter a valid CV link (e.g. Google Drive, Dropbox, LinkedIn, starting with https://)';
      }
    }

    setErrors(newErrors);

    if (stepNum === 1) {
      return !newErrors.name && !newErrors.dob && !newErrors.gender && !newErrors.email && !newErrors.phone && !newErrors.city;
    }
    if (stepNum === 2) {
      return !newErrors.applyingAs && !newErrors.sports && !newErrors.otherSport && !newErrors.experience && !newErrors.certifications && !newErrors.institution;
    }
    if (stepNum === 3) {
      return !newErrors.goals && !newErrors.preferredAgeGroups && !newErrors.cv;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (validateStep(3)) {
      setIsSubmitting(true);
      try {
        const trimmedCvLink = formData.cvLink.trim();
        const coachFields = [
          { label: 'Full Name', value: formData.name },
          { label: 'Date of Birth', value: formData.dob },
          { label: 'Gender', value: formData.gender },
          { label: 'Email', value: formData.email },
          { label: 'Phone Number', value: formData.phone },
          { label: 'City', value: formData.city },
          { label: 'Applying As', value: formData.applyingAs },
          ...(formData.applyingAs === 'Sports Coach'
            ? [{ label: 'Sport of Expertise', value: formData.sports === 'Other' ? formData.otherSport : formData.sports }]
            : []),
          { label: 'Coaching Experience (Years)', value: formData.experience },
          { label: 'Current Club / School / Association', value: formData.institution },
          { label: 'Certifications / Qualifications', value: formData.certifications },
          { label: 'Preferred Age Groups', value: formData.preferredAgeGroups.join(', ') },
          { label: 'Coaching Philosophy & Goals', value: formData.goals },
          { label: 'Additional Notes / References', value: formData.additionalNotes },
          { label: 'Resume / CV Link', value: trimmedCvLink, isLink: true }
        ];

        await sendRegistrationEmail({
          registrationType: 'Coach',
          subject: 'New Coach Registration – UNDONG',
          applicantName: formData.name,
          applicantEmail: formData.email,
          cvLink: trimmedCvLink,
          fields: coachFields
        });

        setIsSubmitted(true);
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#6B6BD6', '#3E3EAD', '#5B3DF5', '#FAF9F6']
        });
      } catch (err) {
        console.error('Registration error:', err);
        setErrors({
          submit: err?.text || err?.message || 'Unable to send application right now. Please try again later.'
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="form-section-container coach-form-theme">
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
          color: #3E3EAD;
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
          color: #3E3EAD;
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
          background: #3E3EAD;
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
          border-color: #3E3EAD;
          color: #3E3EAD;
          box-shadow: 0 0 10px rgba(62, 62, 173, 0.2);
          transform: scale(1.05);
        }

        .step-dot-wrap.completed .step-dot {
          background: #3E3EAD;
          border-color: #3E3EAD;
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
          color: #3E3EAD;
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
          border-color: #3E3EAD;
          background: #ffffff;
          box-shadow: 0 0 8px rgba(62, 62, 173, 0.1);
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
          flex-shrink: 0;
        }

        .custom-checkbox-wrap input {
          display: none;
        }

        .custom-checkbox-wrap input:checked + .checkbox-box-inner {
          background: #3E3EAD;
          border-color: #3E3EAD;
          color: #ffffff;
        }

        /* Radio Options styling */
        .radio-options-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px 20px;
          margin-top: 4px;
        }

        .role-radio-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px 20px;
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
          flex-shrink: 0;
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
          border-color: #3E3EAD;
          background: #ffffff;
        }

        .custom-radio::after {
          content: '';
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #3E3EAD;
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
          background: #6B6BD6;
          border: 1.5px solid #6B6BD6;
          color: #ffffff;
        }

        .btn-next:hover {
          background: #3E3EAD;
          border-color: #3E3EAD;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(62, 62, 173, 0.18);
        }

        .btn-prev {
          background: transparent;
          border: 1.5px solid #eaeaea;
          color: #888;
        }

        .btn-prev:hover {
          border-color: #3E3EAD;
          color: #3E3EAD;
          background: rgba(62, 62, 173, 0.02);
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
          background: #F5F5FF;
          border: 3px solid #6B6BD6;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #3E3EAD;
          margin: 0 auto 24px auto;
        }

        .success-title {
          font-family: var(--font-bebas);
          font-size: 44px;
          color: #3E3EAD;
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
          background: #6B6BD6;
          border: 1.5px solid #6B6BD6;
          color: #ffffff;
        }

        .btn-success-back:hover {
          background: #3E3EAD;
          border-color: #3E3EAD;
        }

        .cv-helper-text {
          font-family: var(--font-dm);
          font-size: 12.5px;
          color: #666;
          line-height: 1.45;
          margin: 0;
        }

        @media (max-width: 768px) {
          .form-section-container {
            padding: 24px 20px;
          }
          .form-grid {
            grid-template-columns: 1fr;
          }
          .role-radio-grid {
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
              <h2 className="form-main-title">COACH APPLICATION</h2>
              <p className="form-sub-desc">
                Join our professional sports coaching network. Mentor, inspire, and shape the next generation of athletes.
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
                    {s === 2 && "Professional"}
                    {s === 3 && "Philosophy"}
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
                      <label className="form-label" htmlFor="coach-name">
                        Full Name<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <User className="input-icon" size={16} />
                        <input
                          id="coach-name"
                          type="text"
                          className={`text-input ${errors.name ? 'error-border' : ''}`}
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          required
                        />
                      </div>
                      {errors.name && <span className="error-message">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="coach-dob">
                        Date of Birth<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <Calendar className="input-icon" size={16} />
                        <input
                          id="coach-dob"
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
                      <label className="form-label" htmlFor="coach-email">
                        Email Address<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <Mail className="input-icon" size={16} />
                        <input
                          id="coach-email"
                          type="email"
                          className={`text-input ${errors.email ? 'error-border' : ''}`}
                          placeholder="coach@example.com"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          required
                        />
                      </div>
                      {errors.email && <span className="error-message">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="coach-phone">
                        Phone Number<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <Phone className="input-icon" size={16} />
                        <input
                          id="coach-phone"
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
                      <label className="form-label" htmlFor="coach-city">
                        City / Location<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <MapPin className="input-icon" size={16} />
                        <input
                          id="coach-city"
                          type="text"
                          className={`text-input ${errors.city ? 'error-border' : ''}`}
                          placeholder="e.g. Pune, Maharashtra"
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
                        Applying as<span className="required-star">*</span>
                      </label>
                      <div className="role-radio-grid">
                        {APPLYING_AS_OPTIONS.map((role) => (
                          <label key={role} className="radio-box">
                            <input
                              type="radio"
                              name="applyingAs"
                              value={role}
                              checked={formData.applyingAs === role}
                              onChange={() => handleApplyingAsChange(role)}
                            />
                            <div className="custom-radio" />
                            <span>{role}</span>
                          </label>
                        ))}
                      </div>
                      {errors.applyingAs && <span className="error-message">{errors.applyingAs}</span>}
                    </div>

                    <AnimatePresence>
                      {formData.applyingAs === 'Sports Coach' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          style={{ overflow: 'hidden' }}
                          className="form-group full-width"
                        >
                          <label className="form-label">
                            Sport of Expertise<span className="required-star">*</span>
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

                          <AnimatePresence>
                            {formData.sports === 'Other' && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2 }}
                                style={{ overflow: 'hidden', marginTop: '16px' }}
                                className="form-group"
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
                                    placeholder="Type your sport of expertise"
                                    value={formData.otherSport}
                                    onChange={(e) => handleInputChange('otherSport', e.target.value)}
                                    required
                                  />
                                </div>
                                {errors.otherSport && <span className="error-message">{errors.otherSport}</span>}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="form-group">
                      <label className="form-label" htmlFor="coach-experience">
                        Coaching Experience (Years)<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <Trophy className="input-icon" size={16} />
                        <input
                          id="coach-experience"
                          type="number"
                          className={`text-input ${errors.experience ? 'error-border' : ''}`}
                          placeholder="e.g. 5"
                          value={formData.experience}
                          onChange={(e) => handleInputChange('experience', e.target.value)}
                          required
                        />
                      </div>
                      {errors.experience && <span className="error-message">{errors.experience}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="coach-institution">
                        Current Club / School / Association<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <User className="input-icon" size={16} />
                        <input
                          id="coach-institution"
                          type="text"
                          className={`text-input ${errors.institution ? 'error-border' : ''}`}
                          placeholder="Name of organization"
                          value={formData.institution}
                          onChange={(e) => handleInputChange('institution', e.target.value)}
                          required
                        />
                      </div>
                      {errors.institution && <span className="error-message">{errors.institution}</span>}
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label" htmlFor="coach-certifications">
                        Certifications / Qualifications<span className="required-star">*</span>
                      </label>
                      <textarea
                        id="coach-certifications"
                        className={`text-input ${errors.certifications ? 'error-border' : ''}`}
                        style={{ paddingLeft: '16px', minHeight: '80px', borderRadius: '10px', resize: 'vertical' }}
                        placeholder="e.g. NIS Diploma, AFC 'B' License, Physical Education Degree, etc."
                        value={formData.certifications}
                        onChange={(e) => handleInputChange('certifications', e.target.value)}
                        required
                      />
                      {errors.certifications && <span className="error-message">{errors.certifications}</span>}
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
                        Preferred Age Groups to Coach<span className="required-star">*</span>
                      </label>
                      <div className="checkbox-grid">
                        {AGE_GROUPS.map((group) => (
                          <label key={group} className="custom-checkbox-wrap">
                            <input
                              type="checkbox"
                              checked={formData.preferredAgeGroups.includes(group)}
                              onChange={() => handleAgeCheckboxChange(group)}
                            />
                            <div className="checkbox-box-inner">
                              {formData.preferredAgeGroups.includes(group) && <Check size={12} strokeWidth={3} />}
                            </div>
                            <span>{group}</span>
                          </label>
                        ))}
                      </div>
                      {errors.preferredAgeGroups && <span className="error-message">{errors.preferredAgeGroups}</span>}
                    </div>

                    <div className="form-group full-width" style={{ marginTop: '10px' }}>
                      <label className="form-label" htmlFor="coach-goals">
                        Coaching Philosophy & Goals<span className="required-star">*</span>
                      </label>
                      <textarea
                        id="coach-goals"
                        className={`text-input ${errors.goals ? 'error-border' : ''}`}
                        style={{ paddingLeft: '16px', minHeight: '80px', borderRadius: '10px', resize: 'vertical' }}
                        placeholder="Describe your coaching philosophy, methodology, and career goals..."
                        value={formData.goals}
                        onChange={(e) => handleInputChange('goals', e.target.value)}
                        required
                      />
                      {errors.goals && <span className="error-message">{errors.goals}</span>}
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label" htmlFor="coach-notes">
                        Additional Notes / References
                      </label>
                      <textarea
                        id="coach-notes"
                        className="text-input"
                        style={{ paddingLeft: '16px', minHeight: '80px', borderRadius: '10px', resize: 'vertical' }}
                        placeholder="Any additional information, contact links, or reference contacts..."
                        value={formData.additionalNotes}
                        onChange={(e) => handleInputChange('additionalNotes', e.target.value)}
                      />
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label" htmlFor="coach-cv-link">
                        Resume / CV Link<span className="required-star">*</span>
                      </label>
                      <div className="input-wrapper">
                        <Link2 className="input-icon" size={16} />
                        <input
                          id="coach-cv-link"
                          type="url"
                          className={`text-input ${errors.cv ? 'error-border' : ''}`}
                          placeholder="https://drive.google.com/..., dropbox.com/..., or linkedin.com/in/..."
                          value={formData.cvLink}
                          onChange={(e) => {
                            const val = e.target.value;
                            setFormData(prev => ({ ...prev, cvLink: val }));
                            if (errors.cv) {
                              setErrors(prev => ({ ...prev, cv: '' }));
                            }
                          }}
                          required
                        />
                      </div>
                      <p className="cv-helper-text">
                        Google Drive, Dropbox, LinkedIn, or other CV hosting link — Ensure the link is set to &quot;Anyone with the link can view&quot;
                      </p>
                      {errors.cv && <span className="error-message">{errors.cv}</span>}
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
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Application'}</span>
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
              <Trophy size={42} strokeWidth={2} />
            </div>

            <h2 className="success-title">APPLICATION RECIEVED!</h2>
            <p className="success-desc">
              Thank you, <strong>{formData.name}</strong>, for applying to become a coach at Undong.
              We have received your details.
              Our talent acquisition panel will review your credentials and get in touch with you shortly.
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
