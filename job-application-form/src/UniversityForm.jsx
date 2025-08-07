// UniversityForm.jsx
import React, { useState } from "react";
import styles from "./UniversityForm.module.css";

export default function UniversityForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    dob: "",
    gender: "",
    department: "",
    degree: "",
    address: "",
    agree: false,
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.agree) {
      alert("You must agree to the terms and conditions!");
      return;
    }
    localStorage.setItem("universityRegistration", JSON.stringify(form));
    alert("Registration submitted!");
    // setForm({ fullName: "", ... }) // Reset if you want
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.heading}>University Registration Form</h2>

      <label className={styles.label}>
        Full Name:
        <input
          className={styles.input}
          type="text"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          required
        />
      </label>

      <label className={styles.label}>
        Email:
        <input
          className={styles.input}
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />
      </label>

      <label className={styles.label}>
        Date of Birth:
        <input
          className={styles.input}
          type="date"
          name="dob"
          value={form.dob}
          onChange={handleChange}
          required
        />
      </label>

      <fieldset className={styles.fieldset}>
        <legend>Gender</legend>
        <label>
          <input
            type="radio"
            name="gender"
            value="Male"
            checked={form.gender === "Male"}
            onChange={handleChange}
          /> Male
        </label>
        <label>
          <input
            type="radio"
            name="gender"
            value="Female"
            checked={form.gender === "Female"}
            onChange={handleChange}
          /> Female
        </label>
        <label>
          <input
            type="radio"
            name="gender"
            value="Other"
            checked={form.gender === "Other"}
            onChange={handleChange}
          /> Other
        </label>
      </fieldset>

      <label className={styles.label}>
        Department:
        <select
          className={styles.input}
          name="department"
          value={form.department}
          onChange={handleChange}
          required
        >
          <option value="">Select Department</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Business Administration">Business Administration</option>
          <option value="Electrical Engineering">Electrical Engineering</option>
          <option value="Psychology">Psychology</option>
        </select>
      </label>

      <label className={styles.label}>
        Degree Program:
        <select
          className={styles.input}
          name="degree"
          value={form.degree}
          onChange={handleChange}
          required
        >
          <option value="">Select Degree</option>
          <option value="BS">BS</option>
          <option value="MS">MS</option>
          <option value="PhD">PhD</option>
        </select>
      </label>

      <label className={styles.label}>
        Address:
        <textarea
          className={styles.textarea}
          name="address"
          value={form.address}
          onChange={handleChange}
          required
        />
      </label>

      <label className={styles.checkboxLabel}>
        <input
          type="checkbox"
          name="agree"
          checked={form.agree}
          onChange={handleChange}
        />
        I agree to the university terms and conditions.
      </label>

      <button className={styles.button} type="submit">
        Submit Registration
      </button>
    </form>
  );
}
