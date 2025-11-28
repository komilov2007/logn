import React from 'react';
import Logo from '../assets/logo.png';
import Signup from '../assets/signup.png';
import {
  Form,
  Input,
  Button,
  Checkbox,
  Typography,
  Divider,
  Row,
  Col,
  Card,
} from 'antd';
import {
  EyeInvisibleOutlined,
  EyeTwoTone,
  GoogleOutlined,
  AppleOutlined,
  FacebookFilled,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

export default function SignUpPage() {
  const { Title, Text, Link } = Typography;
  const navigate = useNavigate();

  const handleCreate = () => {
    navigate('/'); // Login page
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 p-4 overflow-hidden">
      <Card className="max-w-5xl w-full h-[90vh] shadow-xl p-6 rounded-2xl flex items-center">
        <Row gutter={[30, 20]} className="w-full h-full flex items-center">
          <Col xs={24} md={12} className="h-full flex items-center">
            <div className="flex justify-center items-center h-full bg-white rounded-xl p-3 w-full">
              <img
                src={Signup}
                alt="Signup"
                className="rounded-lg w-full h-[630px] object-cover"
              />
            </div>
          </Col>

          <Col
            xs={24}
            md={12}
            className="h-full flex flex-col justify-center overflow-auto pr-2"
          >
            <Title level={2} className="m-0">
              Sign up
            </Title>
            <Text>
              Let’s get you all set up so you can access your account.
            </Text>

            <Form layout="vertical" className="mt-4">
              <Row gutter={12}>
                <Col span={12}>
                  <Form.Item
                    label="First Name"
                    name="firstName"
                    rules={[{ required: true }]}
                  >
                    <Input placeholder="Rahmatulloh" size="large" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Last Name"
                    name="lastName"
                    rules={[{ required: true }]}
                  >
                    <Input placeholder="Komilov" size="large" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={12}>
                <Col span={12}>
                  <Form.Item
                    label="Email"
                    name="email"
                    rules={[{ required: true }]}
                  >
                    <Input placeholder="komilov@gmail.com" size="large" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Phone Number"
                    name="phone"
                    rules={[{ required: true }]}
                  >
                    <Input placeholder="+998 90 481 40 07" size="large" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                label="Password"
                name="password"
                rules={[{ required: true }]}
              >
                <Input.Password
                  placeholder="**********"
                  size="large"
                  iconRender={(visible) =>
                    visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                  }
                />
              </Form.Item>

              <Form.Item
                label="Confirm Password"
                name="confirm"
                rules={[{ required: true }]}
              >
                <Input.Password
                  placeholder="*********"
                  size="large"
                  iconRender={(visible) =>
                    visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                  }
                />
              </Form.Item>

              <Checkbox className="mb-3">
                I agree to all the <span className="text-blue-600">Terms</span>{' '}
                and <span className="text-blue-600">Privacy Policy</span>
              </Checkbox>

              <Button
                type="primary"
                block
                size="large"
                style={{ background: '#4c6ef5' }}
                onClick={handleCreate}
              >
                Create Account
              </Button>

              <div className="text-center mt-3">
                Already have an account?{' '}
                <Link href="/" style={{ color: '#ff6b6b' }}>
                  Login
                </Link>
              </div>

              <Divider className="my-3">Or sign up with</Divider>

              <div className="flex justify-between gap-3">
                <Button block size="large" icon={<FacebookFilled />} />
                <Button block size="large" icon={<GoogleOutlined />} />
                <Button block size="large" icon={<AppleOutlined />} />
              </div>
            </Form>
          </Col>
        </Row>
      </Card>
    </div>
  );
}
