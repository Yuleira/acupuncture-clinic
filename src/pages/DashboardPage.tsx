import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

// 定义预约数据的类型
type Appointment = {
  id: number;
  created_at: string;
  name: string;
  phone: string;
  service: string;
  appointment_date: string;
  status: string;
};

const DashboardPage = () => {
  // 创建 State 变量：使用 useState hook 创建 appointments 状态变量
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 使用 useEffect 获取数据：组件第一次加载时自动执行
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setLoading(true);
        // 调用 Supabase 查询：获取所有预约数据
        const { data, error } = await supabase
          .from('appointments')
          .select('*')
          .order('appointment_date', { ascending: false });

        if (error) {
          setError(error.message);
        } else {
          // 更新 State：将数据存入状态变量
          setAppointments(data || []);
          setError(null);
        }
      } catch (err) {
        setError('获取预约数据时发生错误');
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-purple-800 mb-6">Your Dashboard</h1>
        <p className="text-center">正在加载您的预约数据...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-purple-800 mb-6">Your Dashboard</h1>
        <p className="text-center text-red-500">加载预约数据时出错: {error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold text-center text-purple-800 mb-6">Your Dashboard</h1>
      
      {appointments.length === 0 ? (
        <p className="text-center text-gray-600">您还没有任何预约记录。</p>
      ) : (
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">您的预约列表</h2>
          <div className="space-y-4">
            {/* 渲染列表：使用 appointments.map() 遍历状态变量 */}
            {appointments.map((appointment) => (
              <div key={appointment.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-900">{appointment.service}</h3>
                    <p className="text-gray-600">预约人: {appointment.name}</p>
                    <p className="text-gray-600">联系电话: {appointment.phone}</p>
                    <p className="text-gray-600">
                      预约时间: {new Date(appointment.appointment_date).toLocaleString('zh-CN')}
                    </p>
                  </div>
                  <div className="ml-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      appointment.status === 'pending' 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {appointment.status === 'pending' ? '待确认' : '已确认'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;

