"use client";

import React, { useState, useEffect } from "react";
import { createTicket } from "../../services/api";
import { useRouter } from "next/navigation";
import Navbar from "../components/navbar";

const Ticketing: React.FC = () => {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    urgency: "Low",
    description: "",
    assignee: "", // 👈 added as free text
  });

  const [message, setMessage] = useState<string | null>(null);

    // 🔒 Protect this page
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (isAuthenticated !== "true") {
      router.push("/login"); // redirect to login if not authenticated
    }
  }, [router]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("ticket created");
    try {
      await createTicket(form);
      setMessage("Ticket submitted successfully!");
      setForm({
        name: "",
        email: "",
        department: "",
        urgency: "Low",
        description: "",
        assignee: "",
      });
    } catch (error: unknown) {
      console.error(error);
      setMessage("Failed to submit ticket. Please try again.");
    }
  };


  return (
        <>
      <Navbar />
    <div className="ticketing-page">
      <h1 className="ticketing-title">Submit a Ticket</h1>
      {message && <p className="message">{message}</p>}

      <form onSubmit={handleSubmit} className="ticket-form">
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="department">Department:</label>
        <input
          type="text"
          id="department"
          name="department"
          value={form.department}
          onChange={handleChange}
          required
        />

        <label htmlFor="urgency">Urgency:</label>
        <select
          id="urgency"
          name="urgency"
          value={form.urgency}
          onChange={handleChange}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>

        <label htmlFor="description">Brief Description:</label>
        <textarea
          id="description"
          name="description"
          rows={4}
          value={form.description}
          onChange={handleChange}
          required
        />

        {/* 👇 NEW free-text input for assignee email */}
        <label htmlFor="assignee">Assign To (Outlook Email):</label>
        <input
          type="email"
          id="assignee"
          name="assignee"
          value={form.assignee}
          onChange={handleChange}
          placeholder="e.g. jane.doe@yourcompany.com"
          required
        />

        <button type="submit" className="submit-button">
          Submit Ticket
        </button>
      </form>
    </div>
    </>
  );
};

export default Ticketing;