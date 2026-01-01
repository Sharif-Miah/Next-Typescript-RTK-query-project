import RegistrationForm from '@/components/RegistrationForm'
import Image from 'next/image'


const RegisterPage = () => {

  return (
   <section className="h-screen grid place-items-center">
      <div className="max-w-[450px] w-full mx-auto p-6 border border-gray-700 rounded-md">
        <h4 className="font-bold text-2xl my-6">Sign up</h4>
        <RegistrationForm />
        
      </div>
    </section>
  )
}

export default RegisterPage
