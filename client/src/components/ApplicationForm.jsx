import { useEffect, useState } from "react";
import {
  createApplication,
  updateApplication,
} from "../services/applicationService";

const initialFormData = {
  company: "",
  position: "",
  location: "",
  jobUrl: "",
  status: "Interested",
  dateApplied: "",
  notes: "",
};

function ApplicationForm({
  applicationToEdit,
  onApplicationCreated,
  onApplicationUpdated,
  onCancel,
}) {
  const [formData, setFormData] = useState(initialFormData);

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (applicationToEdit) {
      setFormData({
        company: applicationToEdit.company || "",
        position: applicationToEdit.position || "",
        location: applicationToEdit.location || "",
        jobUrl: applicationToEdit.jobUrl || "",
        status: applicationToEdit.status || "Interested",
        dateApplied: applicationToEdit.dateApplied
          ? applicationToEdit.dateApplied.slice(0, 10)
          : "",
        notes: applicationToEdit.notes || "",
      });
    } else {
      setFormData(initialFormData);
    }

    setMessage({
      type: "",
      text: "",
    });
  }, [applicationToEdit]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    if (message.text) {
      setMessage({
        type: "",
        text: "",
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setIsSubmitting(true);

      const payload = {
        ...formData,
        dateApplied: formData.dateApplied || null,
      };

      if (applicationToEdit) {
        const result = await updateApplication(
          applicationToEdit._id,
          payload
        );

        setMessage({
          type: "success",
          text: result.message,
        });

        if (onApplicationUpdated) {
          onApplicationUpdated(result.application);
        }
      } else {
        const result = await createApplication(payload);

        setMessage({
          type: "success",
          text: result.message,
        });

        setFormData(initialFormData);

        if (onApplicationCreated) {
          onApplicationCreated(result.application);
        }
      }
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Unable to save the application. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isEditing = Boolean(applicationToEdit);

  return (
    <section className="application-form-card">
      <div className="application-form-heading">
        <div>
          <p className="dashboard-label">
            {isEditing ? "Update opportunity" : "New opportunity"}
          </p>

          <h2>
            {isEditing ? "Edit application" : "Add an application"}
          </h2>

          <p>
            {isEditing
              ? "Update the details or application status below."
              : "Record the job details so you can monitor your progress."}
          </p>
        </div>

        {onCancel && (
          <button
            type="button"
            className="close-form-button"
            onClick={onCancel}
            aria-label="Close application form"
          >
            ×
          </button>
        )}
      </div>

      {message.text && (
        <div className={`form-message ${message.type}`}>
          {message.text}
        </div>
      )}

      <form className="application-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="company">Company name</label>

            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Example: Northstar Technologies"
              maxLength="120"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="position">Job position</label>

            <input
              type="text"
              id="position"
              name="position"
              value={formData.position}
              onChange={handleChange}
              placeholder="Example: Frontend Developer"
              maxLength="120"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="location">Location</label>

            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Example: Toronto, ON"
              maxLength="120"
            />
          </div>

          <div className="form-group">
            <label htmlFor="jobUrl">Job posting URL</label>

            <input
              type="url"
              id="jobUrl"
              name="jobUrl"
              value={formData.jobUrl}
              onChange={handleChange}
              placeholder="https://company.com/job"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="status">Application status</label>

            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Interested">Interested</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="dateApplied">Date applied</label>

            <input
              type="date"
              id="dateApplied"
              name="dateApplied"
              value={formData.dateApplied}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="notes">Notes</label>

          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Add interview details, contacts, deadlines, or reminders."
            rows="5"
            maxLength="2000"
          />
        </div>

        <div className="application-form-actions">
          <button
            type="button"
            className="secondary-action-button"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="auth-submit-button application-submit-button"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Saving..."
              : isEditing
                ? "Save Changes"
                : "Add Application"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default ApplicationForm;