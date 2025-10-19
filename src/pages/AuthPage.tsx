import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const AuthPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isLogin, setIsLogin] = useState(true); // 控制显示登录还是注册表单
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });

      if (error) {
        alert(`登录失败: ${error.message}`);
      } else {
        // 登录成功，重定向到 dashboard 页面
        navigate('/dashboard');
      }
    } catch (err) {
      alert('登录过程中发生错误，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
          emailRedirectTo: undefined, // 禁用邮箱重定向
        }
      });

      if (error) {
        alert(`注册失败: ${error.message}`);
      } else {
        alert('注册成功！账户已创建，正在为您自动登录...');
        // 注册成功后直接跳转到 dashboard
        navigate('/dashboard');
      }
    } catch (err) {
      alert('注册过程中发生错误，请重试');
    } finally {
      setLoading(false);
    }
  };


  const inputStyle = "w-full p-3 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500";
  const labelStyle = "block text-sm font-medium text-gray-700 mb-2";

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold text-center text-purple-800 mb-6">
        {isLogin ? '登录' : '注册'}
      </h1>
      
      <form onSubmit={isLogin ? handleLogin : handleRegister} className="space-y-6">
        <div>
          <label htmlFor="email" className={labelStyle}>邮箱地址</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputStyle}
            placeholder="请输入您的邮箱"
            required
          />
        </div>
        
        <div>
          <label htmlFor="password" className={labelStyle}>密码</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputStyle}
            placeholder="请输入您的密码"
            required
          />
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-400"
        >
          {loading ? (isLogin ? '登录中...' : '注册中...') : (isLogin ? '登录' : '注册')}
        </button>
      </form>
      
      <div className="mt-6 text-center">
        <p className="text-gray-600 text-sm">
          {isLogin ? '还没有账户？' : '已有账户？'}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setEmail('');
              setPassword('');
            }}
            className="ml-1 text-purple-600 hover:text-purple-800 font-medium"
          >
            {isLogin ? '立即注册' : '立即登录'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;

