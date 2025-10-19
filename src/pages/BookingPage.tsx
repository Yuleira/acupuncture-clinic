import React, { useState } from 'react';
import { supabase } from '../lib/supabase';

const BookingPage = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('General Consultation');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const { error } = await supabase.from('appointments').insert({
      name,
      phone,
      service,
      appointment_date: appointmentDate,
    });

    setLoading(false);
    if (error) {
      setMessage(`Error: ${error.message}`);
    } else {
      setMessage('Your appointment has been booked successfully!');
      // Clear form
      setName('');
      setPhone('');
      setService('General Consultation');
      setAppointmentDate('');
    }
  };
  
  const inputStyle = "w-full p-2 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500";
  const labelStyle = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold text-center text-purple-800 mb-6">Book an Appointment</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className={labelStyle}>Full Name</label>
          <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className={inputStyle} required />
        </div>
        <div>
          <label htmlFor="phone" className={labelStyle}>Phone Number</label>
          <input type="tel" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputStyle} required />
        </div>
        <div>
          <label htmlFor="service" className={labelStyle}>Service</label>
          <select id="service" value={service} onChange={(e) => setService(e.target.value)} className={inputStyle}>
            <option>General Consultation</option>
            <option>Pain Management</option>
            <option>Stress & Anxiety Relief</option>
            <option>Fertility Treatment</option>
          </select>
        </div>
        <div>
          <label htmlFor="appointmentDate" className={labelStyle}>Date and Time</label>
          <input type="datetime-local" id="appointmentDate" value={appointmentDate} onChange={(e) => setAppointmentDate(e.target.value)} className={inputStyle} required />
        </div>
        <div>
          <button type="submit" disabled={loading} className="w-full bg-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-400">
            {loading ? 'Booking...' : 'Confirm Appointment'}
          </button>
        </div>
      </form>
      {message && <p className={`mt-4 text-center ${message.startsWith('Error') ? 'text-red-500' : 'text-green-500'}`}>{message}</p>}
    </div>
  );
};

export default BookingPage;
