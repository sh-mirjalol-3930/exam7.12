import { Button, Form, Input } from 'antd'
import type { LoginFormType } from '../../@types/types'
import { useLoginMutation } from '../../hooks/useQuery/useQueryMutation/UseQueryMutation'
import { LoaderCircle } from 'lucide-react';
const Login = () => {
  const { mutate, isLoading } = useLoginMutation();
  const login = (e: LoginFormType) => {
    mutate(e);
  }
  return (
    <>
        <div className="container flex-col w-[400px] flex items-center justify-center h-screen">
            <h1 className='my-[20px] text-2xl'>Wellcome 👋</h1>
            <Form onFinish={login} className='w-full'>
                <Form.Item name='email' rules={[{required:true, message: "please enter your email"}]}>
                    <Input type='email' placeholder='Email'/>
                </Form.Item>
                <Form.Item name='password' rules={[{required:true, message: "please enter your password"}]}>
                    <Input type='password' placeholder='******'/>
                </Form.Item>
                <Button className='w-full' type='primary' htmlType='submit'>
                {isLoading? <LoaderCircle className='animate-spin'/> : "Login"}    
                </Button> 
            </Form>
        </div>
    </>
  )
}

export default Login
