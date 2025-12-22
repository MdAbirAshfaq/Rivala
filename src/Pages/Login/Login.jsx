import React from 'react';
import { Link } from 'react-router';
import useAuth from '../../hooks/useAuth';
import { useForm } from 'react-hook-form';
import GoogleLogin from '../../Auth/AuthLogin/GoogleLogin';

const Login = () => {

  const { register, handleSubmit, formState: { errors } } = useForm();
  const {signInUser} = useAuth()

  const handleReg = (data) => {
    console.log('after register', data); 
    signInUser(data.email, data.password)
    .then( result => {
      console.log(result.user)
    })
    .catch(error =>{
      console.log(error)
    })
  };

  return (
    <div>
      <div className="m-auto w-1/3 rounded-lg main-div reg-div mb-12 mt-12">
        <form onSubmit={handleSubmit(handleReg)} className="fieldset bg-sky-50 card-div220 border-base-300 rounded-box border p-6">

          <h1 className="text-center text-[20px]">Welcome back!</h1>
          <h2 className="text-center text-[16px]">We're so excited to see you again.</h2>

          <h3>Email</h3>
          <input
            type="email"
            className="input"
            placeholder="Email"
            {...register('email', { required: true })}
          />
          {errors.email && <p className="text-red-500">Email is required</p>}

          <h3>Password</h3>
          <input
            type="password"
            className="input"
            placeholder="Password"
            {...register('password', { required: true, minLength: 6 })}
          />
          {errors.password?.type === 'required' && <p className='text-red-500'>Password is required</p>}
          {errors.password?.type === 'minLength' && <p className='text-red-500'>Password must be 6 characters or more</p>}

          <h3><a href="#">Forgot your Password?</a></h3>

          <button type="submit" className="btn bg-green-400 mt-3">Login</button>
          <GoogleLogin></GoogleLogin>
          <h4>Don't have an account? <Link to="/Register"><span className='font-bold'>Register</span></Link></h4>
        </form>
      </div>
    </div>
  );
};

export default Login;
