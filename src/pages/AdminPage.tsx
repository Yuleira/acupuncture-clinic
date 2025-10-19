import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

// Define a type for our appointment data
type Appointment = {
  id: number;
  created_at: string;
  name: string;
  phone: string;
  service: string;
  appointment_date: string;
  status: string;
};

const AdminPage = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAppointments = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .order('appointment_date', { ascending: false });

      if (error) {
        console.error("Error fetching appointments:", error);
        setError(error.message);
        setAppointments([]);
      } else {
        setAppointments(data);
        setError(null);
      }
      setLoading(false);
    };

    fetchAppointments();
  }, []);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-purple-800 mb-6">Admin Dashboard</h1>
        <p className="text-center">Loading appointments...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-purple-800 mb-6">Admin Dashboard</h1>
        <p className="text-center text-red-500">Error loading appointments: {error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold text-center text-purple-800 mb-6">Admin Dashboard: All Appointments</h1>
      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200">
          <thead className="bg-purple-100">
            <tr>
              <th className="py-2 px-4 border-b text-left">Name</th>
              <th className="py-2 px-4 border-b text-left">Phone</th>
              <th className="py-2 px-4 border-b text-left">Service</th>
              <th className="py-2 px-4 border-b text-left">Appointment Time</th>
              <th className="py-2 px-4 border-b text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => (
              <tr key={appt.id} className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b">{appt.name}</td>
                <td className="py-2 px-4 border-b">{appt.phone}</td>
                <td className="py-2 px-4 border-b">{appt.service}</td>
                <td className="py-2 px-4 border-b">{new Date(appt.appointment_date).toLocaleString()}</td>
                <td className="py-2 px-4 border-b">
                  <span className={`px-2 py-1 rounded-full text-sm ${
                    appt.status === 'pending' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'
                  }`}>
                    {appt.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPage;

