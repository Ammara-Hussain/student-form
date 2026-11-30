import React, { useState } from 'react';
import './StudentForm.css';

function StudentForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    age: '',
    subject: '',
    address: '',
  });

  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error for the field as user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First Name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last Name is required';
    }

    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else if (Number(formData.age) < 18 || Number(formData.age) > 30) {
      newErrors.age = 'Age must be between 18 and 30';
    }

    if (!formData.subject) {
      newErrors.subject = 'Please select a subject';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedData(null);
    } else {
      setErrors({});
      setSubmittedData(formData);
      alert('Form Submitted Successfully!');
    }
  };

  return (
    <div className="form-container">
      <h2>Student Form</h2>
      <form onSubmit={handleSubmit} noValidate>
        {/* First Name */}
        <div className="form-group">
          <label>First Name :</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
          />
          {errors.firstName && <span className="error">{errors.firstName}</span>}
        </div>

        {/* Last Name */}
        <div className="form-group">
          <label>Last Name :</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
          />
          {errors.lastName && <span className="error">{errors.lastName}</span>}
        </div>

        {/* Age */}
        <div className="form-group">
          <label>Age :</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
          />
          {errors.age && <span className="error">{errors.age}</span>}
        </div>

        {/* Subjects Dropdown */}
        <div className="form-group">
          <label>Subjects : Select an option:</label>
          <select
            name="subject"
            value={formData.subject}
            onChange={handleChange}
          >
            <option value="">-- Select --</option>
            <option value="web">WEB</option>
            <option value="oop">OOP</option>
            <option value="sda">SDA</option>
          </select>
          {errors.subject && <span className="error">{errors.subject}</span>}
        </div>

        {/* Live Selected Subject Display */}
        <p className="selected-text">
          Selected subjects: {formData.subject}
        </p>

        {/* Address TextArea */}
        <div className="form-group">
          <label>Address :</label>
          <textarea
            name="address"
            rows="4"
            value={formData.address}
            onChange={handleChange}
          ></textarea>
          {errors.address && <span className="error">{errors.address}</span>}
        </div>

        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>

      {/* Optional Display of Validated Submission */}
      {submittedData && (
        <div className="submission-summary">
          <h4>Submitted Data:</h4>
          <p><strong>Name:</strong> {submittedData.firstName} {submittedData.lastName}</p>
          <p><strong>Age:</strong> {submittedData.age}</p>
          <p><strong>Subject:</strong> {submittedData.subject.toUpperCase()}</p>
          <p><strong>Address:</strong> {submittedData.address}</p>
        </div>
      )}
    </div>
  );
}

export default StudentForm;