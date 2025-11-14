/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
import { createContext, useEffect, useState } from "react";

export const ProvinceContext = createContext({});

export const ProvinceProvider = ({ children }) => {
  const [province, setProvince] = useState([]);
  const [docterNotification, setDrNotification] = useState();
  const [patientNotification, setPatientNotification] = useState();
  const [allAppointmentList, setAllAppointments] = useState([]);

  const AllAppointmentsDisplay = async (appointType) => {
    try {
      const response = await fetch(
        `https://api.healonlinewellness.com/admin/appointment/get/0/0/${appointType}`
      );
      if (!response.ok) {
        throw new Error("Network response was not ok: " + response.statusText);
      }
      const allAppoints = await response.json();
      setAllAppointments(allAppoints?.data || []); // Ensure it's an array
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  };
  async function drNotificationDisplay() {
    try {
      const response = await fetch(
        "https://api.healonlinewellness.com/admin/notifications/doctors/0"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok" + response.statusText);
      }
      const allAppoints = await response.json();
      setDrNotification(allAppoints?.data);
    } catch (error) {
      console.log("That is erro");
    }
  }
  async function patientNotificationDisplay() {
    try {
      const response = await fetch(
        "https://api.healonlinewellness.com/admin/notifications/patients/0"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok" + response.statusText);
      }
      const allAppoints = await response.json();
      setPatientNotification(allAppoints?.data);
    } catch (error) {
      console.log("That is erro");
    }
  }
  async function ProvinceDisplay() {
    try {
      const response = await fetch(
        "https://api.healonlinewellness.com/setup/province/get"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok " + response.statusText);
      }
      const provincesData = await response.json();
      setProvince(provincesData?.data);
    } catch (error) {
      console.error("Failed to fetch cities:", error);
    }
  }

  const deleteProvince = async (paymentId) => {
    const response = await fetch(
      `https://api.healonlinewellness.com/setup/province/del/${paymentId}`,

      {
        method: "DELETE",
      }
    );
    if (response.ok) {
      console.log("Deleted");
      ProvinceDisplay();
    }
  };

  useEffect(() => {
    ProvinceDisplay();
    AllAppointmentsDisplay();
    patientNotificationDisplay();
    drNotificationDisplay();
  }, []);

  return (
    <ProvinceContext.Provider
      value={{
        province,
        deleteProvince,
        ProvinceDisplay,
        allAppointmentList,
        docterNotification,
        patientNotification,
        AllAppointmentsDisplay,
      }}
    >
      {children}
    </ProvinceContext.Provider>
  );
};
